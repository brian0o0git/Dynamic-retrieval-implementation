const STORAGE_KEY = "memoryUnifiedDashboardStateV1";
const SEMANTIC_MISSING_FALLBACK = "CB-07 語意尚未建立。";
const BAGUA_DISPLAY_NAMES = {
  QIAN: "乾",
  DUI: "兌",
  KAN: "坎",
  KUN: "坤",
  XUN: "巽",
  GEN: "艮",
  ZHEN: "震",
  LI: "離"
};
const MODE_DISPLAY_NAMES = {
  "11": "專家",
  "10": "防守",
  "01": "創造",
  "00": "混亂"
};

// DashboardState is the shared in-browser state contract for all three pages.
const SEED_STATE = {
  codebooks: {
    baguaOrder: [
      { id: "QIAN", index: 1, name: "乾", promptLabel: "銋?", bits: "111", externalState: { water: "on", fire: "on", wood: "on" } },
      { id: "LI", index: 2, name: "離", promptLabel: "??", bits: "101", externalState: { water: "on", fire: "off", wood: "on" } },
      { id: "KAN", index: 3, name: "坎", promptLabel: "??", bits: "010", externalState: { water: "off", fire: "on", wood: "off" } },
      { id: "KUN", index: 4, name: "坤", promptLabel: "??", bits: "000", externalState: { water: "off", fire: "off", wood: "off" } },
      { id: "XUN", index: 5, name: "巽", promptLabel: "撌?", bits: "110", externalState: { water: "on", fire: "on", wood: "off" } },
      { id: "GEN", index: 6, name: "艮", promptLabel: "??", bits: "100", externalState: { water: "on", fire: "off", wood: "off" } },
      { id: "ZHEN", index: 7, name: "震", promptLabel: "??", bits: "001", externalState: { water: "off", fire: "off", wood: "on" } },
      { id: "DUI", index: 8, name: "兌", promptLabel: "??", bits: "011", externalState: { water: "off", fire: "on", wood: "on" } }
    ],
    sixiangModes: {
      QIAN: { lower: { mode: "混亂", bits: "00", plain: "缺土、缺金" }, upper: { mode: "專家", bits: "11", plain: "過土、過金" } },
      DUI: { lower: { mode: "混亂", bits: "00", plain: "缺土、缺金" }, upper: { mode: "防守", bits: "10", plain: "過土、缺金" } },
      KAN: { lower: { mode: "防守", bits: "10", plain: "過土、缺金" }, upper: { mode: "專家", bits: "11", plain: "過土、過金" } },
      KUN: { lower: { mode: "混亂", bits: "00", plain: "缺土、缺金" }, upper: { mode: "專家", bits: "11", plain: "過土、過金" } },
      XUN: { lower: { mode: "混亂", bits: "00", plain: "缺土、缺金" }, upper: { mode: "專家", bits: "11", plain: "過土、過金" } },
      GEN: { lower: { mode: "創造", bits: "01", plain: "缺土、過金" }, upper: { mode: "專家", bits: "11", plain: "過土、過金" } },
      ZHEN: { lower: { mode: "混亂", bits: "00", plain: "缺土、缺金" }, upper: { mode: "專家", bits: "11", plain: "過土、過金" } },
      LI: { lower: { mode: "混亂", bits: "00", plain: "缺土、缺金" }, upper: { mode: "創造", bits: "01", plain: "缺土、過金" } }
    },
    semanticEntries: {
      "LOG-21": {
        code: "LOG-21",
        semanticRef: "SEMHEX-21",
        title: "坎到巽的 canonical Log",
        lower: "KAN",
        upper: "XUN",
        summary: "從求生探索找到成長路徑",
        curatedSummary: "敺?颲刻??西粥???瑟輔??",
        reference: "CB-05 / CB-07"
      },
      "LOG-33": {
        code: "LOG-33",
        semanticRef: "SEMHEX-33",
        title: "巽到乾的 canonical Log",
        lower: "XUN",
        upper: "QIAN",
        summary: "從成長滲透升級為大局洞察",
        curatedSummary: "敺??瑟輔?粥?帘摰?撅?",
        reference: "CB-05 / CB-07"
      },
      "EP-17": {
        code: "EP-17",
        semanticRef: "SEMHEX-17",
        title: "坎到乾的 canonical Episode",
        start: "KAN",
        end: "QIAN",
        summary: "從求生探索升級為大局洞察",
        derivation: "LOG-21 + LOG-33；first lower = KAN，last upper = QIAN。",
        reference: "CB-06 / CB-07"
      }
    }
  },
  proposalState: {
    scenarioId: "update-pattern",
    logRows: [
      { lower: "KAN", upper: "XUN" },
      { lower: "XUN", upper: "QIAN" }
    ],
    retrievalId: "RR-000001",
    impressionId: "IMP-000001",
    patternId: "PAT-000001",
    routingIntent: "update_existing_pattern_support",
    currentLearningCandidate: null,
    proposalHistory: []
  },
  memoryState: {
    memoryBlock: { id: "MB-0714", title: "Memory Block", subtitle: "Pattern / Impression shared state" },
    impressions: [
      {
        id: "IMP-000001",
        label: "Impression A",
        title: "canonical adaptive growth",
        family: "family-a",
        state: "consolidated",
        source_pattern_refs: ["PAT-000001", "PAT-000002"],
        consolidation_metrics: { support_pattern_count: 2, occurrence_count: 4 },
        patterns: [
          {
            id: "PAT-000001",
            label: "Pattern P1",
            state: "approved",
            source_episode_refs: ["EPI-000001"],
            support_metrics: { support_count: 1, occurrence_count: 1, confidence: 0.94 },
            episodes: [
              { id: "EPI-000001", code: "EP-17", label: "canonical episode", logSequence: ["LOG-21", "LOG-33"], start: "KAN", end: "QIAN" }
            ]
          },
          {
            id: "PAT-000002",
            label: "Pattern P2",
            state: "approved",
            source_episode_refs: ["EPI-000008"],
            support_metrics: { support_count: 1, occurrence_count: 1, confidence: 0.76 },
            episodes: [
              { id: "EPI-000008", code: "EP-08", label: "secondary support", logSequence: ["LOG-08"], start: "QIAN", end: "KUN" }
            ]
          }
        ]
      },
      {
        id: "IMP-000002",
        label: "Impression B",
        title: "contrast regulation",
        family: "family-b",
        state: "consolidated",
        source_pattern_refs: ["PAT-000003"],
        consolidation_metrics: { support_pattern_count: 1, occurrence_count: 2 },
        patterns: [
          {
            id: "PAT-000003",
            label: "Pattern P3",
            state: "approved",
            source_episode_refs: ["EPI-000045", "EPI-000011"],
            support_metrics: { support_count: 2, occurrence_count: 2, confidence: 0.72 },
            episodes: [
              { id: "EPI-000045", code: "EP-45", label: "alternate cycle", logSequence: ["LOG-45"], start: "KAN", end: "XUN" },
              { id: "EPI-000011", code: "EP-11", label: "shared signal", logSequence: ["LOG-11"], start: "DUI", end: "KAN" }
            ]
          }
        ]
      },
      {
        id: "IMP-000003",
        label: "Impression C",
        title: "near-neighbor cluster",
        family: "family-c",
        state: "consolidated",
        source_pattern_refs: ["PAT-000004"],
        consolidation_metrics: { support_pattern_count: 1, occurrence_count: 2 },
        patterns: [
          {
            id: "PAT-000004",
            label: "Pattern P4",
            state: "approved",
            source_episode_refs: ["EPI-000018"],
            support_metrics: { support_count: 1, occurrence_count: 1, confidence: 0.68 },
            episodes: [
              { id: "EPI-000018", code: "EP-18", label: "near miss", logSequence: ["LOG-18"], start: "KAN", end: "DUI" }
            ]
          }
        ]
      }
    ],
    retrievalResults: [
      { id: "RR-000001", traceId: "RT-000001", topImpression: "IMP-000001", topPattern: "PAT-000001", queryEpisodeCode: "EP-17", summary: "canonical match" }
    ],
    retrievalTraces: [],
    learningCandidates: [],
    mutationRecords: [],
    auditRecords: []
  },
  retrievalState: {
    currentQuery: null,
    currentResult: null,
    currentTrace: null,
    currentStep: 0,
    status: "idle",
    activeEpisodeCode: "EP-17",
    logSequence: [
      { lower: "KAN", upper: "XUN" },
      { lower: "XUN", upper: "QIAN" }
    ],
    highlights: [],
    pruned: [],
    visualState: {
      activeEpisodes: [],
      matchedPatterns: [],
      matchedImpressions: [],
      prunedImpressions: [],
      prunedPatterns: [],
      prunedEpisodes: [],
      convergedImpression: null,
      updatedPattern: null
    },
    playback: {
      intervalMs: 1000,
      loop: false,
      running: false
    }
  },
  learningState: {
    activeLearningCandidate: null,
    activeMutationRecord: null,
    activeAuditRecord: null,
    currentStep: "waiting",
    autoGate: {
      mode: "assisted_auto",
      motifCounters: {},
      lastDecision: null
    },
    growthHistory: [],
    growthSummary: {}
  },
  uiState: {
    activePage: "proposal",
    selectedPopup: null
  },
  counters: {
    candidate: 1,
    mutation: 1,
    audit: 1,
    pattern: 5,
    impression: 4,
    episode: 2,
    retrieval: 2,
    trace: 2
  }
};

let state = loadDashboardState();
const els = {};
let retrievalPlaybackTimer = null;

const RETRIEVAL_STEPS = [
  { id: "episode-in", title: "New Episode Code In", label: "Episode Code 輸入", note: "把目前 LogSequence 推導出的 EpisodeCode 放入檢索流程。" },
  { id: "leaf", title: "Leaf Activation", label: "葉節點啟動", note: "啟動 EpisodeCode 或 LogSequence 相符的 Episode 葉節點。" },
  { id: "pattern", title: "Pattern Matching", label: "Pattern 比對", note: "沿著已啟動 Episode 找到相符 Pattern。" },
  { id: "pruning", title: "Branch Pruning", label: "分支剪枝", note: "只在畫面上淡化不相符的 Impression 整枝分支。" },
  { id: "convergence", title: "Impression Convergence", label: "Impression 收斂", note: "保留候選分支，凸顯最佳 Impression。" },
  { id: "count", title: "Update Count Sequence", label: "Count Sequence 更新", note: "顯示 support_count 的候選更新，不直接寫回 Memory。" },
  { id: "complete", title: "Retrieval Complete", label: "檢索完成", note: "建立 RetrievalResult 與 RetrievalTrace，並同步回 Page 1。" }
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function cleanDisplayText(value, fallback = "") {
  const text = String(value ?? "").trim();
  if (!text || /^(undefined|null|NaN)$/i.test(text)) return fallback;
  if (["??", "?->?", "???"].includes(text)) return fallback;
  if (/Yi Reference|semanticRef|Semantic Ref|SEMHEX-\d+/i.test(text)) return fallback;
  if (/甇|嚙/.test(text)) return fallback;
  if ((text.match(/\?/g) || []).length >= 3) return fallback;
  return text.replace(/\s+/g, " ");
}

function cleanBaguaName(id) {
  return BAGUA_DISPLAY_NAMES[id] || cleanDisplayText(baguaById(id)?.name, id);
}

function pairDisplayLabel(lowerId, upperId) {
  return `${cleanBaguaName(lowerId)} -> ${cleanBaguaName(upperId)}`;
}

function normalizeBaguaEntry(entry, fallbackIndex = 1) {
  return {
    ...entry,
    index: Number(entry.index || fallbackIndex),
    name: entry.name || entry.label || BAGUA_DISPLAY_NAMES[entry.id] || entry.id,
    label: entry.label || entry.name || BAGUA_DISPLAY_NAMES[entry.id] || entry.id,
    promptLabel: entry.promptLabel || entry.label || entry.name || entry.id,
    externalState: entry.externalState || { water: "off", fire: "off", wood: "off" }
  };
}

function loadBaguaCodebook() {
  const entries = window.CB01_EXTERNAL_BAGUA?.entries;
  return Array.isArray(entries) && entries.length === 8
    ? entries.map((entry, index) => normalizeBaguaEntry(entry, index + 1))
    : [];
}

function loadPositionModeCodebook() {
  return window.CB03_BAGUA_POSITION_MODES?.entries || {};
}

function loadLogCodebook() {
  return window.CB05_LOGCODE64?.entries || {};
}

function loadEpisodeCodebook() {
  return window.CB06_EPISODECODE64?.entries || {};
}

function loadRouteCodebook() {
  return window.CB04_ROUTE_CANDIDATES?.routes || [];
}

function activeBaguaOrder() {
  const exported = loadBaguaCodebook();
  const fallback = state?.codebooks?.baguaOrder || SEED_STATE.codebooks.baguaOrder;
  return exported.length ? exported : fallback.map((entry, index) => normalizeBaguaEntry(entry, index + 1));
}

function buildCodeLookupTables(entries) {
  const codeToPair = {};
  const pairToCode = {};
  Object.values(entries).forEach((entry) => {
    const pairKey = `${entry.lower_bagua}->${entry.upper_bagua}`;
    codeToPair[entry.id] = { lower: entry.lower_bagua, upper: entry.upper_bagua, entry };
    pairToCode[pairKey] = entry;
  });
  return { codeToPair, pairToCode };
}

function logCodeLookup() {
  return buildCodeLookupTables(loadLogCodebook());
}

function episodeCodeLookup() {
  return buildCodeLookupTables(loadEpisodeCodebook());
}

function pairToLogCode(lowerId, upperId) {
  return logCodeLookup().pairToCode[`${lowerId}->${upperId}`] || null;
}

function pairToEpisodeCode(startId, endId) {
  return episodeCodeLookup().pairToCode[`${startId}->${endId}`] || null;
}

function logCodeToPair(code) {
  return logCodeLookup().codeToPair[String(code)] || null;
}

function episodeCodeToPair(code) {
  return episodeCodeLookup().codeToPair[String(code)] || null;
}

function codebookEntryByPair(entries, lowerId, upperId) {
  return buildCodeLookupTables(entries).pairToCode[`${lowerId}->${upperId}`] || null;
}

function codebookEntryByCode(entries, code) {
  return entries[code] || null;
}

function pad(number, width = 2) {
  return String(number).padStart(width, "0");
}

function nextId(prefix, key, width = 6) {
  const current = state.counters[key] || 1;
  state.counters[key] = current + 1;
  return `${prefix}-${pad(current, width)}`;
}

function loadDashboardState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return normalizeDashboardState(clone(SEED_STATE));
    const parsed = JSON.parse(raw);
    return normalizeDashboardState(mergeState(clone(SEED_STATE), parsed));
  } catch (_error) {
    return normalizeDashboardState(clone(SEED_STATE));
  }
}

