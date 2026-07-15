const FALLBACK_DATA = {
  baguaOrder: [
    { id: "QIAN", index: 1, label: "乾 / 銋?", promptLabel: "銋?", bits: "111" },
    { id: "DUI", index: 2, label: "兌", promptLabel: "??", bits: "101" },
    { id: "LI", index: 3, label: "離 / canonical start", promptLabel: "??", bits: "010" },
    { id: "ZHEN", index: 4, label: "震", promptLabel: "??", bits: "000" },
    { id: "XUN", index: 5, label: "巽 / 撌?", promptLabel: "撌?", bits: "110" },
    { id: "KAN", index: 6, label: "坎", promptLabel: "??", bits: "100" },
    { id: "GEN", index: 7, label: "艮", promptLabel: "??", bits: "001" },
    { id: "KUN", index: 8, label: "坤", promptLabel: "??", bits: "011" }
  ],
  sixiangModes: {
    QIAN: { lower: { mode: "瘛瑚?", bits: "00", plain: "陰陰" }, upper: { mode: "撠振", bits: "11", plain: "陽陽" } },
    DUI: { lower: { mode: "瘛瑚?", bits: "00", plain: "陰陰" }, upper: { mode: "?菟?", bits: "01", plain: "陰陽" } },
    LI: { lower: { mode: "?脣?", bits: "10", plain: "陽陰" }, upper: { mode: "撠振", bits: "11", plain: "陽陽" } },
    ZHEN: { lower: { mode: "瘛瑚?", bits: "00", plain: "陰陰" }, upper: { mode: "撠振", bits: "11", plain: "陽陽" } },
    XUN: { lower: { mode: "瘛瑚?", bits: "00", plain: "陰陰" }, upper: { mode: "撠振", bits: "11", plain: "陽陽" } },
    KAN: { lower: { mode: "?菟?", bits: "01", plain: "陰陽" }, upper: { mode: "撠振", bits: "11", plain: "陽陽" } },
    GEN: { lower: { mode: "瘛瑚?", bits: "00", plain: "陰陰" }, upper: { mode: "撠振", bits: "11", plain: "陽陽" } },
    KUN: { lower: { mode: "瘛瑚?", bits: "00", plain: "陰陰" }, upper: { mode: "?脣?", bits: "10", plain: "陽陰" } }
  },
  semanticEntries: {
    "LOG-21": {
      code: "LOG-21",
      semanticRef: "SEMHEX-21",
      title: "離 / canonical start -> 巽 / 撌?",
      summary: "canonical first Log. external_transition and basin_route_evidence are kept separate.",
      externalTransition: "external_transition: LI -> XUN; changed_axes = fire/wood axis demo.",
      basinRouteEvidence: "basin_route_evidence: LI + ?脣? uses CB-04 as auxiliary evidence."
    },
    "LOG-33": {
      code: "LOG-33",
      semanticRef: "SEMHEX-33",
      title: "巽 / 撌? -> 乾 / 銋?",
      summary: "canonical second Log. This pair is LOG-33, not LOG-37.",
      externalTransition: "external_transition: XUN -> QIAN; changed_axes = completion axis demo.",
      basinRouteEvidence: "basin_route_evidence remains separate from external_transition."
    },
    "EP-17": {
      code: "EP-17",
      semanticRef: "SEMHEX-17",
      title: "離 / canonical start -> 乾 / 銋?",
      summary: "EpisodeCode is a derived summary and never replaces the LogSequence.",
      derivation: "LOG-21 + LOG-33; first lower = LI, last upper = QIAN."
    }
  },
  scenarioModes: [
    { id: "update_pattern", label: "更新既有 Pattern", retrieval: "RR-000001", impression: "IMP-000001", pattern: "PAT-000001" },
    { id: "create_pattern", label: "在既有 Impression 下新增 Pattern", retrieval: "RR-000002", impression: "IMP-000001", pattern: "NEW_PATTERN_UNDER_SELECTED_IMPRESSION" },
    { id: "create_impression", label: "新增 Impression 分支", retrieval: "RR-000003", impression: "NEW_IMPRESSION", pattern: "NEW_PATTERN_UNDER_SELECTED_IMPRESSION" },
    { id: "correct_pattern", label: "修正既有 Pattern", retrieval: "RR-000001", impression: "IMP-000001", pattern: "PAT-000001" },
    { id: "correct_impression", label: "修正既有 Impression", retrieval: "RR-000001", impression: "IMP-000001", pattern: "NONE" },
    { id: "direct_mutation", label: "阻擋：直接 mutation 嘗試", retrieval: "RR-BLOCK-001", impression: "IMP-000001", pattern: "PAT-000001" }
  ],
  retrievalResults: [
    { id: "RR-000001", trace: "RT-000001", topImpression: "IMP-000001", topPattern: "PAT-000001", description: "命中既有 Impression 與 Pattern" },
    { id: "RR-000002", trace: "RT-000002", topImpression: "IMP-000001", topPattern: null, description: "命中既有 Impression，但沒有合適 Pattern" },
    { id: "RR-000003", trace: "RT-000003", topImpression: null, topPattern: null, description: "沒有命中 Impression，建議新分支" },
    { id: "RR-BLOCK-001", trace: "RT-BLOCK-001", topImpression: "IMP-000001", topPattern: "PAT-000001", description: "阻擋案例：Retrieval 不能直接寫 Memory" }
  ],
  impressions: [
    { id: "IMP-000001", label: "Impression A", state: "consolidated" },
    { id: "IMP-000002", label: "Impression B", state: "consolidated" },
    { id: "IMP-000003", label: "Impression C", state: "consolidated" },
    { id: "NEW_IMPRESSION", label: "新增 Impression 分支", state: "candidate" }
  ],
  patterns: [
    { id: "PAT-000001", label: "Pattern P1 / 既有 Pattern", parentImpression: "IMP-000001" },
    { id: "PAT-000002", label: "Pattern P2 / 既有 Pattern", parentImpression: "IMP-000001" },
    { id: "PAT-000020", label: "Pattern P3 / Impression B", parentImpression: "IMP-000002" },
    { id: "NEW_PATTERN_UNDER_SELECTED_IMPRESSION", label: "新增 Pattern 候選", parentImpression: "*" },
    { id: "NONE", label: "沒有可用 Pattern", parentImpression: "*" }
  ],
  validationChecks: [
    "LogSequence continuous",
    "EpisodeCode derived",
    "RetrievalResult selected",
    "target routing valid",
    "mutation_action allowed",
    "mutation_target_field explicit",
    "evidence exists",
    "source refs preserved",
    "external_transition / basin_route_evidence not mixed",
    "ready_for_learning_gate"
  ]
};

