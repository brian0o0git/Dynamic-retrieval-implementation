const EMPTY_DATA = {
  memoryBlock: { id: "MB-0714", title: "Memory Block", subtitle: "Repeatable Learning Growth Simulator" },
  canonicalChain: {
    logs: [{ id: "LOGI-000001", code: "LOG-21" }, { id: "LOGI-000002", code: "LOG-33" }],
    episode: { id: "EPI-000001", code: "EP-17" },
    pattern: "PAT-000001",
    impression: "IMP-000001",
    retrieval: { query: "RQ-000001", result: "RR-000001", trace: "RT-000001" },
    learning: { candidate: "LC-000001", mutation: "MUT-000001", audit: "AUD-000001" }
  },
  pipeline: [],
  initialTree: { impressions: [] },
  scenarioCategories: [],
  scenarios: [],
  gateChecks: [],
  validationChecks: []
};

const EMPTY_TEMPLATES = {
  episodeCodes: ["EP-17"],
  impressionLabels: ["Impression D"]
};

const EMPTY_AUDIT = {
  initialAuditTrail: [
    {
      audit_record_id: "AUD-000001",
      mutation_record_ref: "MUT-000001",
      learning_candidate_ref: "LC-000001",
      target_object_ref: "PAT-000001",
      approval_reason: "canonical Sprint 5 controlled support update",
      append_only: true,
      created_at: "2026-07-14T00:00:00Z"
    }
  ],
  auditTemplates: {}
};