function mergeState(seed, saved) {
  return {
    ...seed,
    ...saved,
    codebooks: { ...seed.codebooks, ...(saved.codebooks || {}) },
    proposalState: { ...seed.proposalState, ...(saved.proposalState || {}) },
    memoryState: { ...seed.memoryState, ...(saved.memoryState || {}) },
    retrievalState: { ...seed.retrievalState, ...(saved.retrievalState || {}) },
    learningState: { ...seed.learningState, ...(saved.learningState || {}) },
    uiState: { ...seed.uiState, ...(saved.uiState || {}) },
    counters: { ...seed.counters, ...(saved.counters || {}) }
  };
}

function normalizeDashboardState(dashboardState) {
  const exportedBagua = loadBaguaCodebook();
  if (exportedBagua.length === 8) dashboardState.codebooks.baguaOrder = exportedBagua;
  const exportedPositionModes = loadPositionModeCodebook();
  if (Object.keys(exportedPositionModes).length === 8) dashboardState.codebooks.sixiangModes = exportedPositionModes;
  const migrateRows = (rows = []) => rows.map((row) => {
    if (row.lower === "LI" && row.upper === "XUN") return { ...row, lower: "KAN" };
    if (row.start === "LI" && row.end === "QIAN") return { ...row, start: "KAN" };
    return row;
  });
  dashboardState.proposalState.logRows = migrateRows(dashboardState.proposalState.logRows);
  dashboardState.retrievalState.logSequence = migrateRows(dashboardState.retrievalState.logSequence);
  if (typeof dashboardState.retrievalState.currentStep !== "number") dashboardState.retrievalState.currentStep = 0;
  if (!dashboardState.retrievalState.status) dashboardState.retrievalState.status = dashboardState.retrievalState.currentResult ? "completed" : "idle";
  if (!dashboardState.retrievalState.visualState) dashboardState.retrievalState.visualState = emptyRetrievalVisualState();
  dashboardState.retrievalState.playback = {
    intervalMs: 1000,
    loop: false,
    running: false,
    ...(dashboardState.retrievalState.playback || {})
  };
  dashboardState.learningState.autoGate = {
    mode: "assisted_auto",
    motifCounters: {},
    lastDecision: null,
    ...(dashboardState.learningState.autoGate || {})
  };
  dashboardState.memoryState.impressions.forEach((impression) => {
    impression.patterns.forEach((pattern) => {
      pattern.episodes = migrateRows(pattern.episodes);
    });
  });
  return dashboardState;
}

function saveState() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (els.saveStatus) els.saveStatus.textContent = "已保存到本機";
}

function resetDashboardState() {
  window.localStorage.removeItem(STORAGE_KEY);
  state = clone(SEED_STATE);
  renderAll();
  saveState();
}

function baguaById(id) {
  const order = activeBaguaOrder();
  return order.find((item) => item.id === id) || order[0];
}

function baguaLabel(id) {
  const item = baguaById(id);
  return `${cleanBaguaName(item.id)} / ${item.bits}`;
}

function semanticBaguaLabel(id) {
  return cleanBaguaName(id);
}

function codeIndex(lowerId, upperId) {
  const lower = baguaById(lowerId);
  const upper = baguaById(upperId);
  return (Number(lower.index) - 1) * 8 + Number(upper.index);
}

function resolveLogCode(lowerId, upperId) {
  const entry = pairToLogCode(lowerId, upperId);
  const index = entry ? Number(entry.code) : codeIndex(lowerId, upperId);
  return {
    code: entry?.id || `LOG-${pad(index)}`,
    semanticRef: entry?.semantic_id || `SEMHEX-${pad(index)}`,
    lower: baguaById(lowerId),
    upper: baguaById(upperId),
    sixBitCode: entry?.six_bit_code || `${baguaById(lowerId).bits}${baguaById(upperId).bits}`,
    source: entry?.source || "CB-05-missing"
  };
}

function resolveEpisodeCode(startId, endId) {
  const entry = pairToEpisodeCode(startId, endId);
  const index = entry ? Number(entry.code) : codeIndex(startId, endId);
  return {
    code: entry?.id || `EP-${pad(index)}`,
    semanticRef: entry?.semantic_id || `SEMHEX-${pad(index)}`,
    start: baguaById(startId),
    end: baguaById(endId),
    sixBitCode: entry?.six_bit_code || `${baguaById(startId).bits}${baguaById(endId).bits}`,
    source: entry?.source || "CB-06-missing"
  };
}

function resolveSemanticHexagramRef(code) {
  const numeric = String(code).match(/\d+/)?.[0] || "00";
  return `SEMHEX-${pad(Number(numeric))}`;
}

function resolveBaguaExternalState(baguaId) {
  return resolveBaguaExternalField(baguaId);
}

function resolveBaguaExternalField(baguaId) {
  const bagua = baguaById(baguaId);
  const text = {
    water: bagua.externalState.water === "on" ? "過水" : "缺水",
    fire: bagua.externalState.fire === "on" ? "過火" : "缺火",
    wood: bagua.externalState.wood === "on" ? "過木" : "缺木"
  };
  return {
    bagua: bagua.id,
    label: baguaLabel(bagua.id),
    bits: bagua.bits,
    state: bagua.externalState,
    text
  };
}

function resolveSixiangMode(baguaId, position = "lower") {
  return resolvePositionSixiangMode(baguaId, position);
}

function resolvePositionSixiangMode(baguaId, position = "lower") {
  const mode = loadPositionModeCodebook()[baguaId]?.[position] || state.codebooks.sixiangModes[baguaId]?.[position] || { bits: "--" };
  return {
    ...mode,
    mode: MODE_DISPLAY_NAMES[mode.bits] || cleanDisplayText(mode.mode, "未指定"),
    plain: MODE_DISPLAY_NAMES[mode.bits] || cleanDisplayText(mode.plain, "未指定")
  };
}

function resolveBasinRouteEvidence(baguaId, position = "lower") {
  const mode = resolveSixiangMode(baguaId, position);
  return {
    bagua: baguaId,
    position,
    internalMode: mode.mode,
    routeSource: "CB-04 v2.2",
    routeEvidenceUsage: `${position}_basin_internal_route_evidence`,
    evidenceIsBoundaryDecider: false,
    note: "basin_route_evidence is auxiliary evidence and is never treated as external_transition."
  };
}

function resolveSemanticSummaryForLog(lowerBagua, upperBagua) {
  const entry = resolveSemanticByPair(lowerBagua, upperBagua);
  return entry?.display_summary || entry?.summary || SEMANTIC_MISSING_FALLBACK;
}

function resolveSemanticSummaryForEpisode(startBagua, endBagua) {
  const entry = resolveSemanticByPair(startBagua, endBagua);
  return entry?.display_summary || entry?.summary || SEMANTIC_MISSING_FALLBACK;
}

function pairFromCode(code) {
  const found = String(code).startsWith("EP-") ? episodeCodeToPair(code) : logCodeToPair(code);
  if (found) return { lower: found.lower, upper: found.upper };
  const numeric = Number(String(code).match(/\d+/)?.[0] || 1);
  const row = Math.max(1, Math.ceil(numeric / 8));
  const column = ((numeric - 1) % 8) + 1;
  const order = activeBaguaOrder();
  const lower = order.find((item) => item.index === row) || order[0];
  const upper = order.find((item) => item.index === column) || order[0];
  return { lower: lower.id, upper: upper.id };
}

function loadSemanticHexagramCodebook() {
  return window.CB07_SEMANTIC_HEXAGRAM64?.entries || {};
}

function resolveSemanticByCodeRef(codeRef) {
  const codebook = loadSemanticHexagramCodebook();
  const numeric = String(codeRef || "").match(/\d+/)?.[0];
  if (!numeric) return null;
  const semanticId = `SEMHEX-${pad(Number(numeric))}`;
  const logCode = `LOG-${pad(Number(numeric))}`;
  const episodeCode = `EP-${pad(Number(numeric))}`;
  return codebook[semanticId]
    || Object.values(codebook).find((entry) => entry.log_code === logCode || entry.episode_code === episodeCode)
    || null;
}

function resolveSemanticByPair(lowerBagua, upperBagua) {
  const index = codeIndex(lowerBagua, upperBagua);
  const semanticId = `SEMHEX-${pad(index)}`;
  const logCode = `LOG-${pad(index)}`;
  const episodeCode = `EP-${pad(index)}`;
  const pairKey = `${lowerBagua}->${upperBagua}`;
  const codebook = loadSemanticHexagramCodebook();
  return codebook[semanticId]
    || Object.values(codebook).find((entry) =>
      entry.log_code === logCode
      || entry.episode_code === episodeCode
      || `${entry.lower_bagua}->${entry.upper_bagua}` === pairKey
    )
    || null;
}

function resolveSemanticByBaguaPair(lowerBagua, upperBagua, namespace = "LOG") {
  const code = namespace === "EP"
    ? resolveEpisodeCode(lowerBagua, upperBagua).code
    : resolveLogCode(lowerBagua, upperBagua).code;
  return resolveSemanticByCodeRef(code) || resolveSemanticByPair(lowerBagua, upperBagua);
}

function resolveLogSemantic(lowerBagua, upperBagua) {
  return resolveSemanticByBaguaPair(lowerBagua, upperBagua, "LOG") || { display_summary: SEMANTIC_MISSING_FALLBACK };
}

function resolveEpisodeSemantic(startBagua, endBagua) {
  return resolveSemanticByBaguaPair(startBagua, endBagua, "EP") || { display_summary: SEMANTIC_MISSING_FALLBACK };
}

function findCB04Routes({ bagua, internalMode }) {
  const bits = internalMode?.bits || internalMode;
  return loadRouteCodebook().filter((route) => route.bagua === bagua && route.internal_mode_bits === bits);
}

function resolveFiveElementCycleRoute(bagua, position, mode) {
  const candidates = findCB04Routes({ bagua, internalMode: mode });
  const stable = candidates.find((candidate) =>
    candidate.stability === "stable"
    || candidate.status === "stable"
    || candidate.route_status === "stable"
    || candidate.is_stable === true
  );
  if (stable) {
    return {
      title: `${semanticBaguaLabel(bagua)} + ${mode.mode}`,
      position,
      route: stable.route_path,
      stability: "穩定",
      source: "CB-04",
      routeId: stable.route_id
    };
  }
  const unstable = candidates.find((candidate) =>
    candidate.stability === "unstable"
    || candidate.status === "unstable"
    || candidate.route_status === "unstable"
    || candidate.is_stable === false
  );
  if (unstable) {
    return {
      title: `${semanticBaguaLabel(bagua)} + ${mode.mode}`,
      position,
      route: unstable.route_path,
      stability: "不穩定候選",
      source: "CB-04",
      routeId: unstable.route_id
    };
  }
  return {
    title: `${semanticBaguaLabel(bagua)} + ${mode.mode}`,
    position,
    route: null,
    stability: "缺漏",
    source: "CB-04",
    routeId: null
  };
}