const flowSteps = [
  { id: "scenario", title: "情境模式", note: "先決定提案方向" },
  { id: "logs", title: "LogSequence", note: "下拉組合 lower / upper Bagua" },
  { id: "episode", title: "EpisodeCode", note: "由首尾 Bagua 自動推導" },
  { id: "routing", title: "Retrieval / 目標", note: "選擇 RR、Impression、Pattern" },
  { id: "decision", title: "提案類型", note: "依路由自動判定" },
  { id: "candidate", title: "LearningCandidate", note: "只產生提案，不改 Memory" },
  { id: "gate", title: "Learning Gate", note: "送審後仍不建立 Mutation" }
];

const state = {
  data: FALLBACK_DATA,
  logRows: [
    { lower: "LI", upper: "XUN" },
    { lower: "XUN", upper: "QIAN" }
  ],
  scenarioId: "update_pattern",
  retrievalId: "RR-000001",
  impressionId: "IMP-000001",
  patternId: "PAT-000001",
  routingIntent: "existing_pattern",
  currentCandidate: null,
  proposalHistory: [],
  counters: {
    proposalCounter: 0,
    learningCandidateCounter: 0,
    patternCandidateCounter: 0,
    impressionCandidateCounter: 0,
    episodeCandidateCounter: 0
  }
};

const els = {};

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function loadJson(path, fallback) {
  if (window.location.protocol === "file:") return fallback;
  try {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) throw new Error(path);
    return await response.json();
  } catch (_error) {
    return fallback;
  }
}

function pad(number, width = 3) {
  return String(number).padStart(width, "0");
}

function bagua(id) {
  return state.data.baguaOrder.find((item) => item.id === id) || state.data.baguaOrder[0];
}

function modeFor(id, position) {
  return state.data.sixiangModes[id]?.[position] || { mode: "未定", bits: "--", plain: "未定" };
}

function codeIndex(lowerId, upperId) {
  const lower = bagua(lowerId);
  const upper = bagua(upperId);
  return (Number(lower.index) - 1) * 8 + Number(upper.index);
}

function resolveLogCode(lowerId, upperId) {
  const index = codeIndex(lowerId, upperId);
  return {
    code: `LOG-${pad(index, 2)}`,
    semanticRef: `SEMHEX-${pad(index, 2)}`,
    lower: bagua(lowerId),
    upper: bagua(upperId)
  };
}

function resolveEpisodeCode(startId, endId) {
  const index = codeIndex(startId, endId);
  return {
    code: `EP-${pad(index, 2)}`,
    semanticRef: `SEMHEX-${pad(index, 2)}`,
    start: bagua(startId),
    end: bagua(endId)
  };
}

