#!/usr/bin/env python3
"""
Automated calibration surrogate for GRender's cross-layer FDM optical model
against measured colorimetry data from prusa3d/prusa-fdm-mixer.

Uses only Python standard library + numpy + scipy.
"""

from __future__ import annotations

import argparse
import json
import math
from pathlib import Path
from typing import Any

import numpy as np
from scipy.optimize import differential_evolution, minimize


# ---------------------------------------------------------------------------
# Colorimetry: IEC 61966-2-1 sRGB <-> Linear RGB <-> CIE XYZ (D65) <-> CIELAB
# and Sharma 2005 CIEDE2000
# ---------------------------------------------------------------------------

def hex_to_srgb(hex_str: str) -> np.ndarray:
    s = hex_str.strip().lstrip("#")
    if len(s) != 6:
        raise ValueError(f"Invalid hex color: {hex_str}")
    r = int(s[0:2], 16) / 255.0
    g = int(s[2:4], 16) / 255.0
    b = int(s[4:6], 16) / 255.0
    return np.array([r, g, b], dtype=np.float64)


def srgb_to_linear(c: np.ndarray) -> np.ndarray:
    c = np.clip(c, 0.0, 1.0)
    return np.where(c <= 0.04045, c / 12.92, np.power((c + 0.055) / 1.055, 2.4))


def linear_to_srgb(c: np.ndarray) -> np.ndarray:
    c = np.clip(c, 0.0, 1.0)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(np.maximum(c, 1e-12), 1.0 / 2.4) - 0.055)


def linear_to_hex(c: np.ndarray) -> str:
    srgb = np.clip(np.round(linear_to_srgb(c) * 255.0), 0, 255).astype(int)
    return f"#{srgb[0]:02x}{srgb[1]:02x}{srgb[2]:02x}"


# sRGB D65 -> XYZ matrix (IEC 61966-2-1)
_SRGB_TO_XYZ = np.array(
    [
        [0.4124564, 0.3575761, 0.1804375],
        [0.2126729, 0.7151522, 0.0721750],
        [0.0193339, 0.1191920, 0.9503041],
    ],
    dtype=np.float64,
)
_D65_WHITE = np.array([0.95047, 1.00000, 1.08883], dtype=np.float64)


def linear_rgb_to_xyz_d65(lin_rgb: np.ndarray) -> np.ndarray:
    return lin_rgb @ _SRGB_TO_XYZ.T


def xyz_d65_to_lab(xyz: np.ndarray) -> np.ndarray:
    scaled = xyz / _D65_WHITE
    eps = 216.0 / 24389.0  # (6/29)^3
    kappa = 24389.0 / 27.0  # (29/3)^3
    f = np.where(scaled > eps, np.cbrt(np.maximum(scaled, 0.0)), (kappa * scaled + 16.0) / 116.0)
    L = 116.0 * f[..., 1] - 16.0
    a = 500.0 * (f[..., 0] - f[..., 1])
    b = 200.0 * (f[..., 1] - f[..., 2])
    return np.stack([L, a, b], axis=-1)


def linear_rgb_to_lab(lin_rgb: np.ndarray) -> np.ndarray:
    return xyz_d65_to_lab(linear_rgb_to_xyz_d65(lin_rgb))


def srgb_to_lab(srgb: np.ndarray) -> np.ndarray:
    return linear_rgb_to_lab(srgb_to_linear(srgb))