function resolveCyclePath(baguaId, positionMode, position = "lower") {
  return resolveFiveElementCycleRoute(baguaId, position, positionMode);
}

function cyclePathMarkup(route) {
  if (!route.route?.length) {
    return `${esc(cleanDisplayText(route.title))}<br><span class="subtle-text">五行循環路徑缺漏，請參照 CB-04。</span>`;
  }
  const label = route.position === "upper" ? "上卦路徑" : "下卦路徑";
  const path = route.route.map((item) => cleanDisplayText(item, "未命名狀態")).join(" -> ");
  return `${esc(label)}：${esc(cleanDisplayText(route.title))}<br>${esc(route.stability)} / ${esc(route.source)} / ${esc(route.routeId || "route")}<br>${esc(path)}`;
}

function buildLogSemanticCard(log) {
  const lower = log.lower || pairFromCode(log.code).lower;
  const upper = log.upper || pairFromCode(log.code).upper;
  const resolved = resolveLogCode(lower, upper);
  const entry = resolveSemanticByPair(lower, upper) || {};
  const lowerField = resolveBaguaExternalField(lower);
  const upperField = resolveBaguaExternalField(upper);
  return {
    type: "log",
    code: resolved.code,
    semanticRef: resolved.semanticRef,
    semanticId: entry.id || resolved.semanticRef,
    title: entry.title || pairDisplayLabel(lower, upper),
    lower,
    upper,
    summary: entry.display_summary || entry.summary || resolveSemanticSummaryForLog(lower, upper),
    cleanSummary: entry.display_summary || resolveSemanticSummaryForLog(lower, upper),
    source: entry.source || "CB-07",
    lowerField,
    upperField,
    lowerMode: resolvePositionSixiangMode(lower, "lower"),
    upperMode: resolvePositionSixiangMode(upper, "upper"),
    lowerCyclePath: resolveCyclePath(lower, resolvePositionSixiangMode(lower, "lower"), "lower"),
    upperCyclePath: resolveCyclePath(upper, resolvePositionSixiangMode(upper, "upper"), "upper"),
    codebook: "LogCode = CB-05；Semantic = CB-07；External Bagua = CB-01；Sixiang Mode = CB-03"
  };
}

function buildEpisodeSemanticCard(episode) {
  const rows = episode.rows || state.retrievalState.logSequence;
  const derived = deriveEpisode(rows);
  const start = episode.start || derived.start?.id || pairFromCode(episode.code).lower;
  const end = episode.end || derived.end?.id || pairFromCode(episode.code).upper;
  const resolved = resolveEpisodeCode(start, end);
  const entry = resolveSemanticByPair(start, end) || {};
  const logSequence = rows.map((row) => ({ ...resolveLogCode(row.lower, row.upper), lowerId: row.lower, upperId: row.upper }));
  return {
    type: "episode",
    code: resolved.code,
    semanticRef: resolved.semanticRef,
    semanticId: entry.id || resolved.semanticRef,
    title: entry.title || pairDisplayLabel(start, end),
    start,
    end,
    summary: entry.display_summary || entry.summary || resolveSemanticSummaryForEpisode(start, end),
    derivation: entry.derivation || "EpisodeCode derives from first_log.lower_bagua + last_log.upper_bagua.",
    source: entry.source || "CB-07",
    logSequence,
    startField: resolveBaguaExternalField(start),
    endField: resolveBaguaExternalField(end),
    startMode: resolvePositionSixiangMode(start, "lower"),
    endMode: resolvePositionSixiangMode(end, "upper"),
    codebook: "EpisodeCode = CB-06；Semantic = CB-07；External Bagua = CB-01；Sixiang Mode = CB-03"
  };
}

function getLogSemanticCard(logCode) {
  const pair = pairFromCode(logCode);
  return buildLogSemanticCard({ code: logCode, lower: pair.lower, upper: pair.upper });
}

function getEpisodeSemanticCard(episodeCode) {
  const pair = pairFromCode(episodeCode);
  return buildEpisodeSemanticCard({ code: episodeCode, start: pair.lower, end: pair.upper, rows: state.retrievalState.logSequence });
}

function oldGetLogSemanticCard(logCode) {
  const entry = state.codebooks.semanticEntries[logCode];
  if (entry) return entry;
  return {
    code: logCode,
    semanticRef: resolveSemanticHexagramRef(logCode),
    title: `${logCode} 語意`,
    summary: "語意文字尚未內建，請參照 CB-07 / SemanticHexagram。",
    externalTransition: "依 lower / upper Bagua 由 CB-01 與 CB-05 解析。",
    basinRouteEvidence: "basin_route_evidence 僅為輔助證據。"
  };
}

function oldGetEpisodeSemanticCard(episodeCode) {
  const entry = state.codebooks.semanticEntries[episodeCode];
  if (entry) return entry;
  return {
    code: episodeCode,
    semanticRef: resolveSemanticHexagramRef(episodeCode),
    title: `${episodeCode} 語意`,
    summary: "EpisodeCode 是 LogSequence 的摘要，不取代完整 LogSequence。",
    derivation: "由第一段 lower Bagua 與最後一段 upper Bagua 推導。"
  };
}

function validateContinuity(rows) {
  const breaks = [];
  for (let index = 0; index < rows.length - 1; index += 1) {
    if (rows[index].upper !== rows[index + 1].lower) {
      breaks.push({ index, left: rows[index].upper, right: rows[index + 1].lower });
    }
  }
  return { valid: rows.length > 0 && breaks.length === 0, breaks };
}

function deriveEpisode(rows) {
  const continuity = validateContinuity(rows);
  if (!continuity.valid) {
    return { valid: false, code: "未成立", reason: "LogSequence 不連續，不能推導 EpisodeCode。" };
  }
  const first = rows[0];
  const last = rows[rows.length - 1];
  return {
    valid: true,
    ...resolveEpisodeCode(first.lower, last.upper),
    logSequence: rows.map((row) => resolveLogCode(row.lower, row.upper).code)
  };
}

function flattenPatterns() {
  return state.memoryState.impressions.flatMap((impression) =>
    impression.patterns.map((pattern) => ({ impression, pattern }))
  );
}

function flattenEpisodes() {
  return flattenPatterns().flatMap(({ impression, pattern }) =>
    pattern.episodes.map((episode) => ({ impression, pattern, episode }))
  );
}

function emptyRetrievalVisualState() {
  return {
    activeEpisodes: [],
    matchedPatterns: [],
    matchedImpressions: [],
    prunedImpressions: [],
    prunedPatterns: [],
    prunedEpisodes: [],
    convergedImpression: null,
    updatedPattern: null
  };
}

function resetRetrievalVisualState() {
  state.retrievalState.visualState = emptyRetrievalVisualState();
  state.retrievalState.highlights = [];
  state.retrievalState.pruned = [];
}

function computeActiveEpisodeNodes(queryEpisode) {
  if (!queryEpisode.valid) return [];
  return flattenEpisodes()
    .filter(({ episode }) => episode.code === queryEpisode.code || sameLogSequence(episode.logSequence, queryEpisode.logSequence))
    .map(({ episode }) => episode.id);
}

function computeMatchedPatterns(activeEpisodes) {
  const activeSet = new Set(activeEpisodes);
  return flattenPatterns()
    .filter(({ pattern }) => pattern.episodes.some((episode) => activeSet.has(episode.id)))
    .map(({ pattern }) => pattern.id);
}

function computeMatchedImpressions(matchedPatterns) {
  const patternSet = new Set(matchedPatterns);
  return state.memoryState.impressions
    .filter((impression) => impression.patterns.some((pattern) => patternSet.has(pattern.id)))
    .map((impression) => impression.id);
}

function computePrunedBranches(matchedImpressions) {
  const matchedSet = new Set(matchedImpressions);
  const prunedImpressions = state.memoryState.impressions.filter((impression) => !matchedSet.has(impression.id));
  return {
    prunedImpressions: prunedImpressions.map((impression) => impression.id),
    prunedPatterns: prunedImpressions.flatMap((impression) => impression.patterns.map((pattern) => pattern.id)),
    prunedEpisodes: prunedImpressions.flatMap((impression) =>
      impression.patterns.flatMap((pattern) => pattern.episodes.map((episode) => episode.id))
    )
  };
}

function applyLeafActivation(queryEpisode) {
  const activeEpisodes = computeActiveEpisodeNodes(queryEpisode);
  state.retrievalState.visualState.activeEpisodes = activeEpisodes;
  state.retrievalState.highlights = activeEpisodes;
}

function applyPatternMatching() {
  const matchedPatterns = computeMatchedPatterns(state.retrievalState.visualState.activeEpisodes);
  state.retrievalState.visualState.matchedPatterns = matchedPatterns;
  state.retrievalState.visualState.matchedImpressions = computeMatchedImpressions(matchedPatterns);
  state.retrievalState.highlights = [
    ...state.retrievalState.visualState.activeEpisodes,
    ...matchedPatterns
  ];
}

function applyBranchPruning() {
  const pruned = computePrunedBranches(state.retrievalState.visualState.matchedImpressions);
  state.retrievalState.visualState = { ...state.retrievalState.visualState, ...pruned };
  state.retrievalState.pruned = pruned.prunedImpressions;
}

function applyImpressionConvergence(best) {
  state.retrievalState.visualState.convergedImpression = best?.impression.id || null;
  state.retrievalState.highlights = best
    ? [best.episode.id, best.pattern.id, best.impression.id]
    : state.retrievalState.highlights;
}

function applyCountSequenceUpdate(best) {
  state.retrievalState.visualState.updatedPattern = best?.pattern.id || null;
}

function findImpression(id) {
  return state.memoryState.impressions.find((impression) => impression.id === id);
}

function findPattern(id) {
  return flattenPatterns().find(({ pattern }) => pattern.id === id);
}

function canonicalRows() {
  return [
    { lower: "KAN", upper: "XUN" },
    { lower: "XUN", upper: "QIAN" }
  ];
}

function scenarioList() {
  return [
    { id: "update-pattern", label: "更新既有 Pattern", note: "Page 1 會產生 support_count 更新提案。" },
    { id: "new-pattern", label: "新增 Pattern", note: "在選定 Impression 下建立新的 Pattern 分支。" },
    { id: "new-impression", label: "新增 Impression", note: "建立新的 Impression，並放入首個 Pattern。" },
    { id: "correction", label: "修正資料", note: "產生修正候選，但仍需 Learning Gate 審核。" }
  ];
}

function selectOptions(items, selected, labeler = (item) => item.label || item.id) {
  return items.map((item) => `<option value="${esc(item.id)}"${item.id === selected ? " selected" : ""}>${esc(labeler(item))}</option>`).join("");
}

function renderLogBuilder(container, rows, prefix) {
  const baguaOrder = activeBaguaOrder();
  container.innerHTML = rows.map((row, index) => {
    const resolved = resolveLogCode(row.lower, row.upper);
    const summary = cleanDisplayText(resolveSemanticSummaryForLog(row.lower, row.upper));
    const compactSummary = summary && summary !== SEMANTIC_MISSING_FALLBACK
      ? `<span class="subtle-text">${esc(summary)}</span>`
      : "";
    return `
      <div class="log-row" data-log-index="${index}">
        <select data-log-field="${prefix}:lower:${index}">
          ${baguaOrder.map((item) => `<option value="${esc(item.id)}"${item.id === row.lower ? " selected" : ""}>${esc(cleanBaguaName(item.id))} / ${esc(item.bits)}</option>`).join("")}
        </select>
        <select data-log-field="${prefix}:upper:${index}">
          ${baguaOrder.map((item) => `<option value="${esc(item.id)}"${item.id === row.upper ? " selected" : ""}>${esc(cleanBaguaName(item.id))} / ${esc(item.bits)}</option>`).join("")}
        </select>
        <button class="log-code-chip" type="button" data-popup-kind="log" data-code="${esc(resolved.code)}" data-lower="${esc(row.lower)}" data-upper="${esc(row.upper)}">${esc(resolved.code)}</button>
        <span class="log-pair-label">${esc(pairDisplayLabel(row.lower, row.upper))}</span>
        ${compactSummary}
        <button type="button" title="移除" data-remove-log="${prefix}:${index}">×</button>
      </div>
    `;
  }).join("");
}

function renderContinuity(target, rows) {
  const continuity = validateContinuity(rows);
  const episode = deriveEpisode(rows);
  target.className = `status-box ${continuity.valid ? "pass" : "fail"}`;
  target.textContent = continuity.valid
    ? `LogSequence 連續，EpisodeCode = ${episode.code}；完整 LogSequence 保留為 ${episode.logSequence.join(" + ")}。`
    : "LogSequence 不連續；EpisodeCode 不會取代 LogSequence，也不會強行成立。";
}