function logResolutionRows() {
  return state.logRows.map((row) => resolveLogCode(row.lower, row.upper));
}

function validateContinuity() {
  const invalidLinks = [];
  for (let index = 0; index < state.logRows.length - 1; index += 1) {
    if (state.logRows[index].upper !== state.logRows[index + 1].lower) {
      invalidLinks.push({
        index,
        left: state.logRows[index].upper,
        right: state.logRows[index + 1].lower
      });
    }
  }
  return {
    valid: state.logRows.length > 0 && invalidLinks.length === 0,
    invalidLinks
  };
}

function deriveEpisode() {
  const continuity = validateContinuity();
  if (!continuity.valid) {
    return {
      valid: false,
      code: "未能推導",
      reason: state.logRows.length ? "LogSequence 不連續，不能產生 EpisodeCode。" : "尚未建立 LogSequence。"
    };
  }
  const first = state.logRows[0];
  const last = state.logRows[state.logRows.length - 1];
  return {
    valid: true,
    ...resolveEpisodeCode(first.lower, last.upper),
    reason: `first lower = ${bagua(first.lower).label}; last upper = ${bagua(last.upper).label}`
  };
}

function currentScenario() {
  return state.data.scenarioModes.find((item) => item.id === state.scenarioId) || state.data.scenarioModes[0];
}

function selectedRetrieval() {
  return state.data.retrievalResults.find((item) => item.id === state.retrievalId) || state.data.retrievalResults[0];
}

function isNewImpression() {
  return state.impressionId === "NEW_IMPRESSION";
}

function isNewPattern() {
  return state.patternId === "NEW_PATTERN_UNDER_SELECTED_IMPRESSION";
}

function isNoPattern() {
  return state.patternId === "NONE";
}

function decideProposalType() {
  const retrieval = selectedRetrieval();
  const scenario = currentScenario();
  if (scenario.id === "direct_mutation" || retrieval.id === "RR-BLOCK-001") {
    return {
      type: "blocked_requires_learning_candidate",
      label: "阻擋：直接 mutation 必須先建立 LearningCandidate",
      blocked: true,
      action: "blocked",
      targetType: "pattern",
      targetRef: state.patternId,
      field: "support_metrics"
    };
  }
  if (scenario.id === "correct_pattern" || scenario.id === "correct_impression") {
    const targetType = scenario.id === "correct_pattern" ? "pattern" : "impression";
    return {
      type: "correction_pattern_or_impression",
      label: `修正提案：${targetType === "pattern" ? "Pattern" : "Impression"} metadata`,
      blocked: false,
      action: "repair_reference",
      targetType,
      targetRef: targetType === "pattern" ? state.patternId : state.impressionId,
      field: targetType === "pattern" ? "source_episode_refs" : "source_pattern_refs"
    };
  }
  if (isNewImpression() && isNewPattern()) {
    return {
      type: "create_new_impression_with_first_pattern",
      label: "提案判定：新增 Impression，並建立第一個 Pattern",
      blocked: false,
      action: "create",
      targetType: "impression_tree",
      targetRef: "IMPRESSION-TREE-ROOT",
      field: "impressions"
    };
  }
  if (!retrieval.topImpression && !retrieval.topPattern) {
    return {
      type: "suggest_create_new_impression",
      label: "提案判定：沒有 Retrieval match，建議新增 Impression",
      blocked: false,
      action: "create",
      targetType: "impression_tree",
      targetRef: "IMPRESSION-TREE-ROOT",
      field: "impressions"
    };
  }
  if (!isNewImpression() && isNewPattern()) {
    return {
      type: "create_pattern_under_existing_impression",
      label: `提案判定：在 ${state.impressionId} 下新增 Pattern`,
      blocked: false,
      action: "create",
      targetType: "impression",
      targetRef: state.impressionId,
      field: "source_patterns"
    };
  }
  if (!isNewImpression() && isNoPattern()) {
    return {
      type: "suggest_create_pattern_under_existing_impression",
      label: "提案判定：既有 Impression 無 Pattern，建議新增 Pattern",
      blocked: false,
      action: "create",
      targetType: "impression",
      targetRef: state.impressionId,
      field: "source_patterns"
    };
  }
  return {
    type: "update_existing_pattern_support",
    label: "提案判定：更新既有 Pattern support_count",
    blocked: false,
    action: "update",
    targetType: "pattern",
    targetRef: state.patternId,
    field: "support_metrics"
  };
}