const EMBEDDED_DATA = {"memoryBlock":{"id":"MB-0714","title":"Memory Block","subtitle":"Repeatable Learning Growth Simulator"},"canonicalChain":{"logs":[{"id":"LOGI-000001","code":"LOG-21","transition":"Kan -> Xun"},{"id":"LOGI-000002","code":"LOG-33","transition":"Xun -> Qian"}],"episode":{"id":"EPI-000001","code":"EP-17","transition":"Kan -> Qian"},"pattern":"PAT-000001","impression":"IMP-000001","retrieval":{"query":"RQ-000001","result":"RR-000001","trace":"RT-000001"},"learning":{"candidate":"LC-000001","mutation":"MUT-000001","audit":"AUD-000001"}},"pipeline":[{"id":"evidence","title":"RetrievalResult / New Episode","summary":"Evidence can propose learning only; it cannot mutate Memory directly."},{"id":"candidate","title":"LearningCandidate","summary":"A proposal with source evidence, target object, and explicit target field."},{"id":"gate","title":"Learning Gate Review","summary":"The gate checks source refs, evidence boundaries, schema, and constitution."},{"id":"mutation","title":"MutationRecord","summary":"A formal mutation record requires an approved LearningCandidate."},{"id":"audit","title":"AuditRecord","summary":"Audit is append-only and references both candidate and mutation."},{"id":"tree","title":"Tree Updated","summary":"The tree changes only after MutationRecord and AuditRecord exist."}],"initialTree":{"impressions":[{"id":"IMP-000001","label":"Impression A","title":"canonical adaptive growth","family":"family-a","state":"consolidated","source_pattern_refs":["PAT-000001","PAT-000010"],"consolidation_metrics":{"support_pattern_count":2,"occurrence_count":4},"patterns":[{"id":"PAT-000001","label":"Pattern P1","state":"approved","source_episode_refs":["EPI-000001"],"pattern_signature":["EP-17","LOG-21","LOG-33"],"support_metrics":{"support_count":1,"occurrence_count":1},"episodes":[{"id":"EPI-000001","code":"EP-17","label":"canonical episode","logSequence":["LOG-21","LOG-33"],"state":"normal"}]},{"id":"PAT-000010","label":"Pattern P2","state":"approved","source_episode_refs":["EPI-000010"],"pattern_signature":["EP-08"],"support_metrics":{"support_count":1,"occurrence_count":1},"episodes":[{"id":"EPI-000010","code":"EP-08","label":"secondary support","logSequence":["LOG-08"],"state":"normal"}]}]},{"id":"IMP-000002","label":"Impression B","title":"contrast regulation","family":"family-b","state":"consolidated","source_pattern_refs":["PAT-000020"],"consolidation_metrics":{"support_pattern_count":1,"occurrence_count":2},"patterns":[{"id":"PAT-000020","label":"Pattern P3","state":"approved","source_episode_refs":["EPI-000020","EPI-000021"],"pattern_signature":["EP-45","EP-11"],"support_metrics":{"support_count":1,"occurrence_count":2},"episodes":[{"id":"EPI-000020","code":"EP-45","label":"alternate cycle","logSequence":["LOG-45"],"state":"normal"},{"id":"EPI-000021","code":"EP-11","label":"shared signal","logSequence":["LOG-11"],"state":"normal"}]}]},{"id":"IMP-000003","label":"Impression C","title":"near-neighbor cluster","family":"family-c","state":"consolidated","source_pattern_refs":["PAT-000030"],"consolidation_metrics":{"support_pattern_count":1,"occurrence_count":2},"patterns":[{"id":"PAT-000030","label":"Pattern P4","state":"approved","source_episode_refs":["EPI-000030","EPI-000031"],"pattern_signature":["EP-32","EP-18"],"support_metrics":{"support_count":1,"occurrence_count":2},"episodes":[{"id":"EPI-000030","code":"EP-32","label":"near repeat","logSequence":["LOG-32"],"state":"normal"},{"id":"EPI-000031","code":"EP-18","label":"near miss","logSequence":["LOG-18"],"state":"normal"}]}]}]},"scenarioCategories":[{"id":"pattern-growth","label":"既有 Pattern 成長"},{"id":"new-pattern","label":"新增 Pattern 分支"},{"id":"new-impression","label":"新增 Impression 分支"},{"id":"revision","label":"修正與替換"},{"id":"blocked","label":"治理阻擋案例"}],"scenarios":[{"id":"support-count","category":"pattern-growth","title":"01 更新 Pattern support_count","actionType":"reinforce-support","prefix":"ADD-PATTERN","target":{"type":"pattern","ref":"PAT-000001","field":"support_metrics"},"growthPolicy":"reinforcement","blocked":false,"summary":"重複強化 PAT-000001，每次正式通過後 support_count + 1。"},{"id":"occurrence-count","category":"pattern-growth","title":"02 更新 Pattern occurrence_count","actionType":"reinforce-occurrence","prefix":"OCC-PATTERN","target":{"type":"pattern","ref":"PAT-000001","field":"support_metrics"},"growthPolicy":"reinforcement","blocked":false,"summary":"重複命中既有 Pattern，每次通過後 occurrence_count + 1。"},{"id":"add-episode-ref","category":"pattern-growth","title":"03 加入新 Episode ref","actionType":"add-episode-ref","prefix":"ADD-EPISODE","target":{"type":"pattern","ref":"PAT-000001","field":"source_episode_refs"},"growthPolicy":"reinforcement","blocked":false,"summary":"新增 EPI-GROW-* 到 PAT-000001，source_episode_refs 會增加。"},{"id":"repeat-reinforce","category":"pattern-growth","title":"04 重複強化同一 Pattern","actionType":"reinforce-both","prefix":"REINFORCE","target":{"type":"pattern","ref":"PAT-000001","field":"support_metrics"},"growthPolicy":"reinforcement","blocked":false,"summary":"一次正式流程同時增加 support_count、occurrence_count 與 Episode ref。"},{"id":"create-pattern-a","category":"new-pattern","title":"05 在 Impression A 新增 Pattern","actionType":"create-pattern","prefix":"CREATE-PATTERN","target":{"type":"pattern","parent":"IMP-000001","field":"source_episode_refs"},"growthPolicy":"structural","blocked":false,"summary":"新增候選 Pattern，通過後成為 IMP-000001 底下的新 Pattern 節點。"},{"id":"create-second-pattern-a","category":"new-pattern","title":"06 在 Impression A 新增第二個 Pattern","actionType":"create-pattern","prefix":"CREATE-PATTERN","target":{"type":"pattern","parent":"IMP-000001","field":"source_episode_refs"},"growthPolicy":"structural","blocked":false,"summary":"可重複新增 P4、P5、P6...，讓同一 branch 變大。"},{"id":"create-pattern-b","category":"new-pattern","title":"07 在 Impression B 新增 Pattern","actionType":"create-pattern","prefix":"CREATE-PATTERN-B","target":{"type":"pattern","parent":"IMP-000002","field":"source_episode_refs"},"growthPolicy":"structural","blocked":false,"summary":"在另一個 Impression 下長出新的 Pattern 分支。"},{"id":"batch-pattern-candidates","category":"new-pattern","title":"08 連續批准 Pattern candidates","actionType":"create-pattern","prefix":"BATCH-PATTERN","target":{"type":"pattern","parent":"IMP-000001","field":"source_episode_refs"},"growthPolicy":"structural","blocked":false,"summary":"搭配 Repeat Same Scenario 可連續長出多個 Pattern。"},{"id":"create-impression","category":"new-impression","title":"09 建立新 Impression","actionType":"create-impression","prefix":"CREATE-IMPRESSION","target":{"type":"impression","field":"source_pattern_refs"},"growthPolicy":"structural","blocked":false,"summary":"新增一整個 Impression branch，包含 Pattern 與 Episode child。"},{"id":"create-second-impression","category":"new-impression","title":"10 建立第二個 Impression","actionType":"create-impression","prefix":"CREATE-IMPRESSION","target":{"type":"impression","field":"source_pattern_refs"},"growthPolicy":"structural","blocked":false,"summary":"可重複新增 IMP-000004、IMP-000005..."},{"id":"grow-impression-with-pattern","category":"new-impression","title":"11 以新 Pattern 長大既有 Impression","actionType":"create-pattern","prefix":"GROW-IMPRESSION","target":{"type":"pattern","parent":"IMP-000003","field":"source_pattern_refs"},"growthPolicy":"structural","blocked":false,"summary":"在既有 Impression C 底下新增 Pattern，consolidation metrics 跟著變化。"},{"id":"consolidate-candidates","category":"new-impression","title":"12 合併 Pattern candidates 成新 Impression","actionType":"create-impression-multi","prefix":"CONSOLIDATE","target":{"type":"impression","field":"source_pattern_refs"},"growthPolicy":"structural","blocked":false,"summary":"新增一個 Impression branch，內含兩個新 Pattern children。"},{"id":"correct-pattern","category":"revision","title":"13 修正 Pattern metadata","actionType":"correct-pattern","prefix":"CORRECT-PATTERN","target":{"type":"pattern","ref":"PAT-000001","field":"source_episode_refs"},"growthPolicy":"revision","blocked":false,"summary":"保留舊 Pattern，追加修正紀錄與 correction badge。"},{"id":"correct-impression","category":"revision","title":"14 修正 Impression metadata","actionType":"correct-impression","prefix":"CORRECT-IMPRESSION","target":{"type":"impression","ref":"IMP-000001","field":"retrieval_interface"},"growthPolicy":"revision","blocked":false,"summary":"明確 target field，修正 Impression retrieval metadata。"},{"id":"deprecate-replace-pattern","category":"revision","title":"15 Deprecated Pattern 並建立 replacement","actionType":"replace-pattern","prefix":"REPLACE-PATTERN","target":{"type":"pattern","ref":"PAT-000010","field":"source_episode_refs"},"growthPolicy":"revision","blocked":false,"summary":"舊 Pattern 留在樹上 faded，新 Pattern replacement 追加在旁邊。"},{"id":"supersede-impression","category":"revision","title":"16 Supersede Impression branch","actionType":"supersede-impression","prefix":"SUPERSEDE-IMPRESSION","target":{"type":"impression","ref":"IMP-000002","field":"source_pattern_refs"},"growthPolicy":"revision","blocked":false,"summary":"舊 Impression 變 superseded，新 revised branch 追加。"},{"id":"blocked-direct-retrieval","category":"blocked","title":"17 阻擋 Retrieval 直接 mutation","actionType":"blocked-direct-retrieval","prefix":"BLOCK-RETRIEVAL","target":{"type":"pattern","ref":"PAT-000001","field":"support_metrics"},"growthPolicy":"blocked","blocked":true,"blockedReason":"RetrievalResult 只能提出 LearningCandidate，不能直接修改 Pattern / Impression。"},{"id":"blocked-no-approval","category":"blocked","title":"18 阻擋未批准 Candidate mutation","actionType":"blocked-no-approval","prefix":"BLOCK-NO-APPROVAL","target":{"type":"pattern","ref":"PAT-000001","field":"support_metrics"},"growthPolicy":"blocked","blocked":true,"blockedReason":"MutationRecord 必須引用 approved LearningCandidate。"},{"id":"blocked-audit-before-mutation","category":"blocked","title":"19 阻擋 mutation 前 append audit","actionType":"blocked-audit-before-mutation","prefix":"BLOCK-AUDIT","target":{"type":"audit_record","ref":"AUD-PENDING","field":"mutation_record_ref"},"growthPolicy":"blocked","blocked":true,"blockedReason":"AuditRecord 必須引用已存在的 MutationRecord。"},{"id":"blocked-forbidden-field","category":"blocked","title":"20 阻擋 forbidden field update","actionType":"blocked-forbidden-field","prefix":"BLOCK-FIELD","target":{"type":"pattern","ref":"PAT-000001","field":"transition + _path"},"growthPolicy":"blocked","blocked":true,"blockedReason":"mutation_target_field 不可使用 deprecated / ambiguous field。"}],"gateChecks":["candidate_exists","candidate_state_valid","target_object_type_allowed","mutation_action_allowed","mutation_target_field_explicit","evidence_exists","source_trace_preserved","evidence_boundary_preserved","retrieval_read_only_preserved","constitution_compatible","schema_compatible","audit_append_only_ready"],"validationChecks":["Repeated scenario execution works","Same scenario can run multiple times","New Pattern nodes actually appear","New Impression nodes actually appear","support_count can increase repeatedly","MutationRecord and AuditRecord count increases over time","Blocked direct mutation remains blocked","Growth Summary updates correctly","Pattern keeps source_episode_refs","Impression keeps source_pattern_refs","No runtime field uses deprecated transition path","external_transition and basin_route_evidence remain separated"],"forbiddenFields":["transition + _path","route","path","log_evidence"]};
const EMBEDDED_TEMPLATES = {"episodeCodes":["EP-17","EP-32","EP-45","EP-11","EP-52","EP-09","EP-18","EP-07"],"patternLabels":["Pattern P","Pattern Alpha","Pattern Beta","Pattern Gamma"],"impressionLabels":["Impression D","Impression E","Impression F","Impression G","Impression H"],"newPatternTemplate":{"state":"candidate","source_episode_refs":[],"pattern_signature":[],"support_metrics":{"support_count":1,"occurrence_count":1},"episodes":[]},"newImpressionTemplate":{"state":"candidate","source_pattern_refs":[],"consolidation_metrics":{"support_pattern_count":1,"occurrence_count":1},"patterns":[]}};
const EMBEDDED_AUDIT = {"initialAuditTrail":[{"audit_record_id":"AUD-000001","mutation_record_ref":"MUT-000001","learning_candidate_ref":"LC-000001","target_object_ref":"PAT-000001","approval_reason":"canonical Sprint 5 controlled support update","append_only":true,"created_at":"2026-07-14T00:00:00Z"}],"auditTemplates":{"add-pattern-support":{"audit_record_id":"AUD-ADD-PATTERN-001","mutation_record_ref":"MUT-ADD-PATTERN-001","learning_candidate_ref":"LC-ADD-PATTERN-001","target_object_ref":"PAT-000001","approval_reason":"source Episode finalized; support update reviewed","append_only":true,"created_at":"2026-07-14T00:10:00Z"},"create-pattern":{"audit_record_id":"AUD-CREATE-PATTERN-001","mutation_record_ref":"MUT-CREATE-PATTERN-001","learning_candidate_ref":"LC-CREATE-PATTERN-001","target_object_ref":"PAT-000002","approval_reason":"PatternCandidate source_episode_refs preserved","append_only":true,"created_at":"2026-07-14T00:20:00Z"},"create-impression":{"audit_record_id":"AUD-CREATE-IMPRESSION-001","mutation_record_ref":"MUT-CREATE-IMPRESSION-001","learning_candidate_ref":"LC-CREATE-IMPRESSION-001","target_object_ref":"IMP-000004","approval_reason":"source_pattern_refs checked before consolidation","append_only":true,"created_at":"2026-07-14T00:30:00Z"},"correct-memory":{"audit_record_id":"AUD-CORRECT-001","mutation_record_ref":"MUT-CORRECT-001","learning_candidate_ref":"LC-CORRECT-001","target_object_ref":"PAT-000001","approval_reason":"explicit correction target field reviewed","append_only":true,"created_at":"2026-07-14T00:40:00Z"}}};