function renderEpisodeDetails(badge, detail, rows) {
  const episode = deriveEpisode(rows);
  badge.textContent = episode.valid ? episode.code : "未成立";
  badge.dataset.code = episode.valid ? episode.code : "";
  const details = episode.valid
    ? {
        start: baguaLabel(episode.start.id),
        end: baguaLabel(episode.end.id),
        semantic_summary: resolveSemanticSummaryForEpisode(episode.start.id, episode.end.id),
        log_sequence: episode.logSequence.join(" + "),
        rule: "first_log.lower_bagua + last_log.upper_bagua"
      }
    : { reason: episode.reason };
  detail.innerHTML = Object.entries(details).map(([key, value]) => `<dt>${esc(key)}</dt><dd>${esc(value)}</dd>`).join("");
}

function renderProposalPage() {
  const proposal = state.proposalState;
  els.scenarioSelect.innerHTML = selectOptions(scenarioList(), proposal.scenarioId);
  const selectedScenario = scenarioList().find((item) => item.id === proposal.scenarioId) || scenarioList()[0];
  els.scenarioNote.textContent = selectedScenario.note;

  renderLogBuilder(els.proposalLogRows, proposal.logRows, "proposal");
  renderContinuity(els.proposalContinuity, proposal.logRows);
  renderEpisodeDetails(els.proposalEpisodeBadge, els.proposalEpisodeDetails, proposal.logRows);

  const retrievalOptions = state.memoryState.retrievalResults.map((item) => ({
    id: item.id,
    label: `${item.id} / ${item.queryEpisodeCode || "no query"} / ${item.summary || "result"}`
  }));
  els.proposalRetrievalSelect.innerHTML = selectOptions(retrievalOptions, proposal.retrievalId);

  const impressionOptions = state.memoryState.impressions.map((item) => ({ id: item.id, label: `${item.id} / ${item.label}` }));
  impressionOptions.push({ id: "NEW_IMPRESSION", label: "新增 Impression" });
  els.proposalImpressionSelect.innerHTML = selectOptions(impressionOptions, proposal.impressionId);

  const patternOptions = flattenPatterns()
    .filter(({ impression }) => impression.id === proposal.impressionId || proposal.impressionId === "NEW_IMPRESSION")
    .map(({ pattern }) => ({ id: pattern.id, label: `${pattern.id} / ${pattern.label}` }));
  patternOptions.push({ id: "NEW_PATTERN", label: "新增 Pattern" }, { id: "NONE", label: "不指定 Pattern" });
  els.proposalPatternSelect.innerHTML = selectOptions(patternOptions, proposal.patternId);
  els.proposalRoutingSelect.value = proposal.routingIntent;

  renderDecisionTable();
  renderCandidatePreview();
  renderProposalValidation();
  renderAutoJudgePanel();
  renderProposalHistory();
}

function currentProposalDecision() {
  const proposal = state.proposalState;
  const episode = deriveEpisode(proposal.logRows);
  const retrieval = state.memoryState.retrievalResults.find((item) => item.id === proposal.retrievalId);
  return {
    scenario: proposal.scenarioId,
    action: proposal.routingIntent,
    targetType: proposal.routingIntent.includes("impression") ? "impression" : "pattern",
    targetRef: proposal.routingIntent === "create_new_impression_with_first_pattern"
      ? "MEMORY-TREE"
      : proposal.routingIntent === "create_pattern_under_existing_impression"
        ? proposal.impressionId
        : proposal.patternId,
    retrieval,
    episode,
    blocked: !episode.valid,
    reason: episode.valid ? "可送 Learning Gate" : "LogSequence 尚未連續"
  };
}

function renderDecisionTable() {
  const decision = currentProposalDecision();
  const rows = {
    decision: decision.action,
    target_type: decision.targetType,
    target_ref: decision.targetRef,
    source_retrieval: decision.retrieval?.id || "none",
    episode: decision.episode.valid ? decision.episode.code : "invalid",
    result: decision.reason
  };
  els.decisionTable.innerHTML = Object.entries(rows).map(([key, value]) => `
    <div class="decision-row"><span>${esc(key)}</span><strong>${esc(value)}</strong></div>
  `).join("");
}

function buildLearningCandidate() {
  const decision = currentProposalDecision();
  const proposal = state.proposalState;
  const logs = proposal.logRows.map((row) => resolveLogCode(row.lower, row.upper));
  const candidateId = nextId("LC", "candidate");
  const newEpisodeId = nextId("EPI-NEW", "episode");
  return {
    schema_id: "SCHEMA-07",
    schema_version: "v1.0",
    learning_candidate_id: candidateId,
    candidate_state: decision.blocked ? "needs_more_evidence" : "submitted",
    candidate_kind: decision.action,
    proposed_by: {
      source_type: "proposal_dashboard",
      source_ref: proposal.retrievalId,
      agent_id: "WEB-DASHBOARD"
    },
    evidence: {
      retrieval_result_ref: proposal.retrievalId,
      episode_code_refs: decision.episode.valid ? [decision.episode.code] : [],
      log_code_refs: logs.map((log) => log.code),
      semantic_hexagram_refs: logs.map((log) => log.semanticRef).concat(decision.episode.valid ? [decision.episode.semanticRef] : []),
      source_refs_preserved: true,
      evidence_boundary_preserved: true,
      basin_route_evidence_not_external_transition: true
    },
    proposed_change: {
      target_object_type: decision.targetType,
      target_object_ref: decision.targetRef,
      mutation_intent: decision.action.startsWith("create") ? "create" : decision.action.startsWith("correction") ? "revalidate" : "update",
      mutation_target_field: decision.action === "update_existing_pattern_support" ? "support_metrics" : decision.action,
      proposed_episode_ref: newEpisodeId,
      proposed_episode: {
        id: newEpisodeId,
        code: decision.episode.valid ? decision.episode.code : null,
        logSequence: logs.map((log) => log.code),
        start: decision.episode.start?.id || null,
        end: decision.episode.end?.id || null
      },
      change_summary: decision.reason
    },
    validation: {
      source_evidence_exists: Boolean(proposal.retrievalId),
      target_object_exists_or_create_allowed: true,
      constitution_compatible: !decision.blocked,
      schema_compatible: true,
      codebook_refs_valid: logs.every((log) => log.code.startsWith("LOG-")),
      transition_evidence_boundary_preserved: true,
      no_direct_runtime_write: true,
      validation_state: decision.blocked ? "invalid" : "valid"
    },
    learning_gate: {
      gate_state: "submitted",
      reviewed_by: null,
      reviewed_at: null,
      decision: null,
      decision_reason: null
    },
    created_at: new Date().toISOString()
  };
}

function motifKeyForEpisode(episode) {
  return episode.valid ? `${episode.code} | ${episode.logSequence.join(",")}` : "invalid";
}

function scoreProposalFromLogSequence(rows) {
  const episode = deriveEpisode(rows);
  const matches = episode.valid ? findRetrievalMatches(episode) : [];
  const best = matches[0];
  const patternScore = Number(best?.pattern.support_metrics?.confidence || 0);
  const impressionScore = best ? Math.max(0.7, patternScore - 0.1) : 0;
  const noveltyScore = best ? Math.max(0, 1 - patternScore) : 1;
  return { episode, matches, best, patternScore, impressionScore, noveltyScore };
}

function decideAutoProposal(score) {
  const mode = state.learningState.autoGate.mode || "assisted_auto";
  if (!score.episode.valid) {
    return { proposalType: "reject_invalid_log_sequence", autoBehavior: "auto_reject", risk: "high", approved: false, reason: "LogSequence is not continuous." };
  }
  if (state.proposalState.routingIntent === "correction_pattern_or_impression") {
    return { proposalType: "needs_human_review", autoBehavior: "manual_review", risk: "high", approved: false, reason: "Corrections are high-risk in Assisted Auto." };
  }
  if (score.patternScore >= 0.85 && score.best) {
    return {
      proposalType: "update_existing_pattern_support",
      autoBehavior: mode === "manual" ? "manual_review" : "auto_approve",
      risk: "low",
      approved: mode !== "manual",
      reason: "Low-risk support_count +1 passed deterministic validation."
    };
  }
  if (score.impressionScore >= 0.7 && score.patternScore < 0.85 && score.best) {
    const approved = mode !== "manual" && score.impressionScore >= 0.8;
    return {
      proposalType: "create_pattern_under_existing_impression",
      autoBehavior: approved ? "auto_approve" : "manual_review",
      risk: approved ? "low" : "medium",
      approved,
      reason: approved ? "Existing Impression match is strong enough for assisted auto." : "Needs human review because confidence is below 0.80."
    };
  }
  if (score.impressionScore < 0.6) {
    const motifKey = motifKeyForEpisode(score.episode);
    const current = state.learningState.autoGate.motifCounters[motifKey] || 0;
    const next = current + 1;
    state.learningState.autoGate.motifCounters[motifKey] = next;
    const approved = mode !== "manual" && next >= 2;
    return {
      proposalType: approved ? "create_new_impression_with_first_pattern" : "create_new_impression_candidate",
      autoBehavior: approved ? "auto_approve" : "candidate_only",
      risk: "medium",
      approved,
      motifKey,
      occurrence: next,
      reason: approved ? "Same new motif appeared at least twice." : "First occurrence creates candidate only."
    };
  }
  return { proposalType: "needs_human_review", autoBehavior: "manual_review", risk: "medium", approved: false, reason: "Scores fall into the review band." };
}

function applyAutoDecisionToProposal(score, decision) {
  if (decision.proposalType === "reject_invalid_log_sequence" || decision.proposalType === "needs_human_review") return;
  state.proposalState.routingIntent = decision.proposalType === "create_new_impression_candidate"
    ? "create_new_impression_with_first_pattern"
    : decision.proposalType;
  if (decision.proposalType === "update_existing_pattern_support" && score.best) {
    state.proposalState.patternId = score.best.pattern.id;
    state.proposalState.impressionId = score.best.impression.id;
  }
  if (decision.proposalType === "create_pattern_under_existing_impression" && score.best) {
    state.proposalState.patternId = "NEW_PATTERN";
    state.proposalState.impressionId = score.best.impression.id;
  }
  if (decision.proposalType.includes("new_impression")) {
    state.proposalState.patternId = "NEW_PATTERN";
    state.proposalState.impressionId = "NEW_IMPRESSION";
  }
}

function markCandidateAutoGate(candidate, decision, score) {
  candidate.auto_gate = {
    mode: state.learningState.autoGate.mode || "assisted_auto",
    proposal_type: decision.proposalType,
    pattern_score: Number(score.patternScore.toFixed(2)),
    impression_score: Number(score.impressionScore.toFixed(2)),
    novelty_score: Number(score.noveltyScore.toFixed(2)),
    risk_level: decision.risk,
    behavior: decision.autoBehavior,
    motif_key: decision.motifKey || motifKeyForEpisode(score.episode),
    motif_occurrence: decision.occurrence || null
  };
  if (decision.approved) {
    candidate.candidate_state = "approved";
    candidate.learning_gate = {
      gate_state: "approved",
      reviewed_by: "AUTO-GATE-v1",
      reviewed_at: new Date().toISOString(),
      decision: "approve",
      decision_reason: "deterministic validation passed",
      approver_type: "auto_gate",
      approver_id: "AUTO-GATE-v1",
      approval_reason: "deterministic validation passed"
    };
  } else if (decision.autoBehavior === "auto_reject") {
    candidate.candidate_state = "rejected";
    candidate.validation.validation_state = "invalid";
    candidate.learning_gate = {
      gate_state: "rejected",
      reviewed_by: "AUTO-GATE-v1",
      reviewed_at: new Date().toISOString(),
      decision: "reject",
      decision_reason: decision.reason,
      approver_type: "auto_gate",
      approver_id: "AUTO-GATE-v1"
    };
  }
}

function runAutoJudge() {
  const score = scoreProposalFromLogSequence(state.proposalState.logRows);
  const decision = decideAutoProposal(score);
  applyAutoDecisionToProposal(score, decision);
  const candidate = buildLearningCandidate();
  if (decision.proposalType === "create_new_impression_candidate") {
    candidate.candidate_kind = "create_new_impression_candidate";
    candidate.candidate_state = "candidate_pending_evidence";
    candidate.proposed_change.mutation_intent = "candidate_only";
  }
  markCandidateAutoGate(candidate, decision, score);
  state.proposalState.currentLearningCandidate = candidate;
  state.learningState.autoGate.lastDecision = {
    ...candidate.auto_gate,
    decision: decision.autoBehavior,
    reason: decision.reason,
    learning_candidate_id: candidate.learning_candidate_id
  };
  onProposalGenerated(candidate);
  if (decision.approved) {
    createMutationFromCandidate();
    appendAuditFromMutation();
    applyMemoryMutation();
  }
}