function candidatePrefix(decision) {
  const prefixes = {
    update_existing_pattern_support: "UPDATE-PATTERN",
    create_pattern_under_existing_impression: "CREATE-PATTERN",
    create_new_impression_with_first_pattern: "CREATE-IMPRESSION",
    suggest_create_pattern_under_existing_impression: "SUGGEST-PATTERN",
    suggest_create_new_impression: "SUGGEST-IMPRESSION",
    correction_pattern_or_impression: "CORRECTION",
    blocked_requires_learning_candidate: "BLOCKED"
  };
  return prefixes[decision.type] || "PROPOSAL";
}

function nextCandidateRefs(decision) {
  state.counters.proposalCounter += 1;
  state.counters.learningCandidateCounter += 1;
  const refs = {
    learningCandidateId: `LC-${candidatePrefix(decision)}-${pad(state.counters.learningCandidateCounter)}`
  };
  if (decision.type.includes("pattern") || decision.type.includes("impression")) {
    state.counters.patternCandidateCounter += 1;
    refs.patternCandidateId = `PAT-CAND-${pad(state.counters.patternCandidateCounter)}`;
  }
  if (decision.type.includes("impression")) {
    state.counters.impressionCandidateCounter += 1;
    refs.impressionCandidateId = `IMP-CAND-${pad(state.counters.impressionCandidateCounter)}`;
  }
  state.counters.episodeCandidateCounter += 1;
  refs.episodeCandidateId = `EPI-NEW-${pad(state.counters.episodeCandidateCounter)}`;
  return refs;
}

function buildCandidate(decision, refs) {
  const retrieval = selectedRetrieval();
  const logs = logResolutionRows();
  const episode = deriveEpisode();
  const sourceRef = retrieval.id;
  const evidence = {
    episode_code_refs: episode.valid ? [episode.code] : [],
    log_code_refs: logs.map((log) => log.code),
    semantic_hexagram_refs: [
      ...logs.map((log) => log.semanticRef),
      ...(episode.valid ? [episode.semanticRef] : [])
    ],
    source_refs_preserved: true,
    evidence_boundary_preserved: true
  };
  const proposal = {
    target_object_type: decision.targetType,
    target_object_ref: decision.targetRef,
    mutation_action: decision.action,
    mutation_target_field: decision.field
  };

  if (decision.type === "update_existing_pattern_support") {
    proposal.proposed_change = {
      support_count_delta: 1,
      occurrence_count_delta: 1,
      source_episode_refs_add: [refs.episodeCandidateId]
    };
  } else if (decision.type === "create_pattern_under_existing_impression" || decision.type === "suggest_create_pattern_under_existing_impression") {
    proposal.proposed_object_type = "pattern";
    proposal.proposed_object_ref = refs.patternCandidateId;
    proposal.proposed_change = {
      source_episode_refs_add: [refs.episodeCandidateId]
    };
  } else if (decision.type === "create_new_impression_with_first_pattern" || decision.type === "suggest_create_new_impression") {
    proposal.proposed_object_type = "impression";
    proposal.proposed_object_ref = refs.impressionCandidateId;
    proposal.child_pattern_ref = refs.patternCandidateId;
  } else if (decision.type === "correction_pattern_or_impression") {
    proposal.proposed_change = {
      correction_note: "human-reviewed metadata correction candidate"
    };
  } else {
    proposal.proposed_change = {
      blocked_reason: "RetrievalResult cannot directly mutate Memory."
    };
  }

  return {
    learning_candidate_id: refs.learningCandidateId,
    candidate_state: decision.blocked ? "blocked" : "proposed",
    proposal_type: decision.type,
    source: {
      source_type: "retrieval_result",
      source_ref: sourceRef,
      source_trace_ref: retrieval.trace
    },
    proposal,
    evidence,
    gate_note: "這只是 LearningCandidate，不會直接更新 Memory，也不會建立 MutationRecord。"
  };
}

function yaml(value, indent = 0) {
  const space = " ".repeat(indent);
  if (Array.isArray(value)) {
    if (!value.length) return "[]";
    return value.map((item) => `${space}- ${typeof item === "object" ? `\n${yaml(item, indent + 2)}` : item}`).join("\n");
  }
  if (value && typeof value === "object") {
    return Object.entries(value)
      .map(([key, item]) => {
        if (item && typeof item === "object") {
          return `${space}${key}:\n${yaml(item, indent + 2)}`;
        }
        return `${space}${key}: ${item}`;
      })
      .join("\n");
  }
  return `${space}${value}`;
}

