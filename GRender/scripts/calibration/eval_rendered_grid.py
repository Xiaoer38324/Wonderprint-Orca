#!/usr/bin/env python3
"""
Evaluates rendered GRender ColorChecker PNG against a calibration manifest.
Zero external image library dependencies (pure stdlib PNG decoder + numpy).

Usage:
  python eval_rendered_grid.py <image.png> <manifest.json> [--corners x0,y0,x1,y1,x2,y2,x3,y3]
"""

from __future__ import annotations

import argparse
import json
import struct
import sys
import zlib
from pathlib import Path
from typing import Any

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from calibrate_optics import ciede2000, linear_to_hex, srgb_to_lab, srgb_to_linear


def _paeth_predictor(a: int, b: int, c: int) -> int:
    p = a + b - c
    pa = abs(p - a)
    pb = abs(p - b)
    pc = abs(p - c)
    if pa <= pb and pa <= pc:
        return a
    if pb <= pc:
        return b
    return c


def decode_png_rgb(path: Path) -> np.ndarray:
    """Decodes an 8-bit non-interlaced RGB/RGBA/Grayscale PNG into uint8 (H, W, 3)."""
    data = path.read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"Not a PNG file: {path}")

    pos = 8
    width = height = bit_depth = color_type = interlace = 0
    idat_chunks: list[bytes] = []

    while pos < len(data):
        length, chunk_type = struct.unpack(">I4s", data[pos : pos + 8])
        pos += 8
        chunk_data = data[pos : pos + length]
        pos += length + 4  # skip CRC
        if chunk_type == b"IHDR":
            width, height, bit_depth, color_type, _, _, interlace = struct.unpack(">IIBBBBB", chunk_data)
        elif chunk_type == b"IDAT":
            idat_chunks.append(chunk_data)
        elif chunk_type == b"IEND":
            break

    if bit_depth != 8 or interlace != 0 or color_type not in (0, 2, 6):
        raise ValueError(
            f"Unsupported PNG format (w={width}, h={height}, depth={bit_depth}, type={color_type}, interlace={interlace})"
        )

    channels = {0: 1, 2: 3, 6: 4}[color_type]
    raw = zlib.decompress(b"".join(idat_chunks))
    stride = width * channels
    expected_len = (stride + 1) * height
    if len(raw) != expected_len:
        raise ValueError(f"Corrupt PNG payload length {len(raw)} != {expected_len}")

    out = np.empty((height, width, channels), dtype=np.uint8)
    prev_row = bytearray(stride)

    for y in range(height):
        row_start = y * (stride + 1)
        filt = raw[row_start]
        src = raw[row_start + 1 : row_start + 1 + stride]
        recon = bytearray(stride)

        if filt == 0:
            recon[:] = src
        elif filt == 1:
            for x in range(stride):
                a = recon[x - channels] if x >= channels else 0
                recon[x] = (src[x] + a) & 0xFF
        elif filt == 2:
            for x in range(stride):
                recon[x] = (src[x] + prev_row[x]) & 0xFF
        elif filt == 3:
            for x in range(stride):
                a = recon[x - channels] if x >= channels else 0
                b = prev_row[x]
                recon[x] = (src[x] + ((a + b) >> 1)) & 0xFF
        elif filt == 4:
            for x in range(stride):
                a = recon[x - channels] if x >= channels else 0
                b = prev_row[x]
                c = prev_row[x - channels] if x >= channels else 0
                recon[x] = (src[x] + _paeth_predictor(a, b, c)) & 0xFF
        else:
            raise ValueError(f"Unsupported PNG filter {filt} on row {y}")

        out[y] = np.frombuffer(recon, dtype=np.uint8).reshape((width, channels))
        prev_row = recon

    if channels == 1:
        return np.repeat(out, 3, axis=2)
    return out[:, :, :3]