function generateProposalPreview() {
  const candidate = buildLearningCandidate();
  state.proposalState.currentLearningCandidate = candidate;
  state.proposalState.proposalHistory.unshift({
    id: candidate.learning_candidate_id,
    at: candidate.created_at,
    status: candidate.validation.validation_state,
    action: candidate.candidate_kind
  });
  saveState();
  renderAll();
}

function sendProposalToLearningGate() {
  const candidate = state.proposalState.currentLearningCandidate || buildLearningCandidate();
  state.proposalState.currentLearningCandidate = candidate;
  onProposalGenerated(candidate);
}

function onProposalGenerated(learningCandidate) {
  const existing = state.memoryState.learningCandidates.some((item) => item.learning_candidate_id === learningCandidate.learning_candidate_id);
  if (!existing) state.memoryState.learningCandidates.push(clone(learningCandidate));
  state.learningState.activeLearningCandidate = clone(learningCandidate);
  state.learningState.currentStep = "received_candidate";
  state.learningState.activeMutationRecord = null;
  state.learningState.activeAuditRecord = null;
  state.learningState.growthHistory.unshift({
    at: new Date().toISOString(),
    message: `收到 ${learningCandidate.learning_candidate_id}`,
    type: "received"
  });
  state.uiState.activePage = "learning";
  saveState();
  renderAll();
}

function renderCandidatePreview() {
  const candidate = state.proposalState.currentLearningCandidate;
  els.candidatePreview.textContent = candidate ? JSON.stringify(candidate, null, 2) : "尚未產生提案";
}

function renderProposalValidation() {
  const episode = deriveEpisode(state.proposalState.logRows);
  const logCodes = state.proposalState.logRows.map((row) => resolveLogCode(row.lower, row.upper).code);
  const checks = [
    ["CB-05 loaded", Object.keys(loadLogCodebook()).length === 64],
    ["CB-06 loaded", Object.keys(loadEpisodeCodebook()).length === 64],
    ["CB-04 loaded", loadRouteCodebook().length > 0],
    ["CB-07 loaded", Object.keys(loadSemanticHexagramCodebook()).length === 64],
    ["LogSequence 連續", episode.valid],
    ["EpisodeCode 不取代 LogSequence", episode.valid && episode.logSequence.length === state.proposalState.logRows.length],
    ["LOG-08 follows CB-05", resolveLogCode("QIAN", "DUI").code === "LOG-08"],
    ["EP-08 follows CB-06", resolveEpisodeCode("QIAN", "DUI").code === "EP-08"],
    ["LOG-21 正確", resolveLogCode("KAN", "XUN").code === "LOG-21"],
    ["LOG-33 正確", resolveLogCode("XUN", "QIAN").code === "LOG-33"],
    ["EP-17 正確", resolveEpisodeCode("KAN", "QIAN").code === "EP-17"],
    ["XUN -> QIAN 不是 LOG-37", resolveLogCode("XUN", "QIAN").code !== "LOG-37"],
    ["basin_route_evidence 不是 external_transition", resolveBasinRouteEvidence("KAN").evidenceIsBoundaryDecider === false],
    ["目前 LogCode 可解析", logCodes.every((code) => code.startsWith("LOG-"))]
  ];
  els.proposalValidationList.innerHTML = checks.map(([label, pass]) => checkMarkup(label, pass)).join("");
}

function renderAutoJudgePanel() {
  if (!els.autoJudgePanel) return;
  if (els.autoGateModeSelect) els.autoGateModeSelect.value = state.learningState.autoGate.mode || "assisted_auto";
  const score = scoreProposalFromLogSequence(state.proposalState.logRows);
  const last = state.learningState.autoGate.lastDecision;
  const semanticReady = score.episode.valid && state.proposalState.logRows.every((row) => Boolean(resolveSemanticByBaguaPair(row.lower, row.upper)));
  const externalReady = state.proposalState.logRows.every((row) => Boolean(resolveBaguaExternalField(row.lower).bits && resolveBaguaExternalField(row.upper).bits));
  const sixiangReady = state.proposalState.logRows.every((row) =>
    resolvePositionSixiangMode(row.lower, "lower").bits !== "--"
    && resolvePositionSixiangMode(row.upper, "upper").bits !== "--"
  );
  const rows = {
    LogSequence: score.episode.valid ? score.episode.logSequence.join(" + ") : "invalid",
    EpisodeCode: score.episode.valid ? score.episode.code : "invalid",
    "Continuity": score.episode.valid ? "valid" : "invalid",
    "Semantic lookup": semanticReady ? "loaded" : "missing",
    "External field lookup": externalReady ? "loaded" : "missing",
    "Sixiang mode lookup": sixiangReady ? "loaded" : "missing",
    "RetrievalResult": score.best ? `${score.best.impression.id} / ${score.best.pattern.id}` : "no match",
    "Pattern score": score.patternScore.toFixed(2),
    "Impression score": score.impressionScore.toFixed(2),
    "Novelty score": score.noveltyScore.toFixed(2),
    "Proposal type": last?.proposal_type || "not run",
    "Risk level": last?.risk_level || "not run",
    "Auto Gate": last?.decision || "not run",
    Target: last?.motif_key || state.proposalState.patternId || "none",
    LearningCandidate: last?.learning_candidate_id || "not created",
    MutationRecord: state.learningState.activeMutationRecord?.mutation_record_id || "not created",
    AuditRecord: state.learningState.activeAuditRecord?.audit_record_id || "not created"
  };
  els.autoJudgePanel.innerHTML = Object.entries(rows)
    .map(([key, value]) => `<dt>${esc(key)}</dt><dd>${esc(value)}</dd>`)
    .join("");
}

function renderProposalHistory() {
  els.proposalHistory.innerHTML = state.proposalState.proposalHistory.slice(0, 20).map((item) => `
    <li><strong>${esc(item.id)}</strong><span>${esc(item.status)} / ${esc(item.action)} / ${esc(item.at)}</span></li>
  `).join("") || "<li><strong>尚無紀錄</strong><span>產生提案後會顯示在這裡</span></li>";
}

function activeCandidate() {
  return state.learningState.activeLearningCandidate;
}

function approveActiveCandidate() {
  const candidate = activeCandidate();
  if (!candidate || candidate.validation.validation_state !== "valid") return;
  candidate.candidate_state = "approved";
  candidate.learning_gate = {
    gate_state: "approved",
    reviewed_by: "local-user",
    reviewed_at: new Date().toISOString(),
    decision: "approve",
    decision_reason: "source refs preserved and boundary evidence separated"
  };
  state.learningState.currentStep = "approved";
  saveState();
  renderAll();
}

function createMutationFromCandidate() {
  const candidate = activeCandidate();
  if (!candidate || candidate.candidate_state !== "approved") return;
  const mutation = {
    schema_id: "SCHEMA-07",
    schema_version: "v1.0",
    mutation_record_id: nextId("MUT", "mutation"),
    mutation_state: "created",
    mutation_kind: candidate.proposed_change.mutation_intent === "create" ? "create_object" : "update_object",
    approved_candidate_ref: candidate.learning_candidate_id,
    target: {
      target_object_type: candidate.proposed_change.target_object_type,
      target_object_ref: candidate.proposed_change.target_object_ref,
      target_field: candidate.proposed_change.mutation_target_field
    },
    operation: {
      operation_type: candidate.proposed_change.mutation_intent,
      before_snapshot_ref: "before-current-memory",
      after_snapshot_ref: "after-pending-memory",
      diff_summary: candidate.proposed_change.change_summary,
      rollback_available: true,
      rollback_ref: `RB-${candidate.learning_candidate_id}`
    },
    validation: {
      approved_by_learning_gate: true,
      approver_type: candidate.learning_gate.approver_type || "human",
      approver_id: candidate.learning_gate.approver_id || candidate.learning_gate.reviewed_by || "local-user",
      approval_reason: candidate.learning_gate.decision_reason || "Learning Gate approved",
      target_schema_valid: true,
      constitution_compatible: true,
      codebook_refs_valid: true,
      transition_evidence_boundary_preserved: true,
      mutation_applied: false,
      validation_state: "valid"
    },
    created_at: new Date().toISOString()
  };
  state.learningState.activeMutationRecord = mutation;
  state.memoryState.mutationRecords.push(clone(mutation));
  state.learningState.currentStep = "mutation_created";
  saveState();
  renderAll();
}

function appendAuditFromMutation() {
  const candidate = activeCandidate();
  const mutation = state.learningState.activeMutationRecord;
  if (!candidate || !mutation) return;
  const audit = {
    schema_id: "SCHEMA-07",
    schema_version: "v1.0",
    audit_record_id: nextId("AUD", "audit"),
    audit_kind: "mutation_audit",
    audited_object: { object_type: "mutation_record", object_ref: mutation.mutation_record_id },
    action: { action_type: "apply", action_state: "proposed", actor: candidate.learning_gate.approver_id || candidate.learning_gate.reviewed_by || "local-user", timestamp: new Date().toISOString() },
    references: {
      learning_candidate_ref: candidate.learning_candidate_id,
      mutation_record_ref: mutation.mutation_record_id,
      target_object_ref: mutation.target.target_object_ref
    },
    reason: { reason_code: candidate.learning_gate.approver_type === "auto_gate" ? "auto_gate_approved" : "manual_review_approved", reason_text: candidate.learning_gate.decision_reason || "Learning Gate approved in local dashboard." },
    audit_integrity: { immutable: true, append_only: true, supersedes_audit_ref: null }
  };
  state.learningState.activeAuditRecord = audit;
  state.memoryState.auditRecords.push(clone(audit));
  state.learningState.currentStep = "audit_appended";
  saveState();
  renderAll();
}

function applyMemoryMutation() {
  const candidate = activeCandidate();
  const mutation = state.learningState.activeMutationRecord;
  const audit = state.learningState.activeAuditRecord;
  if (!candidate || !mutation || !audit) return;

  const before = snapshotSummary();
  const proposedEpisode = candidate.proposed_change.proposed_episode;
  if (candidate.candidate_kind === "update_existing_pattern_support") {
    const found = findPattern(candidate.proposed_change.target_object_ref);
    if (found) {
      found.pattern.support_metrics.support_count += 1;
      found.pattern.support_metrics.occurrence_count += 1;
      found.pattern.source_episode_refs.push(proposedEpisode.id);
      found.pattern.episodes.push({
        id: proposedEpisode.id,
        code: proposedEpisode.code,
        label: "approved repeated evidence",
        logSequence: proposedEpisode.logSequence,
        start: proposedEpisode.start,
        end: proposedEpisode.end
      });
      found.impression.consolidation_metrics.occurrence_count += 1;
    }
  } else if (candidate.candidate_kind === "create_pattern_under_existing_impression") {
    const impression = findImpression(candidate.proposed_change.target_object_ref);
    if (impression) {
      const patternId = nextId("PAT", "pattern");
      impression.patterns.push(newPattern(patternId, proposedEpisode, "new pattern from proposal"));
      impression.source_pattern_refs.push(patternId);
      impression.consolidation_metrics.support_pattern_count += 1;
    }
  } else if (candidate.candidate_kind === "create_new_impression_with_first_pattern") {
    const impressionId = nextId("IMP", "impression");
    const patternId = nextId("PAT", "pattern");
    state.memoryState.impressions.push({
      id: impressionId,
      label: `Impression ${impressionId}`,
      title: "created through Learning Gate",
      family: "family-c",
      state: "consolidated",
      source_pattern_refs: [patternId],
      consolidation_metrics: { support_pattern_count: 1, occurrence_count: 1 },
      patterns: [newPattern(patternId, proposedEpisode, "first pattern from proposal")]
    });
  } else {
    mutation.operation.diff_summary = "Correction recorded; no destructive update.";
  }

  mutation.mutation_state = "applied";
  mutation.validation.mutation_applied = true;
  audit.action.action_state = "completed";
  state.learningState.currentStep = "tree_updated";
  state.learningState.growthHistory.unshift({
    at: new Date().toISOString(),
    message: `${mutation.mutation_record_id} applied from ${candidate.learning_candidate_id}`,
    type: "applied",
    before,
    after: snapshotSummary()
  });
  onMemoryMutationApplied(mutation, audit, state.memoryState);
}

function newPattern(patternId, episode, label) {
  return {
    id: patternId,
    label,
    state: "approved",
    source_episode_refs: [episode.id],
    support_metrics: { support_count: 1, occurrence_count: 1, confidence: 0.7 },
    episodes: [
      {
        id: episode.id,
        code: episode.code,
        label: "approved source episode",
        logSequence: episode.logSequence,
        start: episode.start,
        end: episode.end
      }
    ]
  };
}

function onMemoryMutationApplied(mutationRecord, auditRecord, updatedMemoryState) {
  state.memoryState = updatedMemoryState;
  state.learningState.activeMutationRecord = clone(mutationRecord);
  state.learningState.activeAuditRecord = clone(auditRecord);
  refreshProposalDropdownsAfterMemoryChange();
  saveState();
  renderAll();
}