def ciede2000(lab1: np.ndarray, lab2: np.ndarray) -> np.ndarray:
    """Vectorized Sharma et al. (2005) CIEDE2000 color difference."""
    lab1 = np.asarray(lab1, dtype=np.float64)
    lab2 = np.asarray(lab2, dtype=np.float64)

    L1, a1, b1 = lab1[..., 0], lab1[..., 1], lab1[..., 2]
    L2, a2, b2 = lab2[..., 0], lab2[..., 1], lab2[..., 2]

    C1 = np.hypot(a1, b1)
    C2 = np.hypot(a2, b2)
    C_bar = 0.5 * (C1 + C2)
    C_bar7 = C_bar ** 7
    pow25_7 = 25.0 ** 7
    G = 0.5 * (1.0 - np.sqrt(C_bar7 / (C_bar7 + pow25_7)))

    a1_p = (1.0 + G) * a1
    a2_p = (1.0 + G) * a2
    C1_p = np.hypot(a1_p, b1)
    C2_p = np.hypot(a2_p, b2)

    h1_p = np.degrees(np.arctan2(b1, a1_p)) % 360.0
    h2_p = np.degrees(np.arctan2(b2, a2_p)) % 360.0
    h1_p = np.where((C1_p == 0.0), 0.0, h1_p)
    h2_p = np.where((C2_p == 0.0), 0.0, h2_p)

    dL_p = L2 - L1
    dC_p = C2_p - C1_p

    dh_raw = h2_p - h1_p
    prod_zero = (C1_p * C2_p) == 0.0
    dh_p = np.where(
        prod_zero,
        0.0,
        np.where(
            np.abs(dh_raw) <= 180.0,
            dh_raw,
            np.where(dh_raw > 180.0, dh_raw - 360.0, dh_raw + 360.0),
        ),
    )
    dH_p = 2.0 * np.sqrt(C1_p * C2_p) * np.sin(np.radians(dh_p * 0.5))

    L_bar_p = 0.5 * (L1 + L2)
    C_bar_p = 0.5 * (C1_p + C2_p)

    h_sum = h1_p + h2_p
    h_diff_abs = np.abs(h1_p - h2_p)
    h_bar_p = np.where(
        prod_zero,
        h_sum,
        np.where(
            h_diff_abs <= 180.0,
            0.5 * h_sum,
            np.where(h_sum < 360.0, 0.5 * (h_sum + 360.0), 0.5 * (h_sum - 360.0)),
        ),
    )

    T = (
        1.0
        - 0.17 * np.cos(np.radians(h_bar_p - 30.0))
        + 0.24 * np.cos(np.radians(2.0 * h_bar_p))
        + 0.32 * np.cos(np.radians(3.0 * h_bar_p + 6.0))
        - 0.20 * np.cos(np.radians(4.0 * h_bar_p - 63.0))
    )
    d_theta = 30.0 * np.exp(-(((h_bar_p - 275.0) / 25.0) ** 2))
    C_bar_p7 = C_bar_p ** 7
    R_C = 2.0 * np.sqrt(C_bar_p7 / (C_bar_p7 + pow25_7))
    L_tmp = (L_bar_p - 50.0) ** 2
    S_L = 1.0 + (0.015 * L_tmp) / np.sqrt(20.0 + L_tmp)
    S_C = 1.0 + 0.045 * C_bar_p
    S_H = 1.0 + 0.015 * C_bar_p * T
    R_T = -np.sin(np.radians(2.0 * d_theta)) * R_C

    term_L = dL_p / S_L
    term_C = dC_p / S_C
    term_H = dH_p / S_H
    dE2 = term_L ** 2 + term_C ** 2 + term_H ** 2 + R_T * term_C * term_H
    return np.sqrt(np.maximum(dE2, 0.0))


def verify_colorimetry_self_test(entries: list[dict[str, Any]]) -> None:
    # Sharma et al. 2005 pair 1: (50.0, 2.6772, -79.7751) vs (50.0, 0.0, -82.7485) -> 2.0425
    de1 = float(ciede2000(np.array([50.0, 2.6772, -79.7751]), np.array([50.0, 0.0, -82.7485])))
    # Sharma pair 7: (50.0, 2.5, 0.0) vs (50.0, 0.0, -2.5) -> 4.3065
    de7 = float(ciede2000(np.array([50.0, 2.5, 0.0]), np.array([50.0, 0.0, -2.5])))
    if abs(de1 - 2.0425) > 1e-4 or abs(de7 - 4.3065) > 1e-4:
        raise RuntimeError(f"CIEDE2000 self-test failed: de1={de1:.6f}, de7={de7:.6f}")

    # Check 1-color base filaments hex->Lab vs entry["lab"]
    diffs = []
    for e in entries:
        if len(e["combinations"]) == 1:
            lab_calc = srgb_to_lab(hex_to_srgb(e["hex"]))
            lab_ref = np.array([e["lab"]["L"], e["lab"]["a"], e["lab"]["b"]], dtype=np.float64)
            diffs.append(float(ciede2000(lab_ref, lab_calc)))
    if diffs:
        print(
            f"[Self-Test] CIEDE2000 Sharma pairs OK (de1={de1:.4f}, de7={de7:.4f}); "
            f"base hex->Lab vs measured Lab median={np.median(diffs):.3f}, max={np.max(diffs):.3f} dE00 (n={len(diffs)})"
        )


# ---------------------------------------------------------------------------
# GRender Optical Pipeline Surrogate (1:1 with GeometryBuilder.ts)
# ---------------------------------------------------------------------------