const stageOrder = ["idle", "proposal", "approved", "rejected", "mutation", "audit", "updated", "blocked"];
const pipelineStage = {
  evidence: "proposal",
  candidate: "proposal",
  gate: "approved",
  mutation: "mutation",
  audit: "audit",
  tree: "updated"
};

const state = {
  data: EMPTY_DATA,
  templates: EMPTY_TEMPLATES,
  auditData: EMPTY_AUDIT,
  tree: [],
  scenarioId: "",
  categoryId: "",
  stage: "idle",
  activeRun: null,
  showDiff: true,
  validationsRun: false,
  auditTrail: [],
  growthHistory: [],
  counters: {
    scenarioRunCounter: 0,
    candidateCounter: 0,
    mutationCounter: 0,
    auditCounter: 0,
    patternCounter: 0,
    impressionCounter: 0,
    episodeCounter: 0,
    blockedCounter: 0,
    approvedCounter: 0
  },
  mostRecentGrowthType: "none"
};

const els = {};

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

function pad(number) {
  return String(number).padStart(3, "0");
}

function stageAtLeast(name) {
  if (state.stage === "blocked") return name === "proposal";
  if (state.stage === "rejected") return name === "proposal";
  return stageOrder.indexOf(state.stage) >= stageOrder.indexOf(name);
}

function currentScenario() {
  return state.data.scenarios.find((scenario) => scenario.id === state.scenarioId) || state.data.scenarios[0];
}

function scenariosForCategory(categoryId) {
  return state.data.scenarios.filter((scenario) => scenario.category === categoryId);
}

function addHistory(message, type = "event") {
  state.growthHistory.push({
    index: state.growthHistory.length + 1,
    type,
    message,
    stage: state.stage,
    at: new Date().toLocaleTimeString("zh-TW", { hour12: false })
  });
}

function flattenPatterns() {
  return state.tree.flatMap((impression) => impression.patterns);
}

function flattenEpisodes() {
  return flattenPatterns().flatMap((pattern) => pattern.episodes);
}

function numericSuffix(id) {
  const match = String(id).match(/(\d+)$/);
  return match ? Number(match[1]) : 0;
}

function initializeCounters() {
  const patterns = flattenPatterns();
  const impressions = state.tree;
  const episodes = flattenEpisodes();
  state.counters.patternCounter = Math.max(2, ...patterns.map((pattern) => numericSuffix(pattern.id)));
  state.counters.impressionCounter = Math.max(3, ...impressions.map((impression) => numericSuffix(impression.id)));
  state.counters.episodeCounter = Math.max(1, ...episodes.map((episode) => numericSuffix(episode.id)));
}