def auto_detect_grid_corners(img: np.ndarray, rows: int, cols: int) -> tuple[float, float, float, float, float, float, float, float]:
    """
    Fallback grid detector when --corners is omitted:
    isolates the printed ColorChecker patches (high-frequency layer texture or color contrast)
    and rejects the smooth studio tabletop/sky gradient using row/column density thresholding.
    """
    h, w, _ = img.shape
    f = img.astype(np.float32)

    # Layer lines (0.08mm) and crisp patch borders create vertical gradient, while colored patches create chroma.
    chroma = np.max(f, axis=2) - np.min(f, axis=2)
    v_grad = np.zeros((h, w), dtype=np.float32)
    v_grad[1:-1, :] = np.mean(np.abs(f[2:, :, :] - f[:-2, :, :]), axis=2)
    h_grad = np.zeros((h, w), dtype=np.float32)
    h_grad[:, 1:-1] = np.mean(np.abs(f[:, 2:, :] - f[:, :-2, :]), axis=2)

    # Neutral patches (gray/white) lack chroma on the interior, so include pixels clearly brighter/darker
    # than their row's edge tabletop median OR having clear vertical layer texture.
    edge_band = np.concatenate([f[:, : max(10, int(w * 0.04)), :], f[:, -max(10, int(w * 0.04)) :, :]], axis=1)
    row_bg = np.median(edge_band, axis=1, keepdims=True)
    diff_row_bg = np.max(np.abs(f - row_bg), axis=2)

    fg = (chroma > 18.0) | (v_grad > 2.5) | (h_grad > 6.0) | (diff_row_bg > 22.0)
    fg[:, : int(w * 0.05)] = False
    fg[:, int(w * 0.95) :] = False
    fg[: int(h * 0.03), :] = False
    fg[int(h * 0.97) :, :] = False

    # Keep only rows & columns with substantial patch fill (>12% of width / >8% of height)
    col_frac = np.mean(fg, axis=0)
    row_frac = np.mean(fg, axis=1)
    xs = np.where(col_frac > 0.08)[0]
    ys = np.where(row_frac > 0.06)[0]
    if len(xs) < 20 or len(ys) < 20:
        raise RuntimeError("Auto-detection failed to isolate ColorChecker grid; pass --corners explicitly.")

    x0 = float(xs[0])
    x1 = float(xs[-1])
    y0 = float(ys[0])
    y1 = float(ys[-1])
    return (x0, y0, x1, y0, x1, y1, x0, y1)


def sample_patch_uv(
    img_lin: np.ndarray,
    corners: tuple[float, float, float, float, float, float, float, float],
    u0: float,
    u1: float,
    v0: float,
    v1: float,
) -> tuple[np.ndarray, int]:
    """Samples rectangular region [u0,u1] x [v0,v1] (normalized [0,1]x[0,1] from TL->TR->BR->BL) in linear RGB."""
    tlx, tly, trx, try_, brx, bry, blx, bly = corners
    h, w, _ = img_lin.shape

    us = np.linspace(u0, u1, 24)
    vs = np.linspace(v0, v1, 24)
    uu, vv = np.meshgrid(us, vs)

    top_x = tlx * (1.0 - uu) + trx * uu
    top_y = tly * (1.0 - uu) + try_ * uu
    bot_x = blx * (1.0 - uu) + brx * uu
    bot_y = bly * (1.0 - uu) + bry * uu

    px = np.clip(np.round(top_x * (1.0 - vv) + bot_x * vv).astype(int), 0, w - 1)
    py = np.clip(np.round(top_y * (1.0 - vv) + bot_y * vv).astype(int), 0, h - 1)
    samples = img_lin[py.ravel(), px.ravel()]
    return np.mean(samples, axis=0), len(samples)