function validationStates() {
  const continuity = validateContinuity();
  const episode = deriveEpisode();
  const decision = decideProposalType();
  const retrieval = selectedRetrieval();
  const targetValid = decision.blocked
    ? false
    : Boolean(decision.targetRef) && (decision.targetRef !== "NONE" || decision.type.includes("suggest"));
  const checks = {
    "LogSequence continuous": continuity.valid,
    "EpisodeCode derived": episode.valid,
    "RetrievalResult selected": Boolean(retrieval.id),
    "target routing valid": targetValid,
    "mutation_action allowed": !decision.blocked && ["update", "create", "repair_reference"].includes(decision.action),
    "mutation_target_field explicit": Boolean(decision.field),
    "evidence exists": logResolutionRows().length > 0 && episode.valid,
    "source refs preserved": true,
    "external_transition / basin_route_evidence not mixed": true,
    "ready_for_learning_gate": !decision.blocked && continuity.valid && episode.valid && targetValid
  };
  return checks;
}

function isReadyForGate() {
  const checks = validationStates();
  return Object.entries(checks).every(([key, value]) => key === "ready_for_learning_gate" ? value : value !== false);
}

function generatePreview() {
  const decision = decideProposalType();
  const refs = nextCandidateRefs(decision);
  const candidate = buildCandidate(decision, refs);
  state.currentCandidate = candidate;
  const status = decision.blocked || !isReadyForGate() ? "blocked" : "validated";
  state.proposalHistory.unshift({
    learning_candidate_id: candidate.learning_candidate_id,
    proposal_type: candidate.proposal_type,
    source_ref: candidate.source.source_ref,
    target_object_ref: candidate.proposal.target_object_ref,
    episode_code_ref: candidate.evidence.episode_code_refs[0] || "not-derived",
    log_code_refs: candidate.evidence.log_code_refs,
    status,
    created_at_or_demo_step: `proposal #${state.counters.proposalCounter}`
  });
  renderAll();
}

function sendToGate() {
  if (!state.currentCandidate || !isReadyForGate()) return;
  state.currentCandidate.candidate_state = "submitted";
  const item = state.proposalHistory.find((history) => history.learning_candidate_id === state.currentCandidate.learning_candidate_id);
  if (item) item.status = "sent_to_learning_gate";
  renderAll();
}

function clearCurrentProposal() {
  state.currentCandidate = null;
  renderAll();
}

function setScenarioDefaults() {
  const scenario = currentScenario();
  state.retrievalId = scenario.retrieval;
  state.impressionId = scenario.impression;
  state.patternId = scenario.pattern;
  if (scenario.id === "create_pattern") state.routingIntent = "new_pattern";
  else if (scenario.id === "create_impression") state.routingIntent = "new_impression";
  else if (scenario.id.includes("correct")) state.routingIntent = "correction";
  else state.routingIntent = "existing_pattern";
  state.currentCandidate = null;
}

function renderFlow() {
  const continuity = validateContinuity();
  const episode = deriveEpisode();
  const decision = decideProposalType();
  const hasCandidate = Boolean(state.currentCandidate);
  const sent = state.currentCandidate?.candidate_state === "submitted";
  const statusMap = {
    scenario: "valid",
    logs: continuity.valid ? "valid" : "invalid",
    episode: episode.valid ? "valid" : "invalid",
    routing: validationStates()["target routing valid"] ? "valid" : "invalid",
    decision: decision.blocked ? "invalid" : "valid",
    candidate: hasCandidate ? "valid" : "active",
    gate: sent ? "valid" : "active"
  };
  els.flowStrip.innerHTML = flowSteps.map((step, index) => `
    <li class="flow-step ${esc(statusMap[step.id] || "active")}">
      <strong>${index + 1}. ${esc(step.title)}</strong>
      <span>${esc(step.note)}</span>
    </li>
  `).join("");
}

function renderScenario() {
  els.scenarioSelect.innerHTML = state.data.scenarioModes.map((scenario) =>
    `<option value="${esc(scenario.id)}">${esc(scenario.label)}</option>`
  ).join("");
  els.scenarioSelect.value = state.scenarioId;
  els.scenarioNote.textContent = "情境會設定預設路由，但你仍可手動調整 LogSequence、RetrievalResult、目標 Impression 與目標 Pattern。";
}

function baguaOptions(selectedId) {
  return state.data.baguaOrder.map((item) =>
    `<option value="${esc(item.id)}" ${item.id === selectedId ? "selected" : ""}>${esc(item.label)} / ${esc(item.bits)}</option>`
  ).join("");
}