function refreshProposalDropdownsAfterMemoryChange() {
  const currentImpression = findImpression(state.proposalState.impressionId);
  if (!currentImpression && state.memoryState.impressions[0]) {
    state.proposalState.impressionId = state.memoryState.impressions[0].id;
  }
}

function runLearningFlow() {
  if (activeCandidate()?.candidate_state !== "approved") approveActiveCandidate();
  if (!state.learningState.activeMutationRecord) createMutationFromCandidate();
  if (!state.learningState.activeAuditRecord) appendAuditFromMutation();
  applyMemoryMutation();
}

function createQuickCandidate(kind) {
  state.proposalState.routingIntent = kind;
  state.proposalState.currentLearningCandidate = buildLearningCandidate();
  onProposalGenerated(state.proposalState.currentLearningCandidate);
  runLearningFlow();
}

function snapshotSummary() {
  return {
    impressions: state.memoryState.impressions.length,
    patterns: flattenPatterns().length,
    episodes: flattenEpisodes().length,
    mutations: state.memoryState.mutationRecords.length,
    audits: state.memoryState.auditRecords.length
  };
}

function renderLearningPage() {
  const candidate = activeCandidate();
  els.learningStepPill.textContent = learningStepLabel(state.learningState.currentStep);
  els.activeCandidatePanel.textContent = candidate ? JSON.stringify(candidate, null, 2) : "尚未從 Page 1 接收提案";
  renderLearningPipeline();
  renderMemoryTree(els.learningTree, []);
  renderLearningDiff();
  renderGrowthSummary();
  renderMutationAuditList();
  els.approveCandidateButton.disabled = !candidate || candidate.candidate_state === "approved" || candidate.validation.validation_state !== "valid";
  els.createMutationButton.disabled = !candidate || candidate.candidate_state !== "approved";
  els.appendAuditButton.disabled = !state.learningState.activeMutationRecord;
  els.applyMutationButton.disabled = !state.learningState.activeMutationRecord || !state.learningState.activeAuditRecord;
}

function learningStepLabel(step) {
  const labels = {
    waiting: "等待提案",
    received_candidate: "收到 Page 1 提案",
    approved: "Learning Gate 已核准",
    mutation_created: "Mutation 已建立",
    audit_appended: "Audit 已寫入",
    tree_updated: "記憶樹已更新"
  };
  return labels[step] || step;
}

function renderLearningPipeline() {
  const steps = [
    ["received_candidate", "收到提案"],
    ["approved", "Learning Gate"],
    ["mutation_created", "MutationRecord"],
    ["audit_appended", "AuditRecord"],
    ["tree_updated", "Tree Update"]
  ];
  const order = steps.map(([id]) => id);
  const currentIndex = order.indexOf(state.learningState.currentStep);
  els.learningPipeline.innerHTML = steps.map(([id, label], index) => {
    const status = currentIndex === index ? "active" : currentIndex > index ? "complete" : "";
    return `<article class="pipeline-card ${status}"><strong>${esc(label)}</strong><span>${esc(id)}</span></article>`;
  }).join("");
}

function renderLearningDiff() {
  const history = state.learningState.growthHistory[0];
  const before = history?.before || snapshotSummary();
  const after = history?.after || snapshotSummary();
  els.learningDiff.innerHTML = `
    <article class="diff-card"><h4>Before</h4><pre>${esc(JSON.stringify(before, null, 2))}</pre></article>
    <article class="diff-card"><h4>After</h4><pre>${esc(JSON.stringify(after, null, 2))}</pre></article>
  `;
}

function renderGrowthSummary() {
  const summary = snapshotSummary();
  summary.active_candidate = activeCandidate()?.learning_candidate_id || "none";
  summary.latest_mutation = state.learningState.activeMutationRecord?.mutation_record_id || "none";
  summary.latest_audit = state.learningState.activeAuditRecord?.audit_record_id || "none";
  els.growthSummary.innerHTML = Object.entries(summary).map(([key, value]) => `<dt>${esc(key)}</dt><dd>${esc(value)}</dd>`).join("");
}

function renderMutationAuditList() {
  const items = [
    ...state.memoryState.mutationRecords.map((item) => ({ id: item.mutation_record_id, type: "mutation", detail: item.mutation_state })),
    ...state.memoryState.auditRecords.map((item) => ({ id: item.audit_record_id, type: "audit", detail: item.action?.action_state || "appended" }))
  ].slice(-30).reverse();
  els.mutationAuditList.innerHTML = items.map((item) => `
    <li><strong>${esc(item.id)}</strong><span>${esc(item.type)} / ${esc(item.detail)}</span></li>
  `).join("") || "<li><strong>尚無 Mutation / Audit</strong><span>Learning Gate 流程完成後會顯示</span></li>";
}

function renderMemoryTree(target, highlights = []) {
  const isRetrievalTree = target === els.retrievalTree;
  const highlightSet = new Set(highlights);
  const visual = isRetrievalTree ? state.retrievalState.visualState || emptyRetrievalVisualState() : emptyRetrievalVisualState();
  const activeEpisodes = new Set(visual.activeEpisodes || []);
  const matchedPatterns = new Set(visual.matchedPatterns || []);
  const matchedImpressions = new Set(visual.matchedImpressions || []);
  const prunedImpressions = new Set(visual.prunedImpressions || []);
  const prunedPatterns = new Set(visual.prunedPatterns || []);
  const prunedEpisodes = new Set(visual.prunedEpisodes || []);
  const nodeClass = (kind, id) => {
    const classes = ["tree-node", kind];
    if (highlightSet.has(id)) classes.push("highlight");
    if (!isRetrievalTree) return classes.join(" ");
    if (prunedImpressions.has(id) || prunedPatterns.has(id) || prunedEpisodes.has(id)) classes.push("node-pruned");
    if (activeEpisodes.has(id)) classes.push("node-active");
    if (matchedPatterns.has(id) || matchedImpressions.has(id)) classes.push("node-matched");
    if (visual.convergedImpression === id) classes.push("node-converged");
    if (visual.updatedPattern === id) classes.push("node-updated");
    return classes.join(" ");
  };
  const branches = state.memoryState.impressions.map((impression) => {
    const patterns = impression.patterns.map((pattern) => {
      const episodes = pattern.episodes.map((episode) => `
        <div class="${nodeClass("episode", episode.id)}">
          <span class="node-id">${esc(episode.id)}</span>
          <span class="node-title">${esc(episode.code)}</span>
          <span class="node-meta">LogSequence: ${esc((episode.logSequence || []).join(" + "))}</span>
        </div>
      `).join("");
      return `
        <div class="pattern-unit ${prunedPatterns.has(pattern.id) ? "branch-pruned edge-pruned" : ""}">
          <div class="${nodeClass("pattern", pattern.id)}">
            <span class="node-id">${esc(pattern.id)}</span>
            <span class="node-title">${esc(pattern.label)}</span>
            <span class="node-meta">support: ${esc(pattern.support_metrics?.support_count || 0)}</span>
          </div>
          <div class="episode-row ${prunedPatterns.has(pattern.id) ? "edge-pruned" : ""}">${episodes}</div>
        </div>
      `;
    }).join("");
    return `
      <div class="tree-branch ${prunedImpressions.has(impression.id) ? "branch-pruned edge-pruned" : ""}">
        <div class="${nodeClass(`impression ${esc(impression.family)}`, impression.id)}">
          <span class="node-id">${esc(impression.id)}</span>
          <span class="node-title">${esc(impression.label)}</span>
          <span class="node-meta">${esc(impression.title)}</span>
        </div>
        <div class="pattern-row">${patterns}</div>
      </div>
    `;
  }).join("");

  target.innerHTML = `
    <div class="tree-root">
      <div class="tree-node memory">
        <span class="node-id">${esc(state.memoryState.memoryBlock.id)}</span>
        <span class="node-title">${esc(state.memoryState.memoryBlock.title)}</span>
        <span class="node-meta">${esc(state.memoryState.memoryBlock.subtitle)}</span>
      </div>
      <div class="tree-children">${branches}</div>
    </div>
  `;
}

function renderRetrievalPage() {
  renderLogBuilder(els.retrievalLogRows, state.retrievalState.logSequence, "retrieval");
  renderContinuity(els.retrievalContinuity, state.retrievalState.logSequence);
  renderEpisodeDetails(els.retrievalEpisodeBadge, els.retrievalQueryDetails, state.retrievalState.logSequence);
  renderMemoryTree(els.retrievalTree, retrievalHighlightsForStep());
  renderRetrievalFlow();
  renderRetrievalProgress();
  renderRetrievalResultV13();
  renderCountSequenceV13();
  const validEpisode = deriveEpisode(state.retrievalState.logSequence).valid;
  els.runRetrievalButton.disabled = !validEpisode || state.retrievalState.status === "running";
  els.retrievalStepButton.disabled = !validEpisode || state.retrievalState.status !== "running";
  els.retrievalResetButton.disabled = state.retrievalState.status === "idle" && state.retrievalState.currentStep === 0;
  if (els.retrievalIntervalInput) els.retrievalIntervalInput.value = state.retrievalState.playback.intervalMs;
  if (els.retrievalLoopToggle) els.retrievalLoopToggle.checked = Boolean(state.retrievalState.playback.loop);
  if (els.retrievalAutoplayButton) els.retrievalAutoplayButton.disabled = !validEpisode || state.retrievalState.playback.running;
  if (els.retrievalPauseButton) els.retrievalPauseButton.disabled = !state.retrievalState.playback.running;
  if (els.retrievalStopButton) els.retrievalStopButton.disabled = !state.retrievalState.playback.running && state.retrievalState.status === "idle";
}

function runRetrieval() {
  const episode = deriveEpisode(state.retrievalState.logSequence);
  if (!episode.valid) return;
  state.retrievalState.currentQuery = episode.code;
  state.retrievalState.currentResult = null;
  state.retrievalState.currentTrace = null;
  state.retrievalState.activeEpisodeCode = episode.code;
  state.retrievalState.currentStep = 1;
  state.retrievalState.status = "running";
  resetRetrievalVisualState();
  saveState();
  renderAll();
}

function advanceRetrievalStep() {
  if (state.retrievalState.status !== "running") return;
  state.retrievalState.currentStep = Math.min(state.retrievalState.currentStep + 1, RETRIEVAL_STEPS.length);
  if (state.retrievalState.currentStep === RETRIEVAL_STEPS.length) {
    finalizeRetrieval();
    return;
  }
  updateRetrievalStepState();
  saveState();
  renderAll();
}

function resetRetrievalStepper() {
  clearRetrievalPlaybackTimer();
  clearRetrievalRuntimeState();
  saveState();
  renderAll();
}

function clearRetrievalRuntimeState() {
  clearRetrievalPlaybackTimer();
  state.retrievalState.currentQuery = null;
  state.retrievalState.currentResult = null;
  state.retrievalState.currentTrace = null;
  state.retrievalState.currentStep = 0;
  state.retrievalState.status = "idle";
  resetRetrievalVisualState();
}

function clearRetrievalPlaybackTimer() {
  if (retrievalPlaybackTimer) window.clearInterval(retrievalPlaybackTimer);
  retrievalPlaybackTimer = null;
  state.retrievalState.playback.running = false;
}

function startRetrievalAutoplay() {
  const episode = deriveEpisode(state.retrievalState.logSequence);
  if (!episode.valid) return;
  if (state.retrievalState.status !== "running") {
    state.retrievalState.currentQuery = episode.code;
    state.retrievalState.currentResult = null;
    state.retrievalState.currentTrace = null;
    state.retrievalState.activeEpisodeCode = episode.code;
    state.retrievalState.currentStep = 1;
    state.retrievalState.status = "running";
    resetRetrievalVisualState();
  }
  state.retrievalState.playback.running = true;
  if (retrievalPlaybackTimer) window.clearInterval(retrievalPlaybackTimer);
  retrievalPlaybackTimer = window.setInterval(retrievalAutoplayTick, state.retrievalState.playback.intervalMs);
  saveState();
  renderAll();
}

function retrievalAutoplayTick() {
  if (!state.retrievalState.playback.running) return;
  if (state.retrievalState.status === "completed") {
    if (state.retrievalState.playback.loop) {
      runRetrieval();
      state.retrievalState.playback.running = true;
      saveState();
      renderAll();
      return;
    }
    pauseRetrievalAutoplay();
    return;
  }
  if (state.retrievalState.status !== "running") {
    pauseRetrievalAutoplay();
    return;
  }
  advanceRetrievalStep();
  if (state.retrievalState.status === "completed" && !state.retrievalState.playback.loop) {
    pauseRetrievalAutoplay();
  }
}