def clamp_plastic_albedo(lin_rgb: np.ndarray) -> np.ndarray:
    """Exact replica of GeometryBuilder.ts clampPlasticAlbedo()."""
    r, g, b = float(lin_rgb[0]), float(lin_rgb[1]), float(lin_rgb[2])
    lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    if lum < 0.012:
        if lum > 1e-5:
            s = 0.012 / lum
            r, g, b = r * s, g * s, b * s
        else:
            r, g, b = 0.012, 0.012, 0.012
    elif lum > 0.85:
        s = 0.85 / lum
        r, g, b = r * s, g * s, b * s
    return np.array(
        [
            max(1e-6, min(0.85, r)),
            max(1e-6, min(0.85, g)),
            max(1e-6, min(0.85, b)),
        ],
        dtype=np.float64,
    )


def compute_default_td(clamped_lin_rgb: np.ndarray) -> float:
    """Exact replica of GeometryBuilder.ts computeDefaultFilamentTds()."""
    lum = 0.2126 * clamped_lin_rgb[0] + 0.7152 * clamped_lin_rgb[1] + 0.0722 * clamped_lin_rgb[2]
    if lum < 0.06:
        return 0.5
    if lum < 0.25:
        return 1.4
    if lum < 0.55:
        return 2.0
    return 2.8


def load_dataset(path: Path) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line:
            continue
        rows.append(json.loads(line))
    return rows


def prepare_samples(rows: list[dict[str, Any]], layer_height_mm: float = 0.08) -> list[dict[str, Any]]:
    prepared = []
    for row in rows:
        combs = row["combinations"]
        weights = np.array([float(c["ratio"]) for c in combs], dtype=np.float64)
        weights = weights / np.sum(weights)
        raw_lin = np.array([srgb_to_linear(hex_to_srgb(c["hex"])) for c in combs], dtype=np.float64)
        clamped_lin = np.array([clamp_plastic_albedo(c) for c in raw_lin], dtype=np.float64)
        tds = np.array([compute_default_td(c) for c in clamped_lin], dtype=np.float64)

        avg_td = float(np.sum(weights * tds))
        ratio = avg_td / max(layer_height_mm, 0.01)

        mean_lin = np.sum(weights[:, None] * clamped_lin, axis=0)
        diff_sum = float(np.sum(weights * np.sum(np.abs(clamped_lin - mean_lin[None, :]), axis=1)))
        color_diff = diff_sum / 1.5
        contrast_factor = min(1.0, color_diff * 1.6)

        target_lab = np.array([row["lab"]["L"], row["lab"]["a"], row["lab"]["b"]], dtype=np.float64)
        prepared.append(
            {
                "n_comp": len(combs),
                "note": row.get("note", ""),
                "combinations": combs,
                "target_hex": row["hex"],
                "target_lab": target_lab,
                "weights": weights,
                "raw_lin": raw_lin,
                "clamped_lin": clamped_lin,
                "mean_lin": mean_lin,
                "avg_td": avg_td,
                "ratio": ratio,
                "color_diff": color_diff,
                "contrast_factor": contrast_factor,
            }
        )
    return prepared


def predict_linear_rgb(samples: list[dict[str, Any]]) -> np.ndarray:
    preds = []
    for s in samples:
        lin = np.sum(s["weights"][:, None] * s["raw_lin"], axis=0)
        preds.append(linear_rgb_to_lab(lin))
    return np.array(preds, dtype=np.float64)


# Current empirical constants in GeometryBuilder.ts
BEFORE_PARAMS = {
    "tauN": 22.0,
    "nSpan": 2.0,  # nEff max 3.0
    "grooveAoMacro": 0.85 * 0.42 * 0.26,  # 0.09282
    "cavityBounceScale": 0.75 * 0.75,     # 0.5625
    "contrastDarkenMode": "before_quad",  # (0.04 + 0.06 * cf) * tdStr * cf
}