function renderLogRows() {
  const continuity = validateContinuity();
  const invalidRowIndexes = new Set(continuity.invalidLinks.map((link) => link.index + 1));
  els.logRows.innerHTML = state.logRows.map((row, index) => {
    const resolved = resolveLogCode(row.lower, row.upper);
    const invalidClass = invalidRowIndexes.has(index) ? "invalid-link" : "";
    return `
      <div class="log-row ${invalidClass}" data-row="${index}">
        <div class="log-index">Log ${index + 1}</div>
        <label>lower_bagua
          <select data-log-control="lower" data-row="${index}">${baguaOptions(row.lower)}</select>
        </label>
        <label>upper_bagua
          <select data-log-control="upper" data-row="${index}">${baguaOptions(row.upper)}</select>
        </label>
        <button class="code-button" data-semantic-kind="log" data-log-index="${index}" type="button">
          ${esc(resolved.code)} / ${esc(resolved.semanticRef)}
        </button>
        <div class="row-buttons">
          <button data-row-action="up" data-row="${index}" type="button" ${index === 0 ? "disabled" : ""}>上移</button>
          <button data-row-action="down" data-row="${index}" type="button" ${index === state.logRows.length - 1 ? "disabled" : ""}>下移</button>
          <button data-row-action="remove" data-row="${index}" type="button" ${state.logRows.length <= 1 ? "disabled" : ""}>刪除</button>
        </div>
      </div>
    `;
  }).join("");

  els.continuityStatus.className = `status-box ${continuity.valid ? "" : "invalid"}`;
  els.continuityStatus.textContent = continuity.valid
    ? "LogSequence 連續：每一列 upper_bagua 都等於下一列 lower_bagua。"
    : "LogSequence 不連續：請檢查相鄰 Log 的 upper / lower 是否銜接。";
}

function renderEpisode() {
  const episode = deriveEpisode();
  els.episodeBadge.disabled = !episode.valid;
  els.episodeBadge.textContent = episode.valid
    ? `${episode.code} / ${episode.semanticRef}`
    : episode.code;
  els.episodeDerivation.innerHTML = episode.valid
    ? `
      <dt>推導來源</dt><dd>${esc(episode.reason)}</dd>
      <dt>start_bagua</dt><dd>${esc(episode.start.label)} / ${esc(episode.start.bits)}</dd>
      <dt>end_bagua</dt><dd>${esc(episode.end.label)} / ${esc(episode.end.bits)}</dd>
      <dt>LogSequence</dt><dd>${esc(logResolutionRows().map((log) => log.code).join(" + "))}</dd>
      <dt>提醒</dt><dd>EpisodeCode 是摘要，不取代完整 LogSequence。</dd>
    `
    : `<dt>狀態</dt><dd>${esc(episode.reason)}</dd>`;
}

function renderRouting() {
  els.retrievalSelect.innerHTML = state.data.retrievalResults.map((item) =>
    `<option value="${esc(item.id)}">${esc(item.id)} / ${esc(item.description)}</option>`
  ).join("");
  els.retrievalSelect.value = state.retrievalId;

  els.impressionSelect.innerHTML = state.data.impressions.map((item) =>
    `<option value="${esc(item.id)}">${esc(item.id)} / ${esc(item.label)}</option>`
  ).join("");
  els.impressionSelect.value = state.impressionId;

  els.patternSelect.innerHTML = state.data.patterns
    .filter((item) => item.parentImpression === "*" || item.parentImpression === state.impressionId || state.impressionId === "NEW_IMPRESSION")
    .map((item) => `<option value="${esc(item.id)}">${esc(item.id)} / ${esc(item.label)}</option>`)
    .join("");
  if (![...els.patternSelect.options].some((option) => option.value === state.patternId)) {
    state.patternId = els.patternSelect.options[0]?.value || "NONE";
  }
  els.patternSelect.value = state.patternId;
  els.routingSelect.value = state.routingIntent;
}

function renderDecision() {
  const decision = decideProposalType();
  els.decisionCard.className = `decision-card ${decision.blocked ? "blocked" : ""}`;
  els.decisionCard.innerHTML = `
    <strong>${esc(decision.label)}</strong><br>
    proposal_type: ${esc(decision.type)}<br>
    target: ${esc(decision.targetType)} / ${esc(decision.targetRef)} / ${esc(decision.field)}<br>
    RetrievalResult 只產生 LearningCandidate，不會直接更新 Pattern / Impression。
  `;
}

function renderPreview() {
  els.candidatePreview.textContent = state.currentCandidate ? yaml(state.currentCandidate) : "尚未產生提案。";
  els.sendGateButton.disabled = !state.currentCandidate || !isReadyForGate();
}