function pauseRetrievalAutoplay() {
  clearRetrievalPlaybackTimer();
  saveState();
  renderAll();
}

function stopRetrievalAutoplay() {
  clearRetrievalPlaybackTimer();
  state.retrievalState.playback.loop = false;
  saveState();
  renderAll();
}

function updateRetrievalStepState() {
  const episode = deriveEpisode(state.retrievalState.logSequence);
  const matches = findRetrievalMatches(episode);
  const best = matches[0];
  const step = state.retrievalState.currentStep;
  resetRetrievalVisualState();
  if (step >= 2) applyLeafActivation(episode);
  if (step >= 3) applyPatternMatching();
  if (step >= 4) applyBranchPruning();
  if (step >= 5) applyImpressionConvergence(best);
  if (step >= 6) applyCountSequenceUpdate(best);
}

function finalizeRetrieval() {
  const episode = deriveEpisode(state.retrievalState.logSequence);
  if (!episode.valid) return;
  const matches = findRetrievalMatches(episode);
  const resultId = nextId("RR-DYN", "retrieval", 3);
  const traceId = nextId("RT-DYN", "trace", 3);
  const best = matches[0];
  const result = {
    id: resultId,
    traceId,
    queryEpisodeCode: episode.code,
    queryLogSequence: episode.logSequence,
    topImpression: best?.impression.id || null,
    topPattern: best?.pattern.id || null,
    matchedEpisode: best?.episode.id || null,
    summary: best ? `matched ${best.impression.id} / ${best.pattern.id}` : "no match"
  };
  const trace = {
    id: traceId,
    query: episode,
    steps: RETRIEVAL_STEPS.map((step) => step.title),
    highlights: best ? [best.impression.id, best.pattern.id, best.episode.id] : [],
    pruned: state.retrievalState.visualState?.prunedImpressions || []
  };
  state.retrievalState.currentStep = RETRIEVAL_STEPS.length;
  state.retrievalState.status = "completed";
  updateRetrievalStepState();
  onRetrievalCompleted(result, trace);
}

function findRetrievalMatches(episode) {
  return flattenEpisodes()
    .filter(({ episode: item }) => item.code === episode.code || sameLogSequence(item.logSequence, episode.logSequence))
    .sort((a, b) => Number(b.pattern.support_metrics?.confidence || 0) - Number(a.pattern.support_metrics?.confidence || 0));
}

function retrievalHighlightsForStep() {
  const step = state.retrievalState.currentStep || 0;
  const visual = state.retrievalState.visualState || emptyRetrievalVisualState();
  if (state.retrievalState.status === "completed") return state.retrievalState.highlights || [];
  if (step < 2) return [];
  if (step === 2) return visual.activeEpisodes || [];
  if (step === 3 || step === 4) return [...(visual.activeEpisodes || []), ...(visual.matchedPatterns || [])];
  return state.retrievalState.highlights || [];
}

function sameLogSequence(left, right) {
  return JSON.stringify(left || []) === JSON.stringify(right || []);
}

function onRetrievalCompleted(retrievalResult, retrievalTrace) {
  state.retrievalState.currentQuery = retrievalResult.queryEpisodeCode;
  state.retrievalState.currentResult = clone(retrievalResult);
  state.retrievalState.currentTrace = clone(retrievalTrace);
  state.retrievalState.activeEpisodeCode = retrievalResult.queryEpisodeCode;
  state.retrievalState.highlights = retrievalTrace.highlights;
  state.retrievalState.pruned = retrievalTrace.pruned;
  state.retrievalState.currentStep = RETRIEVAL_STEPS.length;
  state.retrievalState.status = "completed";
  state.memoryState.retrievalResults.unshift(clone(retrievalResult));
  state.memoryState.retrievalTraces.unshift(clone(retrievalTrace));
  state.proposalState.retrievalId = retrievalResult.id;
  saveState();
  renderAll();
}

function renderRetrievalFlow() {
  const currentEpisode = deriveEpisode(state.retrievalState.logSequence);
  const currentStep = state.retrievalState.currentStep || 0;
  els.retrievalFlow.innerHTML = RETRIEVAL_STEPS.map((step, index) => `
    <article class="pipeline-card ${currentStep > index + 1 ? "complete" : currentStep === index + 1 ? "active" : ""}" data-step-title="${esc(step.title)}">
      <strong>${index + 1}. ${esc(step.label)}</strong>
      <span>${currentEpisode.valid ? esc(step.note) : "LogSequence 尚未連續，請先修正輸入。"}</span>
    </article>
  `).join("");
}

function renderRetrievalProgress() {
  const episode = deriveEpisode(state.retrievalState.logSequence);
  const trace = state.retrievalState.currentTrace;
  const result = state.retrievalState.currentResult;
  const stepTitle = state.retrievalState.currentStep > 0
    ? RETRIEVAL_STEPS[state.retrievalState.currentStep - 1]?.label || "檢索完成"
    : "尚未開始";
  const visual = state.retrievalState.visualState || emptyRetrievalVisualState();
  const values = {
    "查詢 Episode": episode.valid ? episode.code : "無法推導",
    "LogSequence": episode.valid ? episode.logSequence.join(" + ") : "LogSequence 尚未連續",
    "啟動節點": retrievalHighlightsForStep().join(", ") || "無",
    "剪枝分支": ((state.retrievalState.currentStep || 0) >= 4 ? (trace?.pruned || visual.prunedImpressions || state.retrievalState.pruned || []) : []).join(", ") || "無",
    "檢索狀態": result ? "已完成" : episode.valid ? cleanDisplayText(state.retrievalState.status, "尚未開始") : "已阻擋",
    "目前步驟": stepTitle
  };
  els.retrievalProgressPanel.innerHTML = Object.entries(values)
    .map(([key, value]) => `<dt>${esc(key)}</dt><dd>${esc(value)}</dd>`)
    .join("");
}

function renderRetrievalResultV13() {
  const result = state.retrievalState.currentResult;
  if (!result) {
    const step = state.retrievalState.currentStep || 0;
    const message = step > 0
      ? `目前停在 Step ${step}，到 Step 7 才會建立 RetrievalResult。`
      : "請按開始進入 Step 1，再按下一步逐步完成檢索。";
    els.retrievalResultPanel.innerHTML = `<article class="result-card"><strong>尚未建立結果</strong><span>${esc(message)}</span></article>`;
    return;
  }
  const cards = {
    "RetrievalResult": result.id,
    "RetrievalTrace": result.traceId,
    "查詢 Episode": result.queryEpisodeCode,
    "查詢 LogSequence": result.queryLogSequence.join(" + "),
    "最佳 Impression": result.topImpression || "無",
    "最佳 Pattern": result.topPattern || "無",
    "相符 Episode": result.matchedEpisode || "無",
    "摘要": result.summary
  };
  els.retrievalResultPanel.innerHTML = Object.entries(cards).map(([key, value]) => `
    <article class="result-card"><strong>${esc(key)}</strong><span>${esc(value)}</span></article>
  `).join("");
}

function renderCountSequenceV13() {
  const result = state.retrievalState.currentResult;
  const found = result?.topPattern ? findPattern(result.topPattern) : null;
  const step = state.retrievalState.currentStep || 0;
  const support = found?.pattern.support_metrics?.support_count || 0;
  els.countSequence.innerHTML = `
    <article class="result-card"><strong>檢索命中</strong><span>${esc(result?.id || "尚未完成")}</span></article>
    <article class="result-card"><strong>Count Sequence 步驟</strong><span>${step >= 6 ? "候選更新已顯示；仍不直接寫入 Memory。" : "Step 6 前不顯示 count update candidate。"}</span></article>
    <article class="result-card"><strong>正式 count 更新</strong><span>Retrieval 不直接更新 count；需送 Learning Gate。</span></article>
    <article class="result-card"><strong>目前 support</strong><span>${esc(found?.pattern.id || "無")} / ${esc(support)}</span></article>
  `;
}

function renderRetrievalResult() {
  const result = state.retrievalState.currentResult;
  if (!result) {
    const step = state.retrievalState.currentStep || 0;
    const message = step > 0
      ? `目前停在 Step ${step}，到 Step 7 才會 finalized RetrievalResult。`
      : "按下開始後會進入 Step 1；結果只會在 Step 7 完成。";
    els.retrievalResultPanel.innerHTML = `<article class="result-card"><strong>尚無 finalized 結果</strong><span>${esc(message)}</span></article>`;
    return;
  }
  const cards = {
    "RetrievalResult": result.id,
    "RetrievalTrace": result.traceId,
    "Query Episode": result.queryEpisodeCode,
    "Query LogSequence": result.queryLogSequence.join(" + "),
    "Top Impression": result.topImpression || "none",
    "Top Pattern": result.topPattern || "none",
    "Matched Episode": result.matchedEpisode || "none",
    "Summary": result.summary
  };
  els.retrievalResultPanel.innerHTML = Object.entries(cards).map(([key, value]) => `
    <article class="result-card"><strong>${esc(key)}</strong><span>${esc(value)}</span></article>
  `).join("");
}

function renderCountSequence() {
  const result = state.retrievalState.currentResult;
  const found = result?.topPattern ? findPattern(result.topPattern) : null;
  const step = state.retrievalState.currentStep || 0;
  const support = found?.pattern.support_metrics?.support_count || 0;
  els.countSequence.innerHTML = `
    <article class="result-card"><strong>retrieval hit</strong><span>${esc(result?.id || "none")}</span></article>
    <article class="result-card"><strong>count sequence step</strong><span>${step >= 6 ? "Count Sequence 已顯示；仍不直接寫入 Memory。" : "Step 6 前不顯示 count update candidate。"}</span></article>
    <article class="result-card"><strong>official count update</strong><span>Retrieval 不直接更新 count；需送 Learning Gate。</span></article>
    <article class="result-card"><strong>current support</strong><span>${esc(found?.pattern.id || "none")} / ${esc(support)}</span></article>
  `;
}

function checkMarkup(label, pass) {
  return `<div class="check-item ${pass ? "pass" : "fail"}"><i class="check-dot"></i><span>${esc(label)}</span></div>`;
}

function renderUnifiedValidation() {
  const candidateInPage2 = Boolean(state.learningState.activeLearningCandidate);
  const latestMutation = state.learningState.activeMutationRecord;
  const page3KnowsTree = state.memoryState.impressions.length >= SEED_STATE.memoryState.impressions.length;
  const page1HasDynamicResult = state.memoryState.retrievalResults.some((item) => item.id.startsWith("RR-DYN"));
  const semanticText = [
    getLogSemanticCard("LOG-21").cleanSummary,
    getLogSemanticCard("LOG-33").cleanSummary,
    getEpisodeSemanticCard("EP-17").summary
  ].join(" ");
  const checks = [
    ["三個頁面存在", document.querySelectorAll("[data-page]").length === 3],
    ["CB-05 loaded successfully", Object.keys(loadLogCodebook()).length === 64],
    ["CB-06 loaded successfully", Object.keys(loadEpisodeCodebook()).length === 64],
    ["CB-04 loaded successfully", loadRouteCodebook().length > 0],
    ["CB-07 loaded successfully", Object.keys(loadSemanticHexagramCodebook()).length === 64],
    ["Page1 產生的 proposal 會出現在 Page2", candidateInPage2],
    ["Page2 tree update 會出現在 Page3", page3KnowsTree && Boolean(latestMutation)],
    ["Page3 retrieval result 會回到 Page1 dropdown", page1HasDynamicResult || state.proposalState.retrievalId.startsWith("RR-")],
    ["Page3 Episode input 使用 LogSequence builder", Boolean(els.retrievalLogRows.querySelector("[data-log-field]"))],
    ["LOG-08 matches CB-05 official row", resolveLogCode("QIAN", "DUI").code === "LOG-08" && pairFromCode("LOG-08").upper === "DUI"],
    ["EP-08 matches CB-06 official row", resolveEpisodeCode("QIAN", "DUI").code === "EP-08" && pairFromCode("EP-08").upper === "DUI"],
    ["LOG-21 / LOG-33 正確", resolveLogCode("KAN", "XUN").code === "LOG-21" && resolveLogCode("XUN", "QIAN").code === "LOG-33"],
    ["EP-17 正確", resolveEpisodeCode("KAN", "QIAN").code === "EP-17"],
    ["Semantic popup 無亂碼", !/[�]|嚗|蝻|摰|撠|銝/.test(semanticText)],
    ["Codebook mapping lookup 可用", resolveSemanticHexagramRef("LOG-21") === "SEMHEX-21"],
    ["XUN -> QIAN 是 LOG-33，不是 LOG-37", resolveLogCode("XUN", "QIAN").code === "LOG-33"],
    ["EpisodeCode 不取代 LogSequence", deriveEpisode(canonicalRows()).logSequence.length === 2],
    ["basin_route_evidence 不是 external_transition", resolveBasinRouteEvidence("KAN").evidenceIsBoundaryDecider === false]
  ];
  els.validationGrid.innerHTML = checks.map(([label, pass]) => `
    <article class="validation-card ${pass ? "pass" : "fail"}">
      <strong>${pass ? "PASS" : "CHECK"} · ${esc(label)}</strong>
      <span>${pass ? "已通過" : "尚待操作或資料不足"}</span>
    </article>
  `).join("");
}