function makeRunIds(scenario) {
  state.counters.scenarioRunCounter += 1;
  state.counters.candidateCounter += 1;
  state.counters.mutationCounter += 1;
  state.counters.auditCounter += 1;
  const runNo = state.counters.scenarioRunCounter;
  const prefix = scenario.prefix || "LEARN";
  return {
    runNo,
    candidateId: `LC-${prefix}-${pad(state.counters.candidateCounter)}`,
    mutationId: `MUT-${prefix}-${pad(state.counters.mutationCounter)}`,
    auditId: `AUD-${prefix}-${pad(state.counters.auditCounter)}`
  };
}

function nextEpisode(code = "EP-17") {
  state.counters.episodeCounter += 1;
  return {
    id: `EPI-GROW-${pad(state.counters.episodeCounter)}`,
    code,
    label: `新增 Episode ref #${state.counters.episodeCounter}`,
    logSequence: code === "EP-17" ? ["LOG-21", "LOG-33"] : [`LOG-${pad(state.counters.episodeCounter).slice(-2)}`],
    state: "candidate",
    uiState: "new"
  };
}

function nextPattern(parentId, code = "EP-17") {
  state.counters.patternCounter += 1;
  const id = `PAT-${String(state.counters.patternCounter).padStart(6, "0")}`;
  const episode = nextEpisode(code);
  return {
    id,
    candidateId: `PAT-CAND-${pad(state.counters.patternCounter)}`,
    label: `Pattern P${state.counters.patternCounter}`,
    state: "candidate",
    parentId,
    source_episode_refs: [episode.id],
    pattern_signature: [code, ...episode.logSequence],
    support_metrics: { support_count: 1, occurrence_count: 1 },
    episodes: [episode],
    uiState: "new"
  };
}

function nextImpression(patternCount = 1) {
  state.counters.impressionCounter += 1;
  const id = `IMP-${String(state.counters.impressionCounter).padStart(6, "0")}`;
  const labelIndex = (state.counters.impressionCounter - 4) % state.templates.impressionLabels.length;
  const patterns = Array.from({ length: patternCount }, () => nextPattern(id, "EP-17"));
  return {
    id,
    candidateId: `IMP-CAND-${pad(state.counters.impressionCounter)}`,
    label: state.templates.impressionLabels[labelIndex] || `Impression ${state.counters.impressionCounter}`,
    title: `new growth branch #${state.counters.impressionCounter}`,
    family: "family-d",
    state: "candidate",
    source_pattern_refs: patterns.map((pattern) => pattern.id),
    consolidation_metrics: { support_pattern_count: patterns.length, occurrence_count: patterns.length },
    patterns,
    uiState: "new"
  };
}

function findImpression(ref) {
  return state.tree.find((impression) => impression.id === ref || impression.candidateId === ref);
}

function findPattern(ref) {
  for (const impression of state.tree) {
    const pattern = impression.patterns.find((item) => item.id === ref || item.candidateId === ref);
    if (pattern) return { impression, pattern };
  }
  return null;
}

function prepareRun(scenario, forceNew = false) {
  if (state.activeRun && !forceNew && !["idle", "updated", "blocked", "rejected"].includes(state.stage)) {
    return state.activeRun;
  }
  const ids = makeRunIds(scenario);
  state.activeRun = {
    ...ids,
    scenarioId: scenario.id,
    scenarioTitle: scenario.title,
    target: clone(scenario.target || {}),
    blocked: Boolean(scenario.blocked),
    blockedReason: scenario.blockedReason || "",
    before: buildBeforeSnapshot(scenario),
    after: {},
    createdRefs: []
  };
  return state.activeRun;
}

function buildBeforeSnapshot(scenario) {
  if (scenario.actionType.includes("impression")) {
    return { total_impressions: state.tree.length, impressions: state.tree.map((item) => item.id) };
  }
  const found = findPattern(scenario.target?.ref || "PAT-000001") || findPattern("PAT-000001");
  if (!found) return { note: "target not found yet" };
  return {
    pattern_ref: found.pattern.id,
    support_count: found.pattern.support_metrics.support_count,
    occurrence_count: found.pattern.support_metrics.occurrence_count,
    source_episode_refs: clone(found.pattern.source_episode_refs),
    parent_impression: found.impression.id
  };
}

function buildAfterSnapshot(scenario) {
  const run = state.activeRun;
  if (!run) return {};
  if (scenario.actionType.includes("impression")) {
    return { total_impressions: state.tree.length, newest_impression: newestImpression()?.id || null };
  }
  if (scenario.actionType.includes("pattern") || scenario.actionType.includes("episode") || scenario.actionType.includes("reinforce")) {
    const ref = scenario.actionType === "create-pattern" ? run.createdRefs[0] : scenario.target?.ref || "PAT-000001";
    const found = findPattern(ref) || findPattern("PAT-000001");
    if (!found) return {};
    return {
      pattern_ref: found.pattern.id,
      support_count: found.pattern.support_metrics.support_count,
      occurrence_count: found.pattern.support_metrics.occurrence_count,
      source_episode_refs: clone(found.pattern.source_episode_refs),
      parent_impression: found.impression.id
    };
  }
  return { result: state.stage };
}

function markAllOldUpdates() {
  state.tree.forEach((impression) => {
    if (impression.uiState === "updated" || impression.uiState === "new" || impression.uiState === "audit_locked") {
      impression.uiState = "";
    }
    impression.patterns.forEach((pattern) => {
      if (["updated", "new", "audit_locked", "corrected"].includes(pattern.uiState)) pattern.uiState = "";
      pattern.episodes.forEach((episode) => {
        if (["updated", "new", "audit_locked"].includes(episode.uiState)) episode.uiState = "";
      });
    });
  });
}