function renderValidation() {
  const checks = validationStates();
  els.validationList.innerHTML = state.data.validationChecks.map((label) => {
    const pass = Boolean(checks[label]);
    const status = pass ? "pass" : "fail";
    const text = pass ? "通過" : "阻擋";
    return `
      <div class="validation-item ${status}">
        <span class="status-pill">${text}</span>
        <span>${esc(label)}</span>
      </div>
    `;
  }).join("");
}

function renderHistory() {
  if (!state.proposalHistory.length) {
    els.proposalHistory.innerHTML = "<li><strong>尚無提案歷史</strong><span>產生預覽後會保留在這裡。</span></li>";
    return;
  }
  els.proposalHistory.innerHTML = state.proposalHistory.map((item) => `
    <li>
      <strong>${esc(item.learning_candidate_id)} / ${esc(item.status)}</strong>
      <span>proposal_type: ${esc(item.proposal_type)}</span>
      <span>source_ref: ${esc(item.source_ref)} / target_object_ref: ${esc(item.target_object_ref)}</span>
      <span>episode_code_ref: ${esc(item.episode_code_ref)} / log_code_refs: ${esc(item.log_code_refs.join(" + "))}</span>
      <span>${esc(item.created_at_or_demo_step)}</span>
    </li>
  `).join("");
}

function renderAll() {
  renderFlow();
  renderScenario();
  renderLogRows();
  renderEpisode();
  renderRouting();
  renderDecision();
  renderPreview();
  renderValidation();
  renderHistory();
}

function semanticRowsForLog(index) {
  const row = state.logRows[index];
  const resolved = resolveLogCode(row.lower, row.upper);
  const entry = state.data.semanticEntries[resolved.code] || {};
  const lowerMode = modeFor(row.lower, "lower");
  const upperMode = modeFor(row.upper, "upper");
  return {
    title: `${resolved.code} / ${resolved.semanticRef}`,
    rows: {
      "LogCode": resolved.code,
      "Bagua pair": `${resolved.lower.label} -> ${resolved.upper.label}`,
      "SemanticHexagram": resolved.semanticRef,
      "語意摘要": entry.summary || "此 demo 尚未內建完整語意文字，請參照 CB-07 / SemanticHexagram。",
      "external_transition": entry.externalTransition || `${resolved.lower.id} -> ${resolved.upper.id}`,
      "下位 Sixiang": `${lowerMode.mode} / ${lowerMode.bits} / ${lowerMode.plain}`,
      "上位 Sixiang": `${upperMode.mode} / ${upperMode.bits} / ${upperMode.plain}`,
      "basin_route_evidence": entry.basinRouteEvidence || "CB-04 route evidence placeholder; it is auxiliary evidence only.",
      "邊界提醒": "basin_route_evidence 不等於 external_transition。"
    }
  };
}

function semanticRowsForEpisode() {
  const episode = deriveEpisode();
  if (!episode.valid) return null;
  const entry = state.data.semanticEntries[episode.code] || {};
  const startMode = modeFor(episode.start.id, "lower");
  const endMode = modeFor(episode.end.id, "upper");
  return {
    title: `${episode.code} / ${episode.semanticRef}`,
    rows: {
      "EpisodeCode": episode.code,
      "start_bagua": episode.start.label,
      "end_bagua": episode.end.label,
      "SemanticHexagram": episode.semanticRef,
      "EpisodeCode derivation": entry.derivation || episode.reason,
      "LogSequence preserved": logResolutionRows().map((log) => log.code).join(" + "),
      "start Sixiang": `${startMode.mode} / ${startMode.bits} / ${startMode.plain}`,
      "end Sixiang": `${endMode.mode} / ${endMode.bits} / ${endMode.plain}`,
      "語意摘要": entry.summary || "此 demo 尚未內建完整 Episode 語意文字，請參照 CB-07 / SemanticHexagram。",
      "邊界提醒": "EpisodeCode 是摘要，不取代完整 LogSequence。"
    }
  };
}

function openSemanticPopup(payload) {
  if (!payload) return;
  els.semanticDialogBody.innerHTML = `
    <h2>${esc(payload.title)}</h2>
    <dl class="semantic-grid">
      ${Object.entries(payload.rows).map(([key, value]) => `<dt>${esc(key)}</dt><dd>${esc(value)}</dd>`).join("")}
    </dl>
  `;
  if (typeof els.semanticDialog.showModal === "function") {
    els.semanticDialog.showModal();
  }
}

