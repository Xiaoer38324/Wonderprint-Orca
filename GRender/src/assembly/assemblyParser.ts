import * as THREE from 'three';
import type { ParsedGcodeData, ParsedPlateObject } from '../types';

/**
 * 多盘 3MF 装配位置解析 / 校验 / 矩阵计算（浏览器端，纯 TypeScript）。
 *
 * 坐标系约定：
 *  - Slicer / 3MF 原生空间为 Z-up。
 *  - Three.js 场景为 Y-up，基变换为 C: (x_s, y_s, z_s) -> (x_s, z_s, -y_s)。
 *  - 3MF transform 采用行向量右乘约定 [x y z 1] * M_row，转换成 THREE.Matrix4（列向量）时需要转置。
 */

export type AssemblyErrorCode =
  | 'invalidModelXml'
  | 'invalidSettingsXml'
  | 'nonInvertibleMatrix'
  | 'assembleAnchorMismatch'
  | 'unmatchedObject'
  | 'noPlateObjects';

export class AssemblyError extends Error {
  readonly code: AssemblyErrorCode;
  readonly details: Record<string, string | number>;

  constructor(code: AssemblyErrorCode, message: string, details: Record<string, string | number> = {}) {
    super(message);
    this.name = 'AssemblyError';
    this.code = code;
    this.details = details;
  }
}

// ---------------------------------------------------------------------------
// XML helpers
// ---------------------------------------------------------------------------

function elementChildren(parent: Element, localName: string): Element[] {
  const out: Element[] = [];
  for (let i = 0; i < parent.children.length; i++) {
    const child = parent.children[i];
    if (child.localName === localName) out.push(child);
  }
  return out;
}

function findElementsByLocalName(root: Document | Element, localName: string): Element[] {
  const direct = root.getElementsByTagName(localName);
  if (direct.length > 0) return Array.from(direct);
  const out: Element[] = [];
  const all = root.getElementsByTagName('*');
  for (let i = 0; i < all.length; i++) {
    if (all[i].localName === localName) out.push(all[i]);
  }
  return out;
}

function getMetadataValue(el: Element, key: string): string | undefined {
  const metas = elementChildren(el, 'metadata');
  for (const meta of metas) {
    if (meta.getAttribute('key') === key) return meta.getAttribute('value') ?? '';
  }
  return undefined;
}

function getAttributeOrMetadata(el: Element, attr: string, metaKey = attr): string | undefined {
  const direct = el.getAttribute(attr);
  if (direct !== null) return direct;
  return getMetadataValue(el, metaKey);
}

function parseNumberList(value: string | null | undefined, expected: number): number[] | null {
  if (!value) return null;
  const nums = value
    .trim()
    .split(/[\s,]+/)
    .filter((s) => s.length > 0)
    .map(Number);
  if (nums.length < expected) return null;
  for (let i = 0; i < expected; i++) {
    if (!Number.isFinite(nums[i])) return null;
  }
  return nums.slice(0, expected);
}

/**
 * 3MF transform="m0 m1 m2 m3 m4 m5 m6 m7 m8 tx ty tz"
 * 行向量约定 [x,y,z,1] * M_row，转置为 THREE.Matrix4 的列向量矩阵。
 */
export function parse3mfTransform(value: string | null | undefined): THREE.Matrix4 | null {
  const nums = parseNumberList(value, 12);
  if (!nums) return null;
  const [m0, m1, m2, m3, m4, m5, m6, m7, m8, tx, ty, tz] = nums;
  return new THREE.Matrix4().set(
    m0, m3, m6, tx,
    m1, m4, m7, ty,
    m2, m5, m8, tz,
    0, 0, 0, 1
  );
}

function identityTransform(): THREE.Matrix4 {
  return new THREE.Matrix4();
}

function translationOf(matrix: THREE.Matrix4): [number, number, number] {
  const e = matrix.elements;
  return [e[12], e[13], e[14]];
}