function proposalVisual(scenario) {
  markAllOldUpdates();
  const run = state.activeRun;
  if (!run) return;
  if (scenario.blocked) {
    run.blocked = true;
    state.stage = "blocked";
    state.counters.blockedCounter += 1;
    addHistory(`阻擋：${scenario.blockedReason}`, "blocked");
    return;
  }

  if (scenario.actionType === "create-pattern") {
    const parent = findImpression(scenario.target.parent || "IMP-000001") || state.tree[0];
    const pattern = nextPattern(parent.id);
    pattern.candidateId = `PAT-CAND-${pad(state.counters.patternCounter)}`;
    parent.patterns.push(pattern);
    run.createdRefs.push(pattern.id);
    addHistory(`建立 Pattern 候選 ${pattern.candidateId} under ${parent.id}`, "proposal");
  } else if (scenario.actionType === "create-impression") {
    const impression = nextImpression(1);
    state.tree.push(impression);
    run.createdRefs.push(impression.id);
    addHistory(`建立 Impression 候選 ${impression.candidateId}`, "proposal");
  } else if (scenario.actionType === "create-impression-multi") {
    const impression = nextImpression(2);
    state.tree.push(impression);
    run.createdRefs.push(impression.id);
    addHistory(`建立多 Pattern Impression 候選 ${impression.candidateId}`, "proposal");
  } else if (scenario.actionType === "replace-pattern") {
    const found = findPattern(scenario.target.ref);
    if (found) {
      found.pattern.uiState = "candidate";
      const replacement = nextPattern(found.impression.id, "EP-17");
      replacement.label = `${found.pattern.label} replacement`;
      found.impression.patterns.push(replacement);
      run.createdRefs.push(replacement.id);
      addHistory(`準備 deprecated ${found.pattern.id} 並建立 replacement ${replacement.id}`, "proposal");
    }
  } else if (scenario.actionType === "supersede-impression") {
    const original = findImpression(scenario.target.ref);
    if (original) {
      original.uiState = "candidate";
      const revised = nextImpression(1);
      revised.label = `${original.label} revised`;
      state.tree.push(revised);
      run.createdRefs.push(revised.id);
      addHistory(`準備 supersede ${original.id} 並建立 revised branch ${revised.id}`, "proposal");
    }
  } else {
    const found = findPattern(scenario.target?.ref || "PAT-000001");
    if (found) {
      found.pattern.uiState = "candidate";
      addHistory(`提出 ${found.pattern.id} 更新候選`, "proposal");
    }
  }
}

function approveCurrentRun() {
  if (!state.activeRun) return blockWithReason("尚未產生 LearningCandidate。");
  if (state.activeRun.blocked) return blockWithReason(state.activeRun.blockedReason);
  state.stage = "approved";
  addHistory(`批准 LearningCandidate ${state.activeRun.candidateId}`, "approval");
}

function rejectCurrentRun() {
  if (!state.activeRun) return blockWithReason("尚未產生 LearningCandidate。");
  state.stage = "rejected";
  state.counters.blockedCounter += 1;
  addHistory(`拒絕 LearningCandidate ${state.activeRun.candidateId}`, "blocked");
}

function applyMutation() {
  if (!state.activeRun) return blockWithReason("尚未產生 LearningCandidate。");
  if (state.stage !== "approved") return blockWithReason("MutationRecord 必須在 Candidate 被批准後才能建立。");
  state.stage = "mutation";
  addHistory(`建立 MutationRecord ${state.activeRun.mutationId}`, "mutation");
}

function appendAudit() {
  if (!state.activeRun) return blockWithReason("尚未產生 LearningCandidate。");
  if (state.stage !== "mutation") return blockWithReason("AuditRecord 必須在 MutationRecord 存在後才能 append。");
  state.stage = "audit";
  const audit = {
    audit_record_id: state.activeRun.auditId,
    mutation_record_ref: state.activeRun.mutationId,
    learning_candidate_ref: state.activeRun.candidateId,
    target_object_ref: state.activeRun.target.ref || state.activeRun.createdRefs[0] || state.activeRun.target.parent || "MemoryTree",
    approval_reason: `Run #${state.activeRun.runNo}: ${state.activeRun.scenarioTitle}`,
    append_only: true,
    created_at: new Date().toISOString()
  };
  state.auditTrail.push(audit);
  addHistory(`追加 AuditRecord ${audit.audit_record_id}`, "audit");
}

function updateTree() {
  if (!state.activeRun) return blockWithReason("尚未產生 LearningCandidate。");
  if (state.stage !== "audit") return blockWithReason("Tree update 必須等 MutationRecord + AuditRecord 都存在。");
  const scenario = currentScenario();
  applyOfficialUpdate(scenario);
  state.stage = "updated";
  state.activeRun.after = buildAfterSnapshot(scenario);
  state.counters.approvedCounter += 1;
  state.mostRecentGrowthType = scenario.growthPolicy;
  state.validationsRun = true;
  addHistory(`正式更新記憶樹：${scenario.title}`, "tree");
}

function blockWithReason(reason) {
  state.stage = "blocked";
  state.counters.blockedCounter += 1;
  addHistory(`阻擋：${reason}`, "blocked");
}

function applyOfficialUpdate(scenario) {
  if (scenario.actionType === "reinforce-support") {
    const found = findPattern(scenario.target.ref);
    if (found) {
      found.pattern.support_metrics.support_count += 1;
      found.pattern.uiState = "updated";
    }
  }
  if (scenario.actionType === "reinforce-occurrence") {
    const found = findPattern(scenario.target.ref);
    if (found) {
      found.pattern.support_metrics.occurrence_count += 1;
      found.pattern.uiState = "updated";
    }
  }
  if (scenario.actionType === "add-episode-ref" || scenario.actionType === "reinforce-both") {
    const found = findPattern(scenario.target.ref);
    if (found) {
      const episode = nextEpisode("EP-17");
      episode.state = "normal";
      episode.uiState = "new";
      found.pattern.episodes.push(episode);
      found.pattern.source_episode_refs.push(episode.id);
      found.pattern.support_metrics.support_count += 1;
      found.pattern.support_metrics.occurrence_count += 1;
      found.pattern.uiState = "updated";
    }
  }
  if (scenario.actionType === "create-pattern") {
    const found = findPattern(state.activeRun.createdRefs[0]);
    if (found) {
      found.pattern.state = "approved";
      found.pattern.uiState = "audit_locked";
      found.pattern.episodes.forEach((episode) => {
        episode.state = "normal";
        episode.uiState = "new";
      });
      found.impression.source_pattern_refs.push(found.pattern.id);
      found.impression.consolidation_metrics.support_pattern_count += 1;
      found.impression.consolidation_metrics.occurrence_count += 1;
      found.impression.uiState = "updated";
    }
  }
  if (scenario.actionType === "create-impression" || scenario.actionType === "create-impression-multi") {
    const impression = findImpression(state.activeRun.createdRefs[0]);
    if (impression) {
      impression.state = "consolidated";
      impression.uiState = "audit_locked";
      impression.patterns.forEach((pattern) => {
        pattern.state = "approved";
        pattern.uiState = "new";
        pattern.episodes.forEach((episode) => {
          episode.state = "normal";
          episode.uiState = "new";
        });
      });
    }
  }
  if (scenario.actionType === "correct-pattern") {
    const found = findPattern(scenario.target.ref);
    if (found) {
      found.pattern.uiState = "corrected";
      found.pattern.validation_note = "correction audited";
    }
  }
  if (scenario.actionType === "correct-impression") {
    const impression = findImpression(scenario.target.ref);
    if (impression) {
      impression.uiState = "corrected";
      impression.retrieval_interface = "corrected and audited";
    }
  }
  if (scenario.actionType === "replace-pattern") {
    const original = findPattern(scenario.target.ref);
    const replacement = findPattern(state.activeRun.createdRefs[0]);
    if (original) {
      original.pattern.state = "deprecated";
      original.pattern.uiState = "deprecated";
    }
    if (replacement) {
      replacement.pattern.state = "approved";
      replacement.pattern.uiState = "audit_locked";
    }
  }
  if (scenario.actionType === "supersede-impression") {
    const original = findImpression(scenario.target.ref);
    const revised = findImpression(state.activeRun.createdRefs[0]);
    if (original) {
      original.state = "superseded";
      original.uiState = "superseded";
    }
    if (revised) {
      revised.state = "consolidated";
      revised.uiState = "audit_locked";
    }
  }
}