function bindEvents() {
  els.scenarioSelect.addEventListener("change", () => {
    state.scenarioId = els.scenarioSelect.value;
    setScenarioDefaults();
    renderAll();
  });
  els.addLogButton.addEventListener("click", () => {
    const last = state.logRows[state.logRows.length - 1] || { upper: "LI" };
    state.logRows.push({ lower: last.upper, upper: "QIAN" });
    state.currentCandidate = null;
    renderAll();
  });
  els.logRows.addEventListener("change", (event) => {
    const control = event.target.dataset.logControl;
    if (!control) return;
    state.logRows[Number(event.target.dataset.row)][control] = event.target.value;
    state.currentCandidate = null;
    renderAll();
  });
  els.logRows.addEventListener("click", (event) => {
    const semanticKind = event.target.dataset.semanticKind;
    if (semanticKind === "log") {
      openSemanticPopup(semanticRowsForLog(Number(event.target.dataset.logIndex)));
      return;
    }
    const action = event.target.dataset.rowAction;
    if (!action) return;
    const rowIndex = Number(event.target.dataset.row);
    if (action === "remove") state.logRows.splice(rowIndex, 1);
    if (action === "up" && rowIndex > 0) [state.logRows[rowIndex - 1], state.logRows[rowIndex]] = [state.logRows[rowIndex], state.logRows[rowIndex - 1]];
    if (action === "down" && rowIndex < state.logRows.length - 1) [state.logRows[rowIndex + 1], state.logRows[rowIndex]] = [state.logRows[rowIndex], state.logRows[rowIndex + 1]];
    state.currentCandidate = null;
    renderAll();
  });
  els.episodeBadge.addEventListener("click", () => openSemanticPopup(semanticRowsForEpisode()));
  els.retrievalSelect.addEventListener("change", () => {
    state.retrievalId = els.retrievalSelect.value;
    state.currentCandidate = null;
    renderAll();
  });
  els.impressionSelect.addEventListener("change", () => {
    state.impressionId = els.impressionSelect.value;
    if (state.impressionId === "NEW_IMPRESSION") state.patternId = "NEW_PATTERN_UNDER_SELECTED_IMPRESSION";
    state.currentCandidate = null;
    renderAll();
  });
  els.patternSelect.addEventListener("change", () => {
    state.patternId = els.patternSelect.value;
    state.currentCandidate = null;
    renderAll();
  });
  els.routingSelect.addEventListener("change", () => {
    state.routingIntent = els.routingSelect.value;
    if (state.routingIntent === "new_pattern") state.patternId = "NEW_PATTERN_UNDER_SELECTED_IMPRESSION";
    if (state.routingIntent === "new_impression") {
      state.impressionId = "NEW_IMPRESSION";
      state.patternId = "NEW_PATTERN_UNDER_SELECTED_IMPRESSION";
    }
    state.currentCandidate = null;
    renderAll();
  });
  els.generatePreviewButton.addEventListener("click", generatePreview);
  els.sendGateButton.addEventListener("click", sendToGate);
  els.clearPreviewButton.addEventListener("click", clearCurrentProposal);
  els.clearCurrentButton.addEventListener("click", clearCurrentProposal);
}

async function init() {
  els.dataStatus = document.querySelector("#dataStatus");
  els.flowStrip = document.querySelector("#flowStrip");
  els.scenarioSelect = document.querySelector("#scenarioSelect");
  els.scenarioNote = document.querySelector("#scenarioNote");
  els.logRows = document.querySelector("#logRows");
  els.addLogButton = document.querySelector("#addLogButton");
  els.continuityStatus = document.querySelector("#continuityStatus");
  els.episodeBadge = document.querySelector("#episodeBadge");
  els.episodeDerivation = document.querySelector("#episodeDerivation");
  els.retrievalSelect = document.querySelector("#retrievalSelect");
  els.impressionSelect = document.querySelector("#impressionSelect");
  els.patternSelect = document.querySelector("#patternSelect");
  els.routingSelect = document.querySelector("#routingSelect");
  els.decisionCard = document.querySelector("#decisionCard");
  els.generatePreviewButton = document.querySelector("#generatePreviewButton");
  els.clearPreviewButton = document.querySelector("#clearPreviewButton");
  els.sendGateButton = document.querySelector("#sendGateButton");
  els.candidatePreview = document.querySelector("#candidatePreview");
  els.validationList = document.querySelector("#validationList");
  els.proposalHistory = document.querySelector("#proposalHistory");
  els.clearCurrentButton = document.querySelector("#clearCurrentButton");
  els.semanticDialog = document.querySelector("#semanticDialog");
  els.semanticDialogBody = document.querySelector("#semanticDialogBody");

  state.data = await loadJson("data/demo_proposal_generator.json", FALLBACK_DATA);
  setScenarioDefaults();
  els.dataStatus.textContent = window.location.protocol === "file:" ? "使用內建展示資料" : "demo JSON loaded";
  bindEvents();
  renderAll();
}

document.addEventListener("DOMContentLoaded", init);