def predict_grender_surrogate(
    samples: list[dict[str, Any]],
    tau_n: float,
    groove_ao_macro: float,
    cavity_bounce_scale: float,
    contrast_darken_coeff: float,
    n_span: float = 2.3,
    is_before: bool = False,
    td_scale: float = 1.0,
    apply_surface_clamping: bool = True,
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """
    Returns (pred_lab, pred_lin, n_eff_arr).
    Notice: for Before mode, n_span = 2.0 (nEff in [1.0, 3.0]) and contrastDarken matches GeometryBuilder.ts lines 1152.
    """
    labs = np.empty((len(samples), 3), dtype=np.float64)
    lins = np.empty((len(samples), 3), dtype=np.float64)
    n_effs = np.empty(len(samples), dtype=np.float64)

    for idx, s in enumerate(samples):
        eff_ratio = s["ratio"] * td_scale
        if eff_ratio <= 0.001:
            n_eff = 1.0
        else:
            n_eff = min(1.0 + n_span, max(1.0, 1.0 + n_span * (1.0 - math.exp(-eff_ratio / tau_n))))
        n_effs[idx] = n_eff

        cols = s["clamped_lin"] if apply_surface_clamping else s["raw_lin"]
        w = s["weights"]
        inv_n = 1.0 / n_eff

        yn_sum = np.sum(w[:, None] * np.power(np.maximum(1e-6, cols), inv_n), axis=0)
        macro = np.power(np.maximum(1e-6, yn_sum), n_eff)

        if n_eff > 1.001 and s["color_diff"] > 0.001:
            cf = s["contrast_factor"]
            td_strength = min(1.0, (n_eff - 1.0) / 1.5)
            if is_before:
                darken = 1.0 - (0.04 + 0.06 * cf) * td_strength * cf
            else:
                darken = 1.0 - contrast_darken_coeff * td_strength * cf
            macro = macro * darken

        # Macro groove micro-AO + multiplicative cavity inter-reflection
        # (from GeometryBuilder.ts fragment shader lines 559-570)
        ao_darken = max(0.32, min(1.0, 1.0 - groove_ao_macro))
        occlusion = 1.0 - ao_darken
        neighbor = s["mean_lin"]
        bounce = (macro * neighbor) * (occlusion * cavity_bounce_scale)
        out_lin = macro * ao_darken + bounce

        lins[idx] = out_lin
        labs[idx] = linear_rgb_to_lab(out_lin)

    return labs, lins, n_effs


def compute_metrics(target_labs: np.ndarray, pred_labs: np.ndarray) -> dict[str, float]:
    de = ciede2000(target_labs, pred_labs)
    dL = pred_labs[:, 0] - target_labs[:, 0]
    C_target = np.hypot(target_labs[:, 1], target_labs[:, 2])
    C_pred = np.hypot(pred_labs[:, 1], pred_labs[:, 2])
    dC = C_pred - C_target
    return {
        "count": int(len(de)),
        "median_de00": float(np.median(de)),
        "mean_de00": float(np.mean(de)),
        "p90_de00": float(np.percentile(de, 90)),
        "mean_dL": float(np.mean(dL)),
        "mean_dC": float(np.mean(dC)),
    }


def near_field_spatial_average(
    col_a: np.ndarray,
    col_b: np.ndarray,
    td_a: float,
    td_b: float,
    layer_h: float,
    tau_n: float,
    n_span: float,
    tau_k: float,
    groove_ao_strength: float,
    cavity_bounce_scale: float,
    contrast_darken_coeff: float,
    macro_groove_factor: float,
    is_before: bool = False,
) -> tuple[np.ndarray, np.ndarray]:
    """
    Compare spatial average over bead cross-section v in [-1, 1] (alternating layers A-B-A)
    against macro color output (aMacroColor + macro AO + macro bounce).
    """
    vs = np.linspace(-1.0, 1.0, 201)
    # 50/50 alternating stack averaged over layers A and B
    accum_near = np.zeros(3, dtype=np.float64)
    for self_col, nbr_col, self_td in [(col_a, col_b, td_a), (col_b, col_a, td_b)]:
        ratio = self_td / max(layer_h, 0.01)
        n_eff = min(1.0 + n_span, max(1.0, 1.0 + n_span * (1.0 - math.exp(-ratio / tau_n))))
        k_base = 0.48 * (1.0 - math.exp(-ratio / tau_k))
        inv_n = 1.0 / n_eff

        col_acc = np.zeros(3, dtype=np.float64)
        for v in vs:
            abs_v = abs(v)
            seam_prox = 0.0 if abs_v <= 0.15 else (1.0 if abs_v >= 1.0 else (lambda t: t * t * (3 - 2 * t))((abs_v - 0.15) / 0.85))
            k_tot = min(0.72, k_base + (1.0 - k_base) * 0.32 * seam_prox)
            w_nbr = k_tot
            w_self = max(0.0, 1.0 - w_nbr)
            yn = w_self * np.power(np.maximum(1e-6, self_col), inv_n) + w_nbr * np.power(np.maximum(1e-6, nbr_col), inv_n)
            coupled = np.power(np.maximum(1e-6, yn), n_eff)

            local_diff = float(np.linalg.norm(self_col - nbr_col))
            cf = min(1.0, local_diff * 1.15)
            td_norm = min(1.0, (n_eff - 1.0) / 1.5)
            if is_before:
                cd = 1.0 - (0.04 + 0.06 * cf) * td_norm * cf
            else:
                cd = 1.0 - contrast_darken_coeff * td_norm * cf
            coupled = coupled * cd

            g_curve = 0.0 if abs_v <= 0.28 else (1.0 if abs_v >= 1.0 else (lambda t: t * t * (3 - 2 * t))((abs_v - 0.28) / 0.72))
            eff_groove = g_curve * g_curve
            ao_darken = max(0.32, min(1.0, 1.0 - groove_ao_strength * 0.42 * eff_groove))
            occ = 1.0 - ao_darken
            bounce = (coupled * nbr_col) * (occ * cavity_bounce_scale)
            col_acc += coupled * ao_darken + bounce
        accum_near += col_acc / len(vs)
    near_lin = accum_near * 0.5

    # Macro equivalent
    avg_td = 0.5 * (td_a + td_b)
    ratio_m = avg_td / max(layer_h, 0.01)
    n_eff_m = min(1.0 + n_span, max(1.0, 1.0 + n_span * (1.0 - math.exp(-ratio_m / tau_n))))
    inv_nm = 1.0 / n_eff_m
    mean_c = 0.5 * (col_a + col_b)
    yn_m = 0.5 * np.power(np.maximum(1e-6, col_a), inv_nm) + 0.5 * np.power(np.maximum(1e-6, col_b), inv_nm)
    macro = np.power(np.maximum(1e-6, yn_m), n_eff_m)
    cdiff = float(0.5 * (np.sum(np.abs(col_a - mean_c)) + np.sum(np.abs(col_b - mean_c))) / 1.5)
    cf_m = min(1.0, cdiff * 1.6)
    td_str_m = min(1.0, (n_eff_m - 1.0) / 1.5)
    if is_before:
        cd_m = 1.0 - (0.04 + 0.06 * cf_m) * td_str_m * cf_m
    else:
        cd_m = 1.0 - contrast_darken_coeff * td_str_m * cf_m
    macro = macro * cd_m
    ao_m = max(0.32, min(1.0, 1.0 - groove_ao_strength * 0.42 * macro_groove_factor))
    occ_m = 1.0 - ao_m
    macro_lin = macro * ao_m + (macro * mean_c) * (occ_m * cavity_bounce_scale)
    return near_lin, macro_lin


def main() -> None:
    parser = argparse.ArgumentParser(description="Calibrate GRender optical constants on prusa-fdm-mixer data.")
    parser.add_argument("--layer-height", type=float, default=0.08, help="Layer height in mm (default: 0.08)")
    args = parser.parse_args()

    cal_dir = Path(__file__).resolve().parent
    data_dir = cal_dir / "data"
    out_dir = cal_dir / "out"
    out_dir.mkdir(parents=True, exist_ok=True)

    fit_raw = load_dataset(data_dir / "fitting-set.jsonl")
    hold_raw = load_dataset(data_dir / "holdout-set.jsonl")
    verify_colorimetry_self_test(fit_raw + hold_raw)

    fit_all = prepare_samples(fit_raw, args.layer_height)
    hold_all = prepare_samples(hold_raw, args.layer_height)

    fit_mix = [s for s in fit_all if s["n_comp"] >= 2]
    fit_base = [s for s in fit_all if s["n_comp"] == 1]
    hold_mix = [s for s in hold_all if s["n_comp"] >= 2]
    hold_2 = [s for s in hold_all if s["n_comp"] == 2]
    hold_3 = [s for s in hold_all if s["n_comp"] == 3]
    hold_base = [s for s in hold_all if s["n_comp"] == 1]

    print(
        f"[Dataset] h={args.layer_height:.2f} mm | Fitting: total={len(fit_all)} (mix={len(fit_mix)}, base={len(fit_base)}) | "
        f"Holdout: total={len(hold_all)} (mix={len(hold_mix)} [2c={len(hold_2)}, 3c={len(hold_3)}], base={len(hold_base)})"
    )

    fit_target_labs = np.array([s["target_lab"] for s in fit_all], dtype=np.float64)
    fit_weights = np.array([2.0 if s["n_comp"] == 1 else 1.0 for s in fit_all], dtype=np.float64)

    # Fit 4 orthogonal parameters strictly on fitting-set.jsonl (121 mixes + 24 base swatches with w_base=2.0)
    # under physically energy-conserving bounds (nSpan=2.0 -> nMax=3.0).
    bounds = [
        (10.0, 45.0),   # tauN: controls TD/h -> nEff in [1.0, 3.0]
        (0.02, 0.14),   # grooveAoMacro: physical macro groove AO darkening fraction
        (0.0, 0.85),    # cavityBounceScale: Lambertian energy-conserving multiplicative bounce
        (0.0, 0.25),    # contrastDarken: heterogeneous color difference darkening (0 for monochrome)
    ]

    def objective(theta: np.ndarray) -> float:
        tau_n, groove_ao, bounce_scale, contrast_darken = theta
        pred_labs, _, _ = predict_grender_surrogate(
            fit_all,
            tau_n=float(tau_n),
            groove_ao_macro=float(groove_ao),
            cavity_bounce_scale=float(bounce_scale),
            contrast_darken_coeff=float(contrast_darken),
            n_span=2.0,
            is_before=False,
        )
        de = ciede2000(fit_target_labs, pred_labs)
        return float(np.average(de, weights=fit_weights) + 0.3 * np.percentile(de, 90))

    de_res = differential_evolution(
        objective,
        bounds=bounds,
        seed=42,
        maxiter=120,
        popsize=15,
        tol=1e-6,
        polish=False,
    )
    powell_res = minimize(
        objective,
        de_res.x,
        method="Powell",
        bounds=bounds,
        options={"ftol": 1e-6, "xtol": 1e-5, "maxiter": 400},
    )

    best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken = [float(x) for x in powell_res.x]

    # Map back to GeometryBuilder.ts constants (at defaults uGrooveAoStrength=0.85, uCavityBounceStrength=0.75)
    macro_groove_factor = best_groove_ao / (0.85 * 0.42)
    bounce_coeff = best_bounce_scale / 0.75

    _, _, fit_neffs = predict_grender_surrogate(
        fit_mix, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0
    )

    print("\n=== Fitted Parameters (Trained Strictly on fitting-set.jsonl, w_base=2.0, nMax=3.0) ===")
    print(f"  Loss (wmean + 0.3*p90):  {powell_res.fun:.4f}")
    print(f"  tauN (nMax=3.0):         {best_tau_n:.4f}   (dataset nEff min={np.min(fit_neffs):.3f}, med={np.median(fit_neffs):.3f}, max={np.max(fit_neffs):.3f})")
    print(f"  grooveAoMacro:           {best_groove_ao:.5f}  -> MACRO_GROOVE_FACTOR = {macro_groove_factor:.5f} (was 0.26)")
    print(f"  cavityBounceScale:       {best_bounce_scale:.5f}  -> BOUNCE_COEFF = {bounce_coeff:.5f} (was 0.75)")
    print(f"  contrastDarkenCoeff:     {best_contrast_darken:.5f}")

    # Evaluate on Holdout Subsets (Blind)
    subsets = [
        ("Holdout All Mixes (2+3c)", hold_mix),
        ("Holdout 2-Color", hold_2),
        ("Holdout 3-Color", hold_3),
        ("Holdout 1-Color Base (Sanity)", hold_base),
    ]

    print("\n=== Blind Holdout Evaluation (holdout-set.jsonl) ===")
    header = "| Subset | Model | Count | Median dE00 | Mean dE00 | P90 dE00 | Mean dL* | Mean dC* |"
    sep = "|---|---|---:|---:|---:|---:|---:|---:|"
    print(header)
    print(sep)

    summary_json: dict[str, Any] = {
        "layer_height_mm": args.layer_height,
        "before_params": BEFORE_PARAMS,
        "fitted_params": {
            "tauN": best_tau_n,
            "nSpan": 2.0,
            "nMax": 3.0,
            "grooveAoMacro": best_groove_ao,
            "macroGrooveFactor": macro_groove_factor,
            "cavityBounceScale": best_bounce_scale,
            "bounceCoeff": bounce_coeff,
            "contrastDarkenCoeff": best_contrast_darken,
        },
        "holdout_metrics": {},
    }

    hold_mix_after_labs = None
    hold_mix_after_lins = None

    for name, sub in subsets:
        t_labs = np.array([s["target_lab"] for s in sub], dtype=np.float64)
        lin_labs = predict_linear_rgb(sub)
        bef_labs, _, _ = predict_grender_surrogate(
            sub,
            tau_n=22.0,
            groove_ao_macro=BEFORE_PARAMS["grooveAoMacro"],
            cavity_bounce_scale=BEFORE_PARAMS["cavityBounceScale"],
            contrast_darken_coeff=0.0,
            n_span=2.0,
            is_before=True,
        )
        aft_labs, aft_lins, _ = predict_grender_surrogate(
            sub,
            tau_n=best_tau_n,
            groove_ao_macro=best_groove_ao,
            cavity_bounce_scale=best_bounce_scale,
            contrast_darken_coeff=best_contrast_darken,
            n_span=2.0,
            is_before=False,
        )
        if name == "Holdout All Mixes (2+3c)":
            hold_mix_after_labs = aft_labs
            hold_mix_after_lins = aft_lins

        m_lin = compute_metrics(t_labs, lin_labs)
        m_bef = compute_metrics(t_labs, bef_labs)
        m_aft = compute_metrics(t_labs, aft_labs)
        summary_json["holdout_metrics"][name] = {"linear_rgb": m_lin, "before": m_bef, "after": m_aft}

        for mname, m in [("Linear RGB (n=1.0)", m_lin), ("GRender Before", m_bef), ("GRender After", m_aft)]:
            print(
                f"| {name} | {mname} | {m['count']} | {m['median_de00']:.3f} | {m['mean_de00']:.3f} | "
                f"{m['p90_de00']:.3f} | {m['mean_dL']:+.3f} | {m['mean_dC']:+.3f} |"
            )

    # Top 5 worst errors on Holdout Mixes (After)
    assert hold_mix_after_labs is not None and hold_mix_after_lins is not None
    hold_t_labs = np.array([s["target_lab"] for s in hold_mix], dtype=np.float64)
    de_all = ciede2000(hold_t_labs, hold_mix_after_labs)
    worst_idx = np.argsort(de_all)[::-1][:5]
    print("\n=== Top 5 Worst Errors on Holdout Mixes (After) ===")
    for rank, i in enumerate(worst_idx, 1):
        s = hold_mix[i]
        pred_hex = linear_to_hex(hold_mix_after_lins[i])
        recipe = " + ".join(f"{c['hex']}@{int(round(c['ratio']*100))}%" for c in s["combinations"])
        p_lab = hold_mix_after_labs[i]
        t_lab = s["target_lab"]
        dL = p_lab[0] - t_lab[0]
        note_cause = []
        if any(c["ratio"] <= 0.15 for c in s["combinations"]):
            note_cause.append("minor component extreme ratio")
        if abs(dL) > 5.0:
            note_cause.append("pigment TD differs from lum-heuristic" if dL < 0 else "measured darker/stronger pigment")
        if not note_cause:
            note_cause.append("filament hue/scatter nuance beyond fixed lum-TD")
        print(
            f"  #{rank}: dE00={de_all[i]:.2f} | {recipe} | target={s['target_hex']} L*={t_lab[0]:.1f} a*={t_lab[1]:.1f} b*={t_lab[2]:.1f} "
            f"| pred={pred_hex} L*={p_lab[0]:.1f} a*={p_lab[1]:.1f} b*={p_lab[2]:.1f} | cause: {', '.join(note_cause)}"
        )

    # Near-to-Far Transition Check across candidate tauK values
    print("\n=== Near-to-Far Continuity Check (50/50 Alternating Pairs @ h=0.08mm) ===")
    pairs = [
        ("Blue+Yellow", "#0070FF", "#FFE000"),
        ("Cyan+Yellow", "#009BC3", "#F6B921"),
        ("Red+Blue", "#FF0000", "#0000FF"),
        ("White+Blue", "#FFFFFF", "#0070FF"),
    ]
    best_tau_k = 18.0
    best_jump = 1e9
    for cand_tau_k in [6.0, 8.0, 10.0, 12.0, 15.0, 18.0]:
        jumps = []
        dLs = []
        for _, ha, hb in pairs:
            ca = clamp_plastic_albedo(srgb_to_linear(hex_to_srgb(ha)))
            cb = clamp_plastic_albedo(srgb_to_linear(hex_to_srgb(hb)))
            near_l, macro_l = near_field_spatial_average(
                ca, cb, compute_default_td(ca), compute_default_td(cb),
                args.layer_height, best_tau_n, 2.0, cand_tau_k,
                0.85, best_bounce_scale, best_contrast_darken, macro_groove_factor, is_before=False
            )
            la, lb = linear_rgb_to_lab(near_l), linear_rgb_to_lab(macro_l)
            jumps.append(float(ciede2000(lb, la)))
            dLs.append(abs(float(la[0] - lb[0])))
        mean_jump = float(np.mean(jumps))
        print(f"  tauK={cand_tau_k:4.1f} -> mean near/far dE00={mean_jump:.3f}, max={np.max(jumps):.3f}, mean|dL*|={np.mean(dLs):.3f}")
        if mean_jump < best_jump:
            best_jump = mean_jump
            best_tau_k = cand_tau_k

    # 4 Hard Checks in Python Surrogate
    print("\n=== Hard Gate Checks (Python Surrogate) ===")
    # 1. Monochrome hue stability (TD off vs TD on)
    mono_hexes = ["#E6E6E6", "#808080", "#303030", "#E02020", "#FFE000", "#0070FF"]
    mono_shifts = []
    for hx in mono_hexes:
        s_mono = prepare_samples([{"hex": hx, "lab": {"L": 50, "a": 0, "b": 0}, "combinations": [{"hex": hx, "ratio": 1.0}]}], args.layer_height)
        lab_off, _, _ = predict_grender_surrogate(s_mono, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0, td_scale=0.0)
        lab_on, _, _ = predict_grender_surrogate(s_mono, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0, td_scale=1.0)
        mono_shifts.append(float(ciede2000(lab_off[0], lab_on[0])))
    print(f"  1. Monochrome TD off vs on max dE00 shift: {max(mono_shifts):.6f} (PASS={max(mono_shifts) < 1e-4})")

    # 2. 50/50 Blue(#0070FF) + Yellow(#FFE000) @ 0.08mm -> Green
    by_sample = prepare_samples([{"hex": "#3E9571", "lab": {"L": 55, "a": -35, "b": 11}, "combinations": [{"hex": "#0070FF", "ratio": 0.5}, {"hex": "#FFE000", "ratio": 0.5}]}], args.layer_height)
    by_off, _, _ = predict_grender_surrogate(by_sample, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0, td_scale=0.0)
    by_norm, by_norm_lin, _ = predict_grender_surrogate(by_sample, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0, td_scale=1.0)
    by_high, by_high_lin, _ = predict_grender_surrogate(by_sample, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0, td_scale=2.0)
    print(
        f"  2. Blue(#0070FF)+Yellow(#FFE000) 50/50 @ 0.08mm: normal_pla={linear_to_hex(by_norm_lin[0])} "
        f"(L*={by_norm[0,0]:.1f}, a*={by_norm[0,1]:.1f}, b*={by_norm[0,2]:.1f}) -> green? {by_norm[0,1] < -15.0}"
    )

    # 3. Monotonic off -> normal -> translucent
    wob_sample = prepare_samples([{"hex": "#7D7D7D", "lab": {"L": 50, "a": 0, "b": 0}, "combinations": [{"hex": "#FFFFFF", "ratio": 0.43}, {"hex": "#FF7F00", "ratio": 0.24}, {"hex": "#0070FF", "ratio": 0.33}]}], args.layer_height)
    w_off, _, _ = predict_grender_surrogate(wob_sample, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0, td_scale=0.0)
    w_norm, _, _ = predict_grender_surrogate(wob_sample, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0, td_scale=1.0)
    w_high, _, _ = predict_grender_surrogate(wob_sample, best_tau_n, best_groove_ao, best_bounce_scale, best_contrast_darken, n_span=2.0, td_scale=2.0)
    mono_by = (by_off[0, 1] >= by_norm[0, 1] >= by_high[0, 1]) and (by_off[0, 0] > by_norm[0, 0] >= by_high[0, 0])
    mono_wob = (w_off[0, 0] > w_norm[0, 0] > w_high[0, 0])
    print(
        f"  3. Monotonic TD (off->norm->high): BY a*=({by_off[0,1]:.1f}->{by_norm[0,1]:.1f}->{by_high[0,1]:.1f}), "
        f"WOB L*=({w_off[0,0]:.1f}->{w_norm[0,0]:.1f}->{w_high[0,0]:.1f}), PASS={mono_by and mono_wob}"
    )

    summary_json["recommended_tau_k"] = best_tau_k
    summary_json["near_far_mean_de00"] = best_jump
    (out_dir / "calibration_fit.json").write_text(json.dumps(summary_json, indent=2), encoding="utf-8")
    print(f"\nSaved fit summary to {out_dir / 'calibration_fit.json'}")


if __name__ == "__main__":
    main()