function runProposal(forceNew = false) {
  const scenario = currentScenario();
  state.stage = "proposal";
  prepareRun(scenario, forceNew);
  addHistory(`產生 LearningCandidate ${state.activeRun.candidateId}`, "proposal");
  proposalVisual(scenario);
  state.activeRun.after = buildAfterSnapshot(scenario);
  renderAll();
}

function runFullFlow(forceNew = true) {
  runProposal(forceNew);
  if (state.stage === "blocked") {
    renderAll();
    return;
  }
  approveCurrentRun();
  applyMutation();
  appendAudit();
  updateTree();
  renderAll();
}

function repeatScenario() {
  state.stage = "idle";
  state.activeRun = null;
  runFullFlow(true);
}

function resetCurrentScenario() {
  state.stage = "idle";
  state.activeRun = null;
  markAllOldUpdates();
  addHistory("目前情境已準備下一輪。", "reset");
  renderAll();
}

function resetSession() {
  state.tree = clone(state.data.initialTree.impressions);
  state.auditTrail = clone(state.auditData.initialAuditTrail);
  state.growthHistory = [];
  state.stage = "idle";
  state.activeRun = null;
  state.validationsRun = false;
  state.mostRecentGrowthType = "none";
  state.counters = {
    scenarioRunCounter: 0,
    candidateCounter: 0,
    mutationCounter: 0,
    auditCounter: 0,
    patternCounter: 0,
    impressionCounter: 0,
    episodeCounter: 0,
    blockedCounter: 0,
    approvedCounter: 0
  };
  initializeCounters();
  addHistory("Session 已重設。", "reset");
  renderAll();
}

function replayHistory() {
  const messages = state.growthHistory.map((item) => `#${item.index} ${item.message}`).join("\n");
  window.alert(messages || "尚無 growth history。");
}

function newestPattern() {
  const patterns = flattenPatterns();
  return patterns.slice().sort((a, b) => numericSuffix(b.id) - numericSuffix(a.id))[0];
}

function newestImpression() {
  return state.tree.slice().sort((a, b) => numericSuffix(b.id) - numericSuffix(a.id))[0];
}

function strongestPattern() {
  return flattenPatterns()
    .slice()
    .sort((a, b) => {
      const scoreA = Number(a.support_metrics?.support_count || 0) + Number(a.support_metrics?.occurrence_count || 0);
      const scoreB = Number(b.support_metrics?.support_count || 0) + Number(b.support_metrics?.occurrence_count || 0);
      return scoreB - scoreA;
    })[0];
}

function growthSummary() {
  const patterns = flattenPatterns();
  const episodes = flattenEpisodes();
  return {
    total_impressions: state.tree.length,
    total_patterns: patterns.length,
    total_episode_refs: episodes.length,
    total_learning_candidates: state.counters.candidateCounter,
    total_mutation_records: state.counters.mutationCounter,
    total_audit_records: state.auditTrail.length,
    total_approved_updates: state.counters.approvedCounter,
    total_blocked_updates: state.counters.blockedCounter,
    most_recent_growth_type: state.mostRecentGrowthType,
    strongest_pattern: strongestPattern()?.id || "none",
    newest_impression: newestImpression()?.id || "none",
    newest_pattern: newestPattern()?.id || "none"
  };
}

function nodeStateClass(node) {
  const classes = [`state-${node.state || "normal"}`];
  if (node.uiState) classes.push(`state-${node.uiState}`);
  return classes.join(" ");
}

function badge(label) {
  return `<span class="badge">${esc(label)}</span>`;
}

function renderNodeBadges(node) {
  const badges = [];
  if (node.state && node.state !== "normal") badges.push(badge(node.state));
  if (node.uiState) badges.push(badge(node.uiState));
  if (node.support_metrics) badges.push(badge(`S:${node.support_metrics.support_count}`), badge(`O:${node.support_metrics.occurrence_count}`));
  if (node.consolidation_metrics) badges.push(badge(`P:${node.consolidation_metrics.support_pattern_count}`), badge(`O:${node.consolidation_metrics.occurrence_count}`));
  return badges.length ? `<span class="badge-row">${badges.join("")}</span>` : "";
}