function parseXmlDocument(xml: string, code: 'invalidModelXml' | 'invalidSettingsXml'): Document {
  let doc: Document;
  try {
    doc = new DOMParser().parseFromString(xml, 'application/xml');
  } catch (err) {
    throw new AssemblyError(code, `Failed to parse XML: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (doc.getElementsByTagName('parsererror').length > 0) {
    throw new AssemblyError(code, 'XML parser reported an error');
  }
  if (!doc.documentElement) {
    throw new AssemblyError(code, 'XML document is empty');
  }
  return doc;
}

// ---------------------------------------------------------------------------
// 3dmodel.model
// ---------------------------------------------------------------------------

export interface AssemblyBuildItem {
  objectId: string;
  /** 同一 objectId 按出现顺序自动赋予 0, 1, 2... */
  instanceId: number;
  printable: boolean;
  transform: THREE.Matrix4;
  translation: [number, number, number];
  itemIndex: number;
}

export interface ParsedModel3Mf {
  items: AssemblyBuildItem[];
}

export function parse3dModelXml(xml: string): ParsedModel3Mf {
  const doc = parseXmlDocument(xml, 'invalidModelXml');
  const items: AssemblyBuildItem[] = [];
  const instanceCounts = new Map<string, number>();

  const builds = findElementsByLocalName(doc, 'build');
  for (const build of builds) {
    const itemEls = elementChildren(build, 'item');
    for (const itemEl of itemEls) {
      const printableRaw = itemEl.getAttribute('printable');
      const printable = !(printableRaw === '0' || printableRaw === 'false');
      if (!printable) continue;
      const objectId = itemEl.getAttribute('objectid');
      if (!objectId) continue;

      const instanceId = instanceCounts.get(objectId) ?? 0;
      instanceCounts.set(objectId, instanceId + 1);

      const transform = parse3mfTransform(itemEl.getAttribute('transform')) ?? identityTransform();
      items.push({
        objectId,
        instanceId,
        printable,
        transform,
        translation: translationOf(transform),
        itemIndex: items.length,
      });
    }
  }

  return { items };
}

// ---------------------------------------------------------------------------
// model_settings.config
// ---------------------------------------------------------------------------

export interface AssemblyPartInfo {
  id?: string;
  subtype?: string;
  name?: string;
}

export interface AssemblyObjectInfo {
  id: string;
  name?: string;
  extruder?: number;
  parts: AssemblyPartInfo[];
  /** 纯 negative_part / modifier_part 对象不参与装配渲染 */
  ignorable: boolean;
}

export interface AssemblyModelInstanceInfo {
  objectId: string;
  instanceId: number;
  identifyId?: string;
}

export interface AssemblyPlateInfo {
  plateId: number;
  instances: AssemblyModelInstanceInfo[];
}

export interface AssemblyAssembleItem {
  objectId: string;
  instanceId: number;
  transform: THREE.Matrix4;
  offset: [number, number, number];
  translation: [number, number, number];
}

export interface ParsedModelSettings {
  objects: Map<string, AssemblyObjectInfo>;
  plates: AssemblyPlateInfo[];
  assembleItems: AssemblyAssembleItem[];
}

function parseInstanceId(value: string | undefined): number {
  if (value === undefined) return 0;
  const n = parseInt(value, 10);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function parseModelSettingsXml(xml: string): ParsedModelSettings {
  const doc = parseXmlDocument(xml, 'invalidSettingsXml');
  const root = doc.documentElement;

  const objects = new Map<string, AssemblyObjectInfo>();
  const objectEls = elementChildren(root, 'object');
  for (const objectEl of objectEls) {
    const id = objectEl.getAttribute('id');
    if (!id) continue;
    const name = getAttributeOrMetadata(objectEl, 'name');
    const extruderRaw = getAttributeOrMetadata(objectEl, 'extruder');
    const extruderNum = extruderRaw !== undefined ? parseInt(extruderRaw, 10) : NaN;
    const parts: AssemblyPartInfo[] = elementChildren(objectEl, 'part').map((partEl) => ({
      id: partEl.getAttribute('id') ?? undefined,
      subtype: partEl.getAttribute('subtype') ?? getMetadataValue(partEl, 'subtype'),
      name: getAttributeOrMetadata(partEl, 'name'),
    }));
    const ignorable =
      parts.length > 0 &&
      parts.every((p) => p.subtype === 'negative_part' || p.subtype === 'modifier_part');
    objects.set(id, {
      id,
      name,
      extruder: Number.isFinite(extruderNum) ? extruderNum : undefined,
      parts,
      ignorable,
    });
  }

  const plates: AssemblyPlateInfo[] = [];
  const plateEls = elementChildren(root, 'plate');
  plateEls.forEach((plateEl, idx) => {
    const platerIdRaw = getAttributeOrMetadata(plateEl, 'plater_id');
    const parsedPlateId = platerIdRaw !== undefined ? parseInt(platerIdRaw, 10) : NaN;
    const plateId = Number.isFinite(parsedPlateId) ? parsedPlateId : idx + 1;

    const instances: AssemblyModelInstanceInfo[] = [];
    for (const miEl of elementChildren(plateEl, 'model_instance')) {
      const objectId = getAttributeOrMetadata(miEl, 'object_id');
      if (!objectId) continue;
      const instanceIdRaw = getAttributeOrMetadata(miEl, 'instance_id');
      const identifyId = getAttributeOrMetadata(miEl, 'identify_id');
      instances.push({
        objectId,
        instanceId: parseInstanceId(instanceIdRaw),
        identifyId: identifyId !== undefined && identifyId !== '' ? identifyId : undefined,
      });
    }
    plates.push({ plateId, instances });
  });

  const assembleItems: AssemblyAssembleItem[] = [];
  const assembleEls = findElementsByLocalName(doc, 'assemble');
  for (const assembleEl of assembleEls) {
    for (const itemEl of elementChildren(assembleEl, 'assemble_item')) {
      const objectId = itemEl.getAttribute('object_id') ?? itemEl.getAttribute('objectid');
      if (!objectId) continue;
      const instanceIdRaw = itemEl.getAttribute('instance_id') ?? itemEl.getAttribute('instanceid');
      const transform = parse3mfTransform(itemEl.getAttribute('transform')) ?? identityTransform();
      const offsetNums = parseNumberList(itemEl.getAttribute('offset'), 3);
      const offset: [number, number, number] = offsetNums
        ? [offsetNums[0], offsetNums[1], offsetNums[2]]
        : [0, 0, 0];
      assembleItems.push({
        objectId,
        instanceId: parseInstanceId(instanceIdRaw ?? undefined),
        transform,
        offset,
        translation: translationOf(transform),
      });
    }
  }

  return { objects, plates, assembleItems };
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

function determinant3(matrix: THREE.Matrix4): number {
  const e = matrix.elements;
  return (
    e[0] * (e[5] * e[10] - e[9] * e[6]) -
    e[4] * (e[1] * e[10] - e[9] * e[2]) +
    e[8] * (e[1] * e[6] - e[5] * e[2])
  );
}

export interface AssembleAnchorValidation {
  anchor: [number, number, number] | null;
  maxDeviationMm: number;
}

/**
 * 校验：
 *  1. 每个 M_build / M_assemble 线性部分行列式绝对值 > 1e-6（可逆）。
 *  2. 所有 assemble_item 的 A_i = T_i - offset_i 聚簇到同一锚点（欧氏距离容差 1.0 mm）。
 */
export function validateAssemblyMetadata(
  model: ParsedModel3Mf,
  settings: ParsedModelSettings
): AssembleAnchorValidation {
  for (const item of model.items) {
    if (Math.abs(determinant3(item.transform)) <= 1e-6) {
      throw new AssemblyError(
        'nonInvertibleMatrix',
        `Build item (object_id=${item.objectId}, instance_id=${item.instanceId}) has a non-invertible transform`,
        { objectId: item.objectId, instanceId: item.instanceId, matrix: 'build' }
      );
    }
  }

  for (const item of settings.assembleItems) {
    if (Math.abs(determinant3(item.transform)) <= 1e-6) {
      throw new AssemblyError(
        'nonInvertibleMatrix',
        `Assemble item (object_id=${item.objectId}, instance_id=${item.instanceId}) has a non-invertible transform`,
        { objectId: item.objectId, instanceId: item.instanceId, matrix: 'assemble' }
      );
    }
  }

  if (settings.assembleItems.length === 0) {
    return { anchor: null, maxDeviationMm: 0 };
  }

  const anchors = settings.assembleItems.map((it) => {
    const [tx, ty, tz] = it.translation;
    return [tx - it.offset[0], ty - it.offset[1], tz - it.offset[2]] as [number, number, number];
  });
  let ax = 0;
  let ay = 0;
  let az = 0;
  for (const a of anchors) {
    ax += a[0];
    ay += a[1];
    az += a[2];
  }
  ax /= anchors.length;
  ay /= anchors.length;
  az /= anchors.length;

  let maxDeviation = 0;
  for (const a of anchors) {
    const d = Math.hypot(a[0] - ax, a[1] - ay, a[2] - az);
    if (d > maxDeviation) maxDeviation = d;
  }
  if (maxDeviation > 1.0) {
    throw new AssemblyError(
      'assembleAnchorMismatch',
      `Assembly anchor mismatch: max deviation ${maxDeviation.toFixed(3)} mm exceeds 1.0 mm tolerance`,
      { maxDeviationMm: +maxDeviation.toFixed(3) }
    );
  }
  return { anchor: [ax, ay, az], maxDeviationMm: maxDeviation };
}

// ---------------------------------------------------------------------------
// Assembly metadata bundle
// ---------------------------------------------------------------------------

export interface AssemblyMetadata {
  buildItems: AssemblyBuildItem[];
  objects: Map<string, AssemblyObjectInfo>;
  plates: AssemblyPlateInfo[];
  assembleItems: AssemblyAssembleItem[];
  anchor: [number, number, number] | null;
}

export function parseAssemblyMetadata(modelXml: string, settingsXml: string): AssemblyMetadata {
  const model = parse3dModelXml(modelXml);
  const settings = parseModelSettingsXml(settingsXml);
  const validation = validateAssemblyMetadata(model, settings);
  return {
    buildItems: model.items,
    objects: settings.objects,
    plates: settings.plates,
    assembleItems: settings.assembleItems,
    anchor: validation.anchor,
  };
}

// ---------------------------------------------------------------------------
// Object matching
// ---------------------------------------------------------------------------

export function normalizeObjectName(raw: string): string {
  let s = raw.trim();
  for (let pass = 0; pass < 3; pass++) {
    s = s.replace(/_copy_\d+$/i, '');
    s = s.replace(/_id_\d+$/i, '');
    s = s.replace(/\s+copy\s+\d+$/i, '');
    s = s.replace(/\s+id:\s*\S+$/i, '');
  }
  return s.trim().toLowerCase();
}

function getGcodeCentroid(data: ParsedGcodeData): [number, number] {
  const { positions, segmentCount } = data;
  let sx = 0;
  let sy = 0;
  let wSum = 0;
  for (let i = 0; i < segmentCount; i++) {
    const p = i * 6;
    const mx = (positions[p] + positions[p + 3]) * 0.5;
    const my = (positions[p + 1] + positions[p + 4]) * 0.5;
    const dx = positions[p + 3] - positions[p];
    const dy = positions[p + 4] - positions[p + 1];
    const len = Math.hypot(dx, dy);
    const w = len > 1e-6 ? len : 1;
    sx += mx * w;
    sy += my * w;
    wSum += w;
  }
  if (wSum <= 1e-9) return [0, 0];
  return [sx / wSum, sy / wSum];
}

function getGcodeBboxCenter(data: ParsedGcodeData): [number, number] {
  return [(data.bounds.minX + data.bounds.maxX) * 0.5, (data.bounds.minY + data.bounds.maxY) * 0.5];
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  if (sorted.length % 2 === 1) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) * 0.5;
}

interface Candidate {
  key: string;
  buildItem: AssemblyBuildItem;
  identifyId?: string;
  objectInfo?: AssemblyObjectInfo;
}

function getPlateCandidates(metadata: AssemblyMetadata, plateIndex: number): Candidate[] {
  const buildByKey = new Map<string, AssemblyBuildItem>();
  for (const item of metadata.buildItems) {
    buildByKey.set(`${item.objectId}#${item.instanceId}`, item);
  }

  const plate = metadata.plates.find((p) => p.plateId === plateIndex);
  const candidates: Candidate[] = [];
  const seen = new Set<string>();

  const addCandidate = (objectId: string, instanceId: number, identifyId?: string) => {
    const key = `${objectId}#${instanceId}`;
    if (seen.has(key)) return;
    const buildItem = buildByKey.get(key);
    if (!buildItem) return;
    const objectInfo = metadata.objects.get(objectId);
    if (objectInfo?.ignorable) return;
    seen.add(key);
    candidates.push({ key, buildItem, identifyId, objectInfo });
  };

  if (plate && plate.instances.length > 0) {
    for (const inst of plate.instances) {
      addCandidate(inst.objectId, inst.instanceId, inst.identifyId);
    }
  } else {
    // 老版本 3MF 可能没有 <plate> 列表：退化为该盘使用全部 build item
    for (const item of metadata.buildItems) {
      addCandidate(item.objectId, item.instanceId);
    }
  }
  return candidates;
}

function popcount(n: number): number {
  let c = 0;
  while (n > 0) {
    n &= n - 1;
    c++;
  }
  return c;
}

/** 矩形代价矩阵最小化指派；bucket 数大于 candidate 数时返回空指派。 */
function optimalAssignment(cost: number[][]): number[] {
  const n = cost.length;
  if (n === 0) return [];
  const m = cost[0]?.length ?? 0;
  if (m === 0 || n > m) return new Array<number>(n).fill(-1);

  if (m > 14) {
    // 超大规模兜底：全局最小边贪心
    const edges: Array<{ b: number; c: number; d: number }> = [];
    for (let b = 0; b < n; b++) {
      for (let c = 0; c < m; c++) edges.push({ b, c, d: cost[b][c] });
    }
    edges.sort((a, b) => a.d - b.d);
    const result = new Array<number>(n).fill(-1);
    const usedC = new Set<number>();
    for (const e of edges) {
      if (result[e.b] !== -1 || usedC.has(e.c)) continue;
      result[e.b] = e.c;
      usedC.add(e.c);
    }
    return result;
  }

  const size = 1 << m;
  const dp = new Float64Array(size);
  dp.fill(Infinity);
  dp[0] = 0;
  const parent = new Int32Array(size);
  parent.fill(-1);

  for (let mask = 0; mask < size; mask++) {
    const assigned = popcount(mask);
    if (assigned >= n || !Number.isFinite(dp[mask])) continue;
    for (let c = 0; c < m; c++) {
      if (mask & (1 << c)) continue;
      const nextMask = mask | (1 << c);
      const nextCost = dp[mask] + cost[assigned][c];
      if (nextCost < dp[nextMask]) {
        dp[nextMask] = nextCost;
        parent[nextMask] = c;
      }
    }
  }

  let bestMask = -1;
  let bestCost = Infinity;
  for (let mask = 0; mask < size; mask++) {
    if (popcount(mask) === n && dp[mask] < bestCost) {
      bestCost = dp[mask];
      bestMask = mask;
    }
  }
  if (bestMask < 0) return new Array<number>(n).fill(-1);

  const result = new Array<number>(n).fill(-1);
  let mask = bestMask;
  for (let k = n; k > 0; k--) {
    const c = parent[mask];
    if (c < 0) break;
    result[k - 1] = c;
    mask ^= 1 << c;
  }
  return result;
}

// ---------------------------------------------------------------------------
// Matrices
// ---------------------------------------------------------------------------

/** Slicer Z-up -> Three.js Y-up 基变换矩阵 C */
export const SLICER_TO_THREE_BASIS = new THREE.Matrix4().set(
  1, 0, 0, 0,
  0, 0, 1, 0,
  0, -1, 0, 0,
  0, 0, 0, 1
);

export const SLICER_TO_THREE_BASIS_INV = new THREE.Matrix4().set(
  1, 0, 0, 0,
  0, 0, -1, 0,
  0, 1, 0, 0,
  0, 0, 0, 1
);

export interface AssemblyPartMatrices {
  gcodeToAssembly: THREE.Matrix4;
  threeMatrix: THREE.Matrix4;
}

/**
 * M_gcode->asm = M_asm * M_build^-1 * T(Ox, Oy, 0)
 * M_three      = C * M_gcode->asm * C^-1
 */
export function computeAssemblyPartMatrices(
  buildTransform: THREE.Matrix4,
  assembleTransform: THREE.Matrix4,
  plateOrigin: [number, number]
): AssemblyPartMatrices {
  const plateTranslation = new THREE.Matrix4().makeTranslation(plateOrigin[0], plateOrigin[1], 0);
  const inverseBuild = new THREE.Matrix4().copy(buildTransform).invert();
  const gcodeToAssembly = new THREE.Matrix4()
    .copy(assembleTransform)
    .multiply(inverseBuild)
    .multiply(plateTranslation);
  const threeMatrix = new THREE.Matrix4()
    .copy(SLICER_TO_THREE_BASIS)
    .multiply(gcodeToAssembly)
    .multiply(SLICER_TO_THREE_BASIS_INV);
  return { gcodeToAssembly, threeMatrix };
}

// ---------------------------------------------------------------------------
// Resolve (match + matrix + palette remap)
// ---------------------------------------------------------------------------

export interface AssemblyPlateResolveInput {
  plateIndex: number;
  plateOrigin?: [number, number];
  objects: ParsedPlateObject[];
}

export interface ResolvedAssemblyPart {
  data: ParsedGcodeData;
  threeMatrix: THREE.Matrix4;
  rawName: string;
  identifyId?: string;
  instanceId?: number;
  objectId: string;
  buildInstanceId: number;
  plateIndex: number;
  plateOrigin: [number, number];
  matchPriority: 1 | 2 | 3 | 4;
  modelName?: string;
  extruder?: number;
}

export interface ResolveAssemblyInput {
  modelXml: string;
  settingsXml: string;
  plates: AssemblyPlateResolveInput[];
  filamentColors?: string[];
}

export interface ResolvedAssembly {
  parts: ResolvedAssemblyPart[];
  globalFilamentColors: string[];
  metadata: AssemblyMetadata;
}

interface PlateMatch {
  bucketIndex: number;
  candidateIndex: number;
  priority: 1 | 2 | 3 | 4;
}

/**
 * 在单个盘的候选集中按四级优先级匹配 G-code 物体桶：
 *  1. identify_id (+ instance_id)
 *  2. 标准化对象名 + instance_id
 *  3. 该盘唯一候选 + 唯一物体桶
 *  4. G-code XY 质心（+ plateOrigin）与 build 平移最近的二维最优一一指派
 */
function resolvePlateParts(
  metadata: AssemblyMetadata,
  plateInput: AssemblyPlateResolveInput,
  assembleByKey: Map<string, AssemblyAssembleItem>
): ResolvedAssemblyPart[] {
  const { plateIndex, objects } = plateInput;
  if (objects.length === 0) return [];
  const candidates = getPlateCandidates(metadata, plateIndex);
  if (candidates.length === 0) {
    throw new AssemblyError(
      'unmatchedObject',
      `Plate ${plateIndex}: no matching 3D model objects found in model metadata`,
      { plateIndex }
    );
  }

  const matches: PlateMatch[] = [];
  const matchedBucketSet = new Set<number>();
  const usedCandidateSet = new Set<number>();

  const assign = (bucketIndex: number, candidateIndex: number, priority: 1 | 2 | 3 | 4) => {
    if (matchedBucketSet.has(bucketIndex) || usedCandidateSet.has(candidateIndex)) return;
    matchedBucketSet.add(bucketIndex);
    usedCandidateSet.add(candidateIndex);
    matches.push({ bucketIndex, candidateIndex, priority });
  };

  // Priority 1: identify_id (+ instance_id)
  for (let bi = 0; bi < objects.length; bi++) {
    const obj = objects[bi];
    if (!obj.identifyId) continue;
    let exact = -1;
    let fallback = -1;
    for (let ci = 0; ci < candidates.length; ci++) {
      if (usedCandidateSet.has(ci)) continue;
      const cand = candidates[ci];
      if (cand.identifyId !== obj.identifyId) continue;
      if (obj.instanceId === undefined || cand.buildItem.instanceId === obj.instanceId) {
        exact = ci;
        break;
      }
      if (fallback === -1) fallback = ci;
    }
    const chosen = exact >= 0 ? exact : fallback;
    if (chosen >= 0) assign(bi, chosen, 1);
  }

  // Priority 2: normalized object name + instance_id
  for (let bi = 0; bi < objects.length; bi++) {
    if (matchedBucketSet.has(bi)) continue;
    const obj = objects[bi];
    const nameNorm = normalizeObjectName(obj.rawName);
    if (!nameNorm) continue;

    let nameMatches = 0;
    let exactInstance = -1;
    let firstNameMatch = -1;
    for (let ci = 0; ci < candidates.length; ci++) {
      if (usedCandidateSet.has(ci)) continue;
      const cand = candidates[ci];
      const candName = cand.objectInfo?.name ? normalizeObjectName(cand.objectInfo.name) : '';
      if (!candName || candName !== nameNorm) continue;
      nameMatches++;
      if (firstNameMatch < 0) firstNameMatch = ci;
      if (obj.instanceId !== undefined && cand.buildItem.instanceId === obj.instanceId) {
        exactInstance = ci;
        break;
      }
    }
    if (obj.instanceId !== undefined) {
      if (exactInstance >= 0) assign(bi, exactInstance, 2);
    } else if (nameMatches === 1 && firstNameMatch >= 0) {
      assign(bi, firstNameMatch, 2);
    }
  }

  // Priority 3: single candidate + single bucket
  if (
    candidates.length === 1 &&
    objects.length === 1 &&
    !matchedBucketSet.has(0) &&
    !usedCandidateSet.has(0)
  ) {
    assign(0, 0, 3);
  }

  // Priority 4: spatial nearest-neighbor optimal assignment
  const remainingBuckets: number[] = [];
  for (let bi = 0; bi < objects.length; bi++) {
    if (!matchedBucketSet.has(bi)) remainingBuckets.push(bi);
  }
  const remainingCandidates: number[] = [];
  for (let ci = 0; ci < candidates.length; ci++) {
    if (!usedCandidateSet.has(ci)) remainingCandidates.push(ci);
  }

  if (remainingBuckets.length > 0) {
    if (remainingCandidates.length < remainingBuckets.length) {
      const unmatched = remainingBuckets.map((bi) => objects[bi].rawName).join(', ');
      throw new AssemblyError(
        'unmatchedObject',
        `Plate ${plateIndex}: cannot match G-code objects to model objects (${unmatched})`,
        { plateIndex, objects: unmatched }
      );
    }

    // 计算用于代价函数的盘原点
    let matchingOrigin: [number, number];
    if (plateInput.plateOrigin) {
      matchingOrigin = [plateInput.plateOrigin[0], plateInput.plateOrigin[1]];
    } else {
      const dxs: number[] = [];
      const dys: number[] = [];
      for (const m of matches) {
        const bucket = objects[m.bucketIndex];
        const cand = candidates[m.candidateIndex];
        const center = getGcodeBboxCenter(bucket.data);
        dxs.push(cand.buildItem.translation[0] - center[0]);
        dys.push(cand.buildItem.translation[1] - center[1]);
      }
      if (dxs.length > 0) {
        matchingOrigin = [median(dxs), median(dys)];
      } else {
        let buildMeanX = 0;
        let buildMeanY = 0;
        for (const c of candidates) {
          buildMeanX += c.buildItem.translation[0];
          buildMeanY += c.buildItem.translation[1];
        }
        buildMeanX /= candidates.length;
        buildMeanY /= candidates.length;
        let gcodeMeanX = 0;
        let gcodeMeanY = 0;
        for (const obj of objects) {
          const center = getGcodeCentroid(obj.data);
          gcodeMeanX += center[0];
          gcodeMeanY += center[1];
        }
        gcodeMeanX /= objects.length;
        gcodeMeanY /= objects.length;
        matchingOrigin = [buildMeanX - gcodeMeanX, buildMeanY - gcodeMeanY];
      }
    }

    const cost: number[][] = remainingBuckets.map((bi) => {
      const centroid = getGcodeCentroid(objects[bi].data);
      const gx = centroid[0] + matchingOrigin[0];
      const gy = centroid[1] + matchingOrigin[1];
      return remainingCandidates.map((ci) => {
        const t = candidates[ci].buildItem.translation;
        const dx = gx - t[0];
        const dy = gy - t[1];
        return dx * dx + dy * dy;
      });
    });
    const assignment = optimalAssignment(cost);
    for (let k = 0; k < remainingBuckets.length; k++) {
      const localCand = assignment[k];
      if (localCand >= 0) {
        assign(remainingBuckets[k], remainingCandidates[localCand], 4);
      }
    }

    const stillUnmatched = objects.filter((_, bi) => !matchedBucketSet.has(bi));
    if (stillUnmatched.length > 0) {
      const names = stillUnmatched.map((o) => o.rawName).join(', ');
      throw new AssemblyError(
        'unmatchedObject',
        `Plate ${plateIndex}: unmatched G-code objects (${names})`,
        { plateIndex, objects: names }
      );
    }
  }

  // 最终盘原点：优先 C++ 传入；否则用该盘所有已匹配物体的 build 平移 - G-code XY 包围盒中心 的中位数
  let plateOrigin: [number, number];
  if (plateInput.plateOrigin) {
    plateOrigin = [plateInput.plateOrigin[0], plateInput.plateOrigin[1]];
  } else {
    const dxs: number[] = [];
    const dys: number[] = [];
    for (const m of matches) {
      const bucket = objects[m.bucketIndex];
      const cand = candidates[m.candidateIndex];
      const center = getGcodeBboxCenter(bucket.data);
      dxs.push(cand.buildItem.translation[0] - center[0]);
      dys.push(cand.buildItem.translation[1] - center[1]);
    }
    plateOrigin = [median(dxs), median(dys)];
  }

  const parts: ResolvedAssemblyPart[] = [];
  for (const m of matches) {
    const obj = objects[m.bucketIndex];
    const cand = candidates[m.candidateIndex];
    const buildItem = cand.buildItem;
    const assembleItem = assembleByKey.get(cand.key);
    // 文件没有 <assemble> 段时，用该物体的 build 变换兜底（等效于保留原热床摆放）
    const assembleTransform = assembleItem ? assembleItem.transform : buildItem.transform;
    const matrices = computeAssemblyPartMatrices(buildItem.transform, assembleTransform, plateOrigin);
    parts.push({
      data: obj.data,
      threeMatrix: matrices.threeMatrix,
      rawName: obj.rawName,
      identifyId: obj.identifyId,
      instanceId: obj.instanceId,
      objectId: buildItem.objectId,
      buildInstanceId: buildItem.instanceId,
      plateIndex,
      plateOrigin,
      matchPriority: m.priority,
      modelName: cand.objectInfo?.name,
      extruder: cand.objectInfo?.extruder,
    });
  }
  return parts;
}

// ---------------------------------------------------------------------------
// Global filament palette
// ---------------------------------------------------------------------------

export function normalizeAssemblyHexColor(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const s = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toUpperCase();
  if (/^#[0-9a-fA-F]{8}$/.test(s)) return s.slice(0, 7).toUpperCase();
  if (/^[0-9a-fA-F]{6}$/.test(s)) return `#${s.toUpperCase()}`;
  return null;
}

function remapObjectColorIndices(data: ParsedGcodeData, indexMap: number[]): void {
  if (indexMap.length === 0) return;
  const remap = (arr: Uint16Array) => {
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (v === 0xffff) continue;
      arr[i] = indexMap[v % indexMap.length];
    }
  };
  remap(data.colorIndices);
  remap(data.backingColorIndices);
}

/**
 * 统一多盘全局耗材色板并重映射各物体的 colorIndices / backingColorIndices。
 * - 切片端提供了 filamentColors：以其为基准，但按标准 6 位 HEX 去重（同一批耗材中
 *   不同 G-code / 不同槽位的同色耗材视为同一个耗材），各盘局部颜色按 HEX 重映射到
 *   首个同色槽位；若出现未提供的颜色则追加到色板末尾。
 * - 未提供：合并所有盘的 filamentColors，按 HEX 去重。
 * - 0xFFFF（无背衬哨兵）保持不变。
 */
export function unifyFilamentColors(
  explicitColors: string[] | undefined,
  objects: ParsedPlateObject[]
): string[] {
  const palette: string[] = [];
  const hexToIndex = new Map<string, number>();

  if (explicitColors && explicitColors.length > 0) {
    for (const raw of explicitColors) {
      const norm = normalizeAssemblyHexColor(raw) ?? '#CCCCCC';
      if (!hexToIndex.has(norm)) {
        hexToIndex.set(norm, palette.length);
        palette.push(norm);
      }
    }
  } else {
    for (const obj of objects) {
      for (const raw of obj.data.filamentColors) {
        const norm = normalizeAssemblyHexColor(raw) ?? '#CCCCCC';
        if (!hexToIndex.has(norm)) {
          hexToIndex.set(norm, palette.length);
          palette.push(norm);
        }
      }
    }
  }

  if (palette.length === 0) {
    palette.push('#CCCCCC');
    hexToIndex.set('#CCCCCC', 0);
  }

  for (const obj of objects) {
    const local = obj.data.filamentColors ?? [];
    const indexMap: number[] = new Array(local.length).fill(0);
    for (let i = 0; i < local.length; i++) {
      const norm = normalizeAssemblyHexColor(local[i]) ?? '#CCCCCC';
      let target = hexToIndex.get(norm);
      if (target === undefined) {
        target = palette.length;
        palette.push(norm);
        hexToIndex.set(norm, target);
      }
      indexMap[i] = target;
    }
    remapObjectColorIndices(obj.data, indexMap);
    obj.data.filamentColors = palette;
  }

  return palette;
}

/**
 * 完整解析并求解装配：XML 校验 -> 物体匹配 -> 刚体矩阵 -> 全局色板统一。
 */
export function resolveAssembly(input: ResolveAssemblyInput): ResolvedAssembly {
  const metadata = parseAssemblyMetadata(input.modelXml, input.settingsXml);
  const allObjects = input.plates.flatMap((p) => p.objects);
  if (allObjects.length === 0) {
    throw new AssemblyError('noPlateObjects', 'No printable objects were parsed from the plate G-code files');
  }

  const assembleByKey = new Map<string, AssemblyAssembleItem>();
  for (const item of metadata.assembleItems) {
    const key = `${item.objectId}#${item.instanceId}`;
    if (!assembleByKey.has(key)) assembleByKey.set(key, item);
  }

  const parts: ResolvedAssemblyPart[] = [];
  for (const plate of input.plates) {
    parts.push(...resolvePlateParts(metadata, plate, assembleByKey));
  }
  if (parts.length === 0) {
    throw new AssemblyError('noPlateObjects', 'No G-code objects could be matched to the 3D model');
  }

  const globalFilamentColors = unifyFilamentColors(input.filamentColors, allObjects);
  return { parts, globalFilamentColors, metadata };
}

/**
 * 供调用方获得当前盘的兜底原点（不依赖匹配结果）：median(build_tx - bboxCenterX)。
 */
export function deriveFallbackPlateOrigin(
  buildItems: Array<{ translation: [number, number, number] }>,
  objects: ParsedPlateObject[]
): [number, number] {
  const dxs: number[] = [];
  const dys: number[] = [];
  const n = Math.min(buildItems.length, objects.length);
  for (let i = 0; i < n; i++) {
    const center = getGcodeBboxCenter(objects[i].data);
    dxs.push(buildItems[i].translation[0] - center[0]);
    dys.push(buildItems[i].translation[1] - center[1]);
  }
  return [median(dxs), median(dys)];
}
