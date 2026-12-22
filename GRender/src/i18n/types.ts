export type LocaleId =
  | 'en'
  | 'zh_CN'
  | 'zh_TW'
  | 'ca'
  | 'cs'
  | 'de'
  | 'es'
  | 'fr'
  | 'hu'
  | 'it'
  | 'ja'
  | 'ko'
  | 'lt'
  | 'nl'
  | 'pl'
  | 'pt_BR'
  | 'ru'
  | 'sv'
  | 'tr'
  | 'uk'
  | 'vi';

export interface TranslationDict {
  pageTitle: string;
  currentModelTitle: string;
  generatingSample: string;
  noModel: string;
  loadingGcode: string;
  hidePanel: string;
  showPanel: string;
  sampleModel: string;
  openGcode: string;
  resetView: string;
  layersSuffix: string;
  simDisclaimer: string;

  tabMaterial: string;
  tabLighting: string;
  tabSurface: string;
  tabView: string;

  secStructure: string;
  showAllStructures: string;
  showAllStructuresHint: string;

  secMaterial: string;
  matGroupPla: string;
  matGroupEngineering: string;
  matGroupComposite: string;
  mat_pla: string;
  mat_matte_pla: string;
  mat_silk_pla: string;
  mat_translucent_pla: string;
  mat_petg: string;
  mat_abs: string;
  mat_asa: string;
  mat_tpu: string;
  mat_pa_nylon: string;
  mat_pc: string;
  mat_cf_filled: string;
  mat_wood_pla: string;
  tdTitle: string;
  tdModeOff: string;
  tdModeNormal: string;
  tdModeTranslucent: string;
  tdModeCustom: string;
  tdBtnOff: string;
  tdBtnNormal: string;
  tdBtnTranslucent: string;
  tdFineTuneSummary: string;
  advancedOpticsSummary: string;
  tdHint: string;
  tdOffSummary: string;

  secDefects: string;
  microJitter: string;
  zSeam: string;
  gtaoOnRender: string;
  flowGloss: string;
  grooveAo: string;
  cavityBounceStrength: string;
  tdCouplingScale: string;
  exposure: string;

  secHdri: string;
  hdri_studio: string;
  hdri_daylight: string;
  hdri_warm: string;
  hdriRotation: string;
  showHdriBg: string;
  liveRealisticPreview: string;
  hdriFallbackWarn: string;
  roomEnvFallbackTag: string;

  secKeyLight: string;
  keyLightAzimuth: string;
  keyLightElevation: string;

  secViewing: string;
  view_free: string;
  screenPpi: string;
  viewingHint: string;

  vcTop: string;
  vcBottom: string;
  vcFront: string;
  vcBack: string;
  vcLeft: string;
  vcRight: string;
  vcIsoTitle: string;

  renderCta: string;
  renderingCta: string;
  renderHint: string;

  hudDimensions: string;
  hudSegments: string;
  hudTriangles: string;
  hudParseBuild: string;
  hudViewFov: string;
  hudFreeView: string;
  hudPresetView: string;

  loadingParsing: string;
  loadingReadingGcode: string;
  loadingReceivingPct: string;
  loadingReceivingMb: string;
  loadingParsingFile: string;
  loadingGeneratingSample: string;
  loadingReadingFile: string;
  loadingRendering: string;
  errParseFailed: string;
  errWorkerFailed: string;
  errLoadFailed: string;
  errRenderFailed: string;

  // 多盘 3D 装配（可选；缺失时自动回落英文）
  loadingAssemblyPreparing?: string;
  loadingAssemblyReceivingPlate?: string;
  loadingAssemblyParsingPlate?: string;
  loadingAssemblyMetadata?: string;
  loadingAssemblyMerging?: string;
  errAssemblyFailed?: string;
  errAssemblyPlateMissing?: string;
  errAssemblyPlateCountMismatch?: string;
  errAssemblyMetadataMissing?: string;
  errAssemblySessionMismatch?: string;
  errAssemblyAnchor?: string;
  errAssemblyNonInvertible?: string;
  errAssemblyUnmatched?: string;
  errAssemblyNoObjects?: string;

  emptyTitle: string;
  emptySubtitle: string;
  dropTitle: string;
  dropSubtitle: string;

  modalTitle: string;
  modalModeView: string;
  modalModeCompare: string;
  zoomFit: string;
  zoomOriginal: string;
  zoomInTitle: string;
  zoomOutTitle: string;
  comparePanHint: string;
  pureResultBtn: string;
  splitCompareBtn: string;
  exportPngBtn: string;
  closeBtn: string;
  altBeforeView: string;
  altAfterView: string;
  badgeBefore: string;
  badgeAfter: string;
  modalViewFree: string;
  modalViewPreset: string;
  modalRenderStats: string;

  webglErrTitle: string;
  webglErrDesc: string;
  webglErrDetail: string;
  webglErrNoContext: string;
  webglErrTipDriver: string;
  webglErrTipWin: string;
  webglErrTipLinux: string;
  webglErrTipMac: string;
  ptPreflightTitle: string;
  ptPreflightMessage: string;
  ptPreflightDetail: string;
  ptPreflightVramDetail: string;
  ptPreflightContinue: string;
  ptPreflightCancel: string;
}