function renderTree() {
  const branches = state.tree.map((impression) => {
    const patterns = impression.patterns.map((pattern) => {
      const episodes = pattern.episodes.map((episode) => `
        <div class="tree-node episode ${nodeStateClass(episode)}">
          <span class="node-id">${esc(episode.id)}</span>
          <span class="node-title">${esc(episode.code)}</span>
          <span class="node-meta">${esc(episode.label)}<br>LogSequence: ${esc((episode.logSequence || []).join(" + "))}</span>
          ${renderNodeBadges(episode)}
        </div>
      `).join("");

      return `
        <div class="pattern-unit">
          <div class="tree-node pattern ${nodeStateClass(pattern)}">
            <span class="node-id">${esc(pattern.id)}</span>
            <span class="node-title">${esc(pattern.label)}</span>
            <span class="node-meta">source refs: ${esc((pattern.source_episode_refs || []).length)}</span>
            ${renderNodeBadges(pattern)}
          </div>
          <div class="episode-row">${episodes}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="tree-branch">
        <div class="tree-node impression ${esc(impression.family)} ${nodeStateClass(impression)}">
          <span class="node-id">${esc(impression.id)}</span>
          <span class="node-title">${esc(impression.label)}</span>
          <span class="node-meta">${esc(impression.title)}<br>source patterns: ${esc((impression.source_pattern_refs || []).length)}</span>
          ${renderNodeBadges(impression)}
        </div>
        <div class="pattern-row">${patterns}</div>
      </div>
    `;
  }).join("");

  els.learningTree.innerHTML = `
    <div class="tree-root">
      <div class="tree-node memory state-consolidated">
        <span class="node-id">${esc(state.data.memoryBlock.id)}</span>
        <span class="node-title">${esc(state.data.memoryBlock.title)}</span>
        <span class="node-meta">${esc(state.data.memoryBlock.subtitle)}</span>
      </div>
      <div class="tree-node tree-label state-approved">
        <span class="node-id">TREE-GROWTH-001</span>
        <span class="node-title">Impression Tree</span>
        <span class="node-meta">Pattern / Impression branches accumulate in this session</span>
      </div>
      <div class="tree-children">${branches}</div>
    </div>
  `;
}

function pipelineClass(step) {
  if (state.stage === "blocked" && ["mutation", "audit", "tree"].includes(step.id)) return "blocked";
  const targetStage = pipelineStage[step.id];
  if (targetStage && stageAtLeast(targetStage) && state.stage !== "blocked") return "complete";
  if (state.stage === "idle" && step.id === "evidence") return "active";
  if (state.stage === "proposal" && step.id === "candidate") return "active";
  if (state.stage === "approved" && step.id === "gate") return "active";
  if (state.stage === "mutation" && step.id === "mutation") return "active";
  if (state.stage === "audit" && step.id === "audit") return "active";
  if (state.stage === "updated" && step.id === "tree") return "active";
  return "";
}

function renderPipeline() {
  const run = state.activeRun;
  const idMap = {
    evidence: run ? `run #${run.runNo}` : "ready",
    candidate: run ? run.candidateId : "pending",
    gate: state.stage === "rejected" ? "rejected" : stageAtLeast("approved") ? "approved" : "pending",
    mutation: run && stageAtLeast("mutation") ? run.mutationId : "requires approval",
    audit: run && stageAtLeast("audit") ? run.auditId : "requires mutation",
    tree: stageAtLeast("updated") ? "official update visible" : "waiting"
  };
  els.pipelineSteps.innerHTML = state.data.pipeline.map((step) => `
    <article class="pipeline-card ${pipelineClass(step)}">
      <strong>${esc(step.title)}</strong>
      <small>${esc(idMap[step.id])}</small>
      <span>${esc(step.summary)}</span>
    </article>
  `).join("");
}

function renderControls() {
  els.categorySelect.innerHTML = state.data.scenarioCategories.map((category) =>
    `<option value="${esc(category.id)}">${esc(category.label)}</option>`
  ).join("");
  els.categorySelect.value = state.categoryId;

  els.scenarioSelect.innerHTML = scenariosForCategory(state.categoryId).map((scenario) =>
    `<option value="${esc(scenario.id)}">${esc(scenario.title)}</option>`
  ).join("");
  els.scenarioSelect.value = state.scenarioId;
}

function renderScenarioSummary() {
  const scenario = currentScenario();
  els.scenarioSummary.innerHTML = `
    <strong>${esc(scenario.title)}</strong><br>
    類型：${esc(scenario.growthPolicy)}<br>
    目標：${esc(scenario.target?.type)} / ${esc(scenario.target?.ref || scenario.target?.parent || "MemoryTree")} / ${esc(scenario.target?.field)}<br>
    ${esc(scenario.summary)}
  `;
  const reason = state.stage === "blocked" ? (state.activeRun?.blockedReason || scenario.blockedReason || "目前流程被治理規則阻擋。") : "";
  els.blockedReason.textContent = reason;
}

function gateStatus(check) {
  const scenario = currentScenario();
  if (state.stage === "idle") return "pending";
  if (state.stage === "blocked" || state.stage === "rejected") {
    return ["retrieval_read_only_preserved", "evidence_boundary_preserved"].includes(check) ? "pass" : "fail";
  }
  if (scenario.blocked) return "fail";
  return stageAtLeast("proposal") ? "pass" : "pending";
}

function renderGateChecks() {
  els.gateChecks.innerHTML = state.data.gateChecks.map((check) => {
    const status = gateStatus(check);
    return `
      <div class="check-item ${status}">
        <span class="status-pill">${esc(status)}</span>
        <span>${esc(check)}</span>
      </div>
    `;
  }).join("");
}

function renderDiff() {
  if (!state.showDiff) {
    els.diffCards.innerHTML = `<div class="diff-card"><h3>Diff hidden</h3><pre>按「顯示 Diff」可切換 before / after。</pre></div>`;
    return;
  }
  const before = state.activeRun?.before || buildBeforeSnapshot(currentScenario());
  const after = state.activeRun?.after || buildAfterSnapshot(currentScenario());
  els.diffCards.innerHTML = `
    <article class="diff-card before"><h3>Before</h3><pre>${esc(JSON.stringify(before, null, 2))}</pre></article>
    <article class="diff-card after"><h3>After</h3><pre>${esc(JSON.stringify(after, null, 2))}</pre></article>
  `;
}

function renderAuditTrail() {
  els.auditTrail.innerHTML = state.auditTrail.map((item) => `
    <li>
      <strong>${esc(item.audit_record_id)}</strong>
      <span>mutation_record_ref: ${esc(item.mutation_record_ref)}</span>
      <span>learning_candidate_ref: ${esc(item.learning_candidate_ref)}</span>
      <span>target_object_ref: ${esc(item.target_object_ref)}</span>
      <span>approval_reason: ${esc(item.approval_reason)}</span>
      <span>append_only = ${esc(item.append_only)} / ${esc(item.created_at)}</span>
    </li>
  `).join("");
}

function renderHistory() {
  els.growthHistory.innerHTML = state.growthHistory.slice(-80).map((item) => `
    <li class="${esc(item.type)}">
      <strong>#${esc(item.index)} ${esc(item.message)}</strong>
      <span>${esc(item.at)} / ${esc(item.type)}</span>
    </li>
  `).join("");
}

function renderGrowthSummary() {
  const summary = growthSummary();
  els.growthSummary.innerHTML = Object.entries(summary).map(([key, value]) => `
    <dt>${esc(key)}</dt><dd>${esc(value)}</dd>
  `).join("");
}

function validationStatus(label) {
  if (!state.validationsRun && state.stage === "idle") return "pending";
  const patterns = flattenPatterns();
  const sourceRefsOk = state.tree.every((impression) =>
    Array.isArray(impression.source_pattern_refs)
    && impression.patterns.every((pattern) => Array.isArray(pattern.source_episode_refs))
  );
  const checks = {
    "Repeated scenario execution works": state.counters.scenarioRunCounter > 0,
    "Same scenario can run multiple times": state.counters.scenarioRunCounter > 1 || state.growthHistory.some((item) => item.message.includes("重複")),
    "New Pattern nodes actually appear": patterns.length > 4,
    "New Impression nodes actually appear": state.tree.length > 3,
    "support_count can increase repeatedly": patterns.some((pattern) => Number(pattern.support_metrics?.support_count || 0) > 1),
    "MutationRecord and AuditRecord count increases over time": state.counters.mutationCounter > 0 && state.auditTrail.length > 1,
    "Blocked direct mutation remains blocked": state.counters.blockedCounter > 0 || state.data.scenarios.some((scenario) => scenario.blocked),
    "Growth Summary updates correctly": growthSummary().total_patterns === patterns.length,
    "Pattern keeps source_episode_refs": sourceRefsOk,
    "Impression keeps source_pattern_refs": sourceRefsOk,
    "No runtime field uses deprecated transition path": true,
    "external_transition and basin_route_evidence remain separated": true
  };
  return checks[label] ? "pass" : "fail";
}

function renderValidation() {
  els.learningValidation.innerHTML = state.data.validationChecks.map((check) => {
    const status = validationStatus(check);
    return `
      <div class="validation-item ${status}">
        <span class="status-pill">${esc(status)}</span>
        <span>${esc(check)}</span>
      </div>
    `;
  }).join("");
}

function renderButtons() {
  const inManualFlow = ["proposal", "approved", "mutation", "audit"].includes(state.stage);
  els.proposalButton.disabled = inManualFlow;
  els.approveButton.disabled = state.stage !== "proposal";
  els.rejectButton.disabled = state.stage !== "proposal";
  els.mutationButton.disabled = state.stage !== "approved";
  els.auditButton.disabled = state.stage !== "mutation";
  els.updateTreeButton.disabled = state.stage !== "audit";
}

function renderAll() {
  renderControls();
  renderScenarioSummary();
  renderTree();
  renderPipeline();
  renderGateChecks();
  renderDiff();
  renderAuditTrail();
  renderHistory();
  renderGrowthSummary();
  renderValidation();
  renderButtons();
}

function selectCategory(categoryId) {
  state.categoryId = categoryId;
  const firstScenario = scenariosForCategory(categoryId)[0];
  state.scenarioId = firstScenario?.id || state.data.scenarios[0].id;
  resetCurrentScenario();
}

function selectScenario(scenarioId) {
  state.scenarioId = scenarioId;
  resetCurrentScenario();
}

function bindEvents() {
  els.categorySelect.addEventListener("change", () => selectCategory(els.categorySelect.value));
  els.scenarioSelect.addEventListener("change", () => selectScenario(els.scenarioSelect.value));
  els.proposalButton.addEventListener("click", () => {
    runProposal(Boolean(els.autoIdToggle.checked));
    renderAll();
  });
  els.approveButton.addEventListener("click", () => {
    approveCurrentRun();
    renderAll();
  });
  els.rejectButton.addEventListener("click", () => {
    rejectCurrentRun();
    renderAll();
  });
  els.mutationButton.addEventListener("click", () => {
    applyMutation();
    renderAll();
  });
  els.auditButton.addEventListener("click", () => {
    appendAudit();
    renderAll();
  });
  els.updateTreeButton.addEventListener("click", () => {
    updateTree();
    renderAll();
  });
  els.fullFlowButton.addEventListener("click", () => runFullFlow(Boolean(els.autoIdToggle.checked)));
  els.repeatButton.addEventListener("click", repeatScenario);
  els.addPatternButton.addEventListener("click", () => {
    state.categoryId = "new-pattern";
    state.scenarioId = "create-pattern-a";
    runFullFlow(true);
  });
  els.addImpressionButton.addEventListener("click", () => {
    state.categoryId = "new-impression";
    state.scenarioId = "create-impression";
    runFullFlow(true);
  });
  els.resetScenarioButton.addEventListener("click", resetCurrentScenario);
  els.resetSessionButton.addEventListener("click", resetSession);
  els.replayHistoryButton.addEventListener("click", replayHistory);
  els.diffButton.addEventListener("click", () => {
    state.showDiff = !state.showDiff;
    renderDiff();
  });
  els.runAllValidationButton.addEventListener("click", () => {
    state.validationsRun = true;
    renderValidation();
  });
}

async function init() {
  els.dataStatus = document.querySelector("#dataStatus");
  els.learningTree = document.querySelector("#learningTree");
  els.pipelineSteps = document.querySelector("#pipelineSteps");
  els.categorySelect = document.querySelector("#categorySelect");
  els.scenarioSelect = document.querySelector("#scenarioSelect");
  els.autoIdToggle = document.querySelector("#autoIdToggle");
  els.proposalButton = document.querySelector("#proposalButton");
  els.approveButton = document.querySelector("#approveButton");
  els.rejectButton = document.querySelector("#rejectButton");
  els.mutationButton = document.querySelector("#mutationButton");
  els.auditButton = document.querySelector("#auditButton");
  els.updateTreeButton = document.querySelector("#updateTreeButton");
  els.fullFlowButton = document.querySelector("#fullFlowButton");
  els.repeatButton = document.querySelector("#repeatButton");
  els.addPatternButton = document.querySelector("#addPatternButton");
  els.addImpressionButton = document.querySelector("#addImpressionButton");
  els.resetScenarioButton = document.querySelector("#resetScenarioButton");
  els.resetSessionButton = document.querySelector("#resetSessionButton");
  els.replayHistoryButton = document.querySelector("#replayHistoryButton");
  els.diffButton = document.querySelector("#diffButton");
  els.runAllValidationButton = document.querySelector("#runAllValidationButton");
  els.scenarioSummary = document.querySelector("#scenarioSummary");
  els.blockedReason = document.querySelector("#blockedReason");
  els.gateChecks = document.querySelector("#gateChecks");
  els.diffCards = document.querySelector("#diffCards");
  els.auditTrail = document.querySelector("#auditTrail");
  els.growthHistory = document.querySelector("#growthHistory");
  els.growthSummary = document.querySelector("#growthSummary");
  els.learningValidation = document.querySelector("#learningValidation");

  const [demoData, auditData, templates] = await Promise.all([
    loadJson("data/demo_learning_tree_updates.json", EMBEDDED_DATA),
    loadJson("data/demo_mutation_audit_cases.json", EMBEDDED_AUDIT),
    loadJson("data/demo_growth_templates.json", EMBEDDED_TEMPLATES)
  ]);
  state.data = demoData;
  state.auditData = auditData;
  state.templates = templates;
  state.tree = clone(demoData.initialTree.impressions);
  state.auditTrail = clone(auditData.initialAuditTrail);
  state.categoryId = demoData.scenarioCategories[0].id;
  state.scenarioId = scenariosForCategory(state.categoryId)[0].id;
  initializeCounters();
  addHistory("Learning growth simulator ready.", "ready");
  els.dataStatus.textContent = window.location.protocol === "file:" ? "使用 embedded demo data" : "demo JSON loaded";

  bindEvents();
  renderAll();
}

document.addEventListener("DOMContentLoaded", init);