function externalFieldText(field) {
  return `水=${field.text.water}；火=${field.text.fire}；木=${field.text.wood}；bits=${field.bits}`;
}

function modeText(mode) {
  return `${mode.mode} (${mode.bits}) / ${mode.plain}`;
}

function logRowsText(logSequence) {
  return logSequence.map((log) => `${log.code}: ${semanticBaguaLabel(log.lowerId)} -> ${semanticBaguaLabel(log.upperId)}`).join("\n");
}

function semanticCardMarkup(card) {
  if (card.type === "episode") {
    return `
      <h3>${esc(card.code)} · ${esc(card.title)}</h3>
      <dl class="kv-list semantic-card-grid">
        <dt>代碼</dt><dd>${esc(card.code)}</dd>
        <dt>起點 / 終點</dt><dd>起點：${esc(semanticBaguaLabel(card.start))}<br>終點：${esc(semanticBaguaLabel(card.end))}</dd>
        <dt>由 LogSequence 推導</dt><dd><pre>${esc(logRowsText(card.logSequence))}</pre></dd>
        <dt>語意摘要</dt><dd>${esc(cleanDisplayText(card.summary, SEMANTIC_MISSING_FALLBACK))}</dd>
        <dt>外部水火木</dt><dd>起點 ${esc(semanticBaguaLabel(card.start))}: ${esc(externalFieldText(card.startField))}<br>終點 ${esc(semanticBaguaLabel(card.end))}: ${esc(externalFieldText(card.endField))}</dd>
        <dt>內部 Sixiang mode</dt><dd>起點 lower = ${esc(modeText(card.startMode))}<br>終點 upper = ${esc(modeText(card.endMode))}</dd>
        <dt>Episode rule</dt><dd>${esc(card.derivation)}<br>EpisodeCode 是摘要，不取代完整 LogSequence。</dd>
        <dt>Codebook</dt><dd>${esc(card.codebook)}</dd>
      </dl>
    `;
  }
  return `
    <h3>${esc(card.code)} · ${esc(card.title)}</h3>
    <dl class="kv-list semantic-card-grid">
      <dt>代碼</dt><dd>${esc(card.code)}</dd>
      <dt>上下卦</dt><dd>下卦：${esc(semanticBaguaLabel(card.lower))}<br>上卦：${esc(semanticBaguaLabel(card.upper))}</dd>
      <dt>語意摘要</dt><dd>${esc(cleanDisplayText(card.summary, SEMANTIC_MISSING_FALLBACK))}</dd>
      <dt>五行循環路徑</dt><dd>${cyclePathMarkup(card.lowerCyclePath)}<br><br>${cyclePathMarkup(card.upperCyclePath)}</dd>
      <dt>外部水火木</dt><dd>下卦 ${esc(semanticBaguaLabel(card.lower))}: ${esc(externalFieldText(card.lowerField))}<br>上卦 ${esc(semanticBaguaLabel(card.upper))}: ${esc(externalFieldText(card.upperField))}</dd>
      <dt>內部 Sixiang mode</dt><dd>下卦 lower = ${esc(modeText(card.lowerMode))}<br>上卦 upper = ${esc(modeText(card.upperMode))}</dd>
      <dt>Codebook</dt><dd>${esc(card.codebook)}</dd>
    </dl>
  `;
}

function showSemanticPopup(kind, code, context = {}) {
  let card;
  if (kind.includes("episode")) {
    const episode = deriveEpisode(kind === "retrieval-episode" ? state.retrievalState.logSequence : state.proposalState.logRows);
    card = buildEpisodeSemanticCard({
      code: code || episode.code || "EP-17",
      rows: kind === "retrieval-episode" ? state.retrievalState.logSequence : state.proposalState.logRows
    });
  } else {
    card = buildLogSemanticCard({
      code: code || "LOG-21",
      lower: context.lower,
      upper: context.upper
    });
  }
  state.uiState.selectedPopup = { kind, code: card.code };
  els.semanticDialogBody.innerHTML = semanticCardMarkup(card);
  if (typeof els.semanticDialog.showModal === "function") {
    els.semanticDialog.showModal();
  }
}

function setActivePage(page) {
  state.uiState.activePage = page;
  document.querySelectorAll("[data-page]").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.page === page);
  });
  document.querySelectorAll("[data-page-tab]").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.pageTab === page);
  });
  saveState();
}

function renderAll() {
  renderProposalPage();
  renderLearningPage();
  renderRetrievalPage();
  renderUnifiedValidation();
  setActivePage(state.uiState.activePage || "proposal");
}

function bindEvents() {
  document.querySelectorAll("[data-page-tab]").forEach((button) => {
    button.addEventListener("click", () => setActivePage(button.dataset.pageTab));
  });
  els.resetStateButton.addEventListener("click", resetDashboardState);
  els.scenarioSelect.addEventListener("change", () => {
    state.proposalState.scenarioId = els.scenarioSelect.value;
    const map = {
      "update-pattern": "update_existing_pattern_support",
      "new-pattern": "create_pattern_under_existing_impression",
      "new-impression": "create_new_impression_with_first_pattern",
      correction: "correction_pattern_or_impression"
    };
    state.proposalState.routingIntent = map[state.proposalState.scenarioId] || state.proposalState.routingIntent;
    saveState();
    renderAll();
  });
  els.proposalAddLogButton.addEventListener("click", () => {
    const last = state.proposalState.logRows[state.proposalState.logRows.length - 1] || { upper: "LI" };
    state.proposalState.logRows.push({ lower: last.upper, upper: "QIAN" });
    saveState();
    renderAll();
  });
  els.proposalCanonicalButton.addEventListener("click", () => {
    state.proposalState.logRows = canonicalRows();
    saveState();
    renderAll();
  });
  els.retrievalCanonicalButton.addEventListener("click", () => {
    state.retrievalState.logSequence = canonicalRows();
    clearRetrievalRuntimeState();
    saveState();
    renderAll();
  });
  els.retrievalAddLogButton.addEventListener("click", () => {
    const last = state.retrievalState.logSequence[state.retrievalState.logSequence.length - 1] || { upper: "KAN" };
    state.retrievalState.logSequence.push({ lower: last.upper, upper: "QIAN" });
    clearRetrievalRuntimeState();
    saveState();
    renderAll();
  });
  els.proposalRetrievalSelect.addEventListener("change", () => { state.proposalState.retrievalId = els.proposalRetrievalSelect.value; saveState(); renderAll(); });
  els.proposalImpressionSelect.addEventListener("change", () => { state.proposalState.impressionId = els.proposalImpressionSelect.value; saveState(); renderAll(); });
  els.proposalPatternSelect.addEventListener("change", () => { state.proposalState.patternId = els.proposalPatternSelect.value; saveState(); renderAll(); });
  els.proposalRoutingSelect.addEventListener("change", () => { state.proposalState.routingIntent = els.proposalRoutingSelect.value; saveState(); renderAll(); });
  els.generateProposalButton.addEventListener("click", generateProposalPreview);
  els.sendToLearningButton.addEventListener("click", sendProposalToLearningGate);
  els.runAutoJudgeButton.addEventListener("click", runAutoJudge);
  els.autoGateModeSelect.addEventListener("change", () => {
    state.learningState.autoGate.mode = els.autoGateModeSelect.value;
    saveState();
    renderAll();
  });
  els.approveCandidateButton.addEventListener("click", approveActiveCandidate);
  els.createMutationButton.addEventListener("click", createMutationFromCandidate);
  els.appendAuditButton.addEventListener("click", appendAuditFromMutation);
  els.applyMutationButton.addEventListener("click", applyMemoryMutation);
  els.runLearningFlowButton.addEventListener("click", runLearningFlow);
  els.addPatternScenarioButton.addEventListener("click", () => createQuickCandidate("create_pattern_under_existing_impression"));
  els.addImpressionScenarioButton.addEventListener("click", () => createQuickCandidate("create_new_impression_with_first_pattern"));
  els.resetSessionButton.addEventListener("click", () => {
    state.memoryState = clone(SEED_STATE.memoryState);
    state.learningState = clone(SEED_STATE.learningState);
    saveState();
    renderAll();
  });
  els.runRetrievalButton.addEventListener("click", runRetrieval);
  els.retrievalStepButton.addEventListener("click", advanceRetrievalStep);
  els.retrievalResetButton.addEventListener("click", resetRetrievalStepper);
  els.retrievalAutoplayButton.addEventListener("click", startRetrievalAutoplay);
  els.retrievalPauseButton.addEventListener("click", pauseRetrievalAutoplay);
  els.retrievalStopButton.addEventListener("click", stopRetrievalAutoplay);
  els.retrievalIntervalInput.addEventListener("change", () => {
    state.retrievalState.playback.intervalMs = Math.max(250, Number(els.retrievalIntervalInput.value) || 1000);
    if (state.retrievalState.playback.running) startRetrievalAutoplay();
    saveState();
    renderAll();
  });
  els.retrievalLoopToggle.addEventListener("change", () => {
    state.retrievalState.playback.loop = els.retrievalLoopToggle.checked;
    saveState();
    renderAll();
  });
  els.runValidationButton.addEventListener("click", renderUnifiedValidation);

  document.addEventListener("change", (event) => {
    const field = event.target.dataset.logField;
    if (!field) return;
    const [prefix, side, rawIndex] = field.split(":");
    const index = Number(rawIndex);
    const rows = prefix === "proposal" ? state.proposalState.logRows : state.retrievalState.logSequence;
    rows[index][side] = event.target.value;
    if (prefix === "retrieval") clearRetrievalRuntimeState();
    saveState();
    renderAll();
  });

  document.addEventListener("click", (event) => {
    const popup = event.target.closest("[data-popup-kind]");
    if (popup) {
      showSemanticPopup(popup.dataset.popupKind, popup.dataset.code, {
        lower: popup.dataset.lower,
        upper: popup.dataset.upper
      });
      return;
    }
    const remove = event.target.closest("[data-remove-log]");
    if (remove) {
      const [prefix, rawIndex] = remove.dataset.removeLog.split(":");
      const rows = prefix === "proposal" ? state.proposalState.logRows : state.retrievalState.logSequence;
      if (rows.length > 1) rows.splice(Number(rawIndex), 1);
      if (prefix === "retrieval") clearRetrievalRuntimeState();
      saveState();
      renderAll();
    }
  });
}

function collectElements() {
  [
    "saveStatus",
    "resetStateButton",
    "scenarioSelect",
    "scenarioNote",
    "proposalLogRows",
    "proposalContinuity",
    "proposalAddLogButton",
    "proposalCanonicalButton",
    "proposalEpisodeBadge",
    "proposalEpisodeDetails",
    "proposalRetrievalSelect",
    "proposalImpressionSelect",
    "proposalPatternSelect",
    "proposalRoutingSelect",
    "decisionTable",
    "generateProposalButton",
    "sendToLearningButton",
    "runAutoJudgeButton",
    "autoGateModeSelect",
    "autoJudgePanel",
    "candidatePreview",
    "proposalValidationList",
    "proposalHistory",
    "learningStepPill",
    "activeCandidatePanel",
    "approveCandidateButton",
    "createMutationButton",
    "appendAuditButton",
    "applyMutationButton",
    "runLearningFlowButton",
    "addPatternScenarioButton",
    "addImpressionScenarioButton",
    "resetSessionButton",
    "learningPipeline",
    "learningTree",
    "learningDiff",
    "growthSummary",
    "mutationAuditList",
    "retrievalLogRows",
    "retrievalContinuity",
    "retrievalAddLogButton",
    "retrievalCanonicalButton",
    "retrievalEpisodeBadge",
    "retrievalQueryDetails",
    "retrievalTree",
    "retrievalFlow",
    "retrievalProgressPanel",
    "runRetrievalButton",
    "retrievalStepButton",
    "retrievalResetButton",
    "retrievalAutoplayButton",
    "retrievalPauseButton",
    "retrievalStopButton",
    "retrievalIntervalInput",
    "retrievalLoopToggle",
    "retrievalResultPanel",
    "countSequence",
    "runValidationButton",
    "validationGrid",
    "semanticDialog",
    "semanticDialogBody"
  ].forEach((id) => {
    els[id] = document.querySelector(`#${id}`);
  });
}

function init() {
  collectElements();
  bindEvents();
  renderAll();
  if (els.saveStatus) els.saveStatus.textContent = "本機狀態已載入";
}

document.addEventListener("DOMContentLoaded", init);