def main() -> None:
    parser = argparse.ArgumentParser(description="Evaluate rendered GRender ColorChecker PNG against manifest.")
    parser.add_argument("image_png", type=Path)
    parser.add_argument("manifest_json", type=Path)
    parser.add_argument(
        "--corners",
        type=str,
        default=None,
        help="Optional TL_x,TL_y,TR_x,TR_y,BR_x,BR_y,BL_x,BL_y pixel coordinates of grid outer bounding quad",
    )
    parser.add_argument("--json-out", type=Path, default=None, help="Optional JSON report path")
    args = parser.parse_args()

    manifest: dict[str, Any] = json.loads(args.manifest_json.read_text(encoding="utf-8"))
    grid = manifest["grid"]
    rows = int(grid["rows"])
    cols = int(grid["cols"])
    pw = float(grid["patch_w_mm"])
    ph = float(grid["patch_h_mm"])
    gx = float(grid["gap_x_mm"])
    gz = float(grid["gap_z_mm"])
    total_w = float(grid["total_w_mm"])
    total_h = float(grid["total_h_mm"])

    img_u8 = decode_png_rgb(args.image_png)
    img_lin = srgb_to_linear(img_u8.astype(np.float64) / 255.0)

    if args.corners:
        vals = [float(v) for v in args.corners.split(",")]
        if len(vals) != 8:
            raise ValueError("--corners requires 8 comma-separated numbers: tlx,tly,trx,try,brx,bry,blx,bly")
        corners = (vals[0], vals[1], vals[2], vals[3], vals[4], vals[5], vals[6], vals[7])
    else:
        corners = auto_detect_grid_corners(img_u8, rows, cols)

    target_labs = []
    meas_labs = []
    patch_reports = []

    for p in manifest["patches"]:
        row = int(p["row"])
        col = int(p["col"])

        # Exact fraction inside [0, total_w] x [0, total_h], cropping inner 60% (20% margin on every side)
        x_start = col * (pw + gx)
        y_start = row * (ph + gz)
        u0 = (x_start + 0.20 * pw) / total_w
        u1 = (x_start + 0.80 * pw) / total_w
        v0 = (y_start + 0.20 * ph) / total_h
        v1 = (y_start + 0.80 * ph) / total_h

        mean_lin, n_samp = sample_patch_uv(img_lin, corners, u0, u1, v0, v1)
        from calibrate_optics import linear_rgb_to_lab  # local exact D65 transform
        m_lab = linear_rgb_to_lab(mean_lin)
        t_lab = np.array([p["target_lab"]["L"], p["target_lab"]["a"], p["target_lab"]["b"]], dtype=np.float64)
        de00 = float(ciede2000(t_lab, m_lab))

        target_labs.append(t_lab)
        meas_labs.append(m_lab)
        patch_reports.append(
            {
                "index": p["index"],
                "row": row,
                "col": col,
                "label": p["label"],
                "target_hex": p["target_hex"],
                "rendered_hex": linear_to_hex(mean_lin),
                "target_lab": [round(float(x), 2) for x in t_lab],
                "rendered_lab": [round(float(x), 2) for x in m_lab],
                "dE00": round(de00, 3),
                "dL": round(float(m_lab[0] - t_lab[0]), 3),
            }
        )

    t_arr = np.array(target_labs, dtype=np.float64)
    m_arr = np.array(meas_labs, dtype=np.float64)
    de_arr = ciede2000(t_arr, m_arr)
    dL_arr = m_arr[:, 0] - t_arr[:, 0]
    dC_arr = np.hypot(m_arr[:, 1], m_arr[:, 2]) - np.hypot(t_arr[:, 1], t_arr[:, 2])

    summary = {
        "image": str(args.image_png),
        "manifest": str(args.manifest_json),
        "corners": [round(x, 2) for x in corners],
        "patch_count": len(patch_reports),
        "median_de00": round(float(np.median(de_arr)), 3),
        "mean_de00": round(float(np.mean(de_arr)), 3),
        "p90_de00": round(float(np.percentile(de_arr, 90)), 3),
        "mean_dL": round(float(np.mean(dL_arr)), 3),
        "mean_dC": round(float(np.mean(dC_arr)), 3),
        "patches": patch_reports,
    }

    print(f"=== End-to-End ColorChecker Evaluation ({args.image_png.name}) ===")
    print(f"  Corners: ({corners[0]:.1f},{corners[1]:.1f}) -> ({corners[4]:.1f},{corners[5]:.1f})")
    print(
        f"  Patches={len(patch_reports)} | Median dE00={summary['median_de00']:.3f} | "
        f"Mean dE00={summary['mean_de00']:.3f} | P90 dE00={summary['p90_de00']:.3f} | "
        f"Mean dL*={summary['mean_dL']:+.3f} | Mean dC*={summary['mean_dC']:+.3f}"
    )
    for pr in patch_reports:
        print(
            f"    [{pr['row']},{pr['col']}] {pr['label'][:28]:28s} target={pr['target_hex']} ({pr['target_lab'][0]:5.1f},{pr['target_lab'][1]:+5.1f},{pr['target_lab'][2]:+5.1f}) "
            f"-> rend={pr['rendered_hex']} ({pr['rendered_lab'][0]:5.1f},{pr['rendered_lab'][1]:+5.1f},{pr['rendered_lab'][2]:+5.1f}) "
            f"| dE00={pr['dE00']:6.2f} dL={pr['dL']:+5.2f}"
        )

    if args.json_out:
        args.json_out.write_text(json.dumps(summary, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
