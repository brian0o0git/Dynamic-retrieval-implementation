const FALLBACK_TREE_DATA = {
  memoryBlock: { id: "MB-0714", title: "Memory Block", subtitle: "Impression Tree / fallback demo" },
  defaultEpisodeCode: "EP-17",
  episodeOptions: [
    { code: "EP-17", label: "EP-17 / canonical: 坎 -> 乾" },
    { code: "EP-32", label: "EP-32 / alternate branch" },
    { code: "EP-08", label: "EP-08 / secondary support" },
    { code: "EP-45", label: "EP-45 / pruned demo" },
    { code: "EP-11", label: "EP-11 / shared branch" },
    { code: "EP-52", label: "EP-52 / low match" },
    { code: "EP-09", label: "EP-09 / low match" },
    { code: "EP-18", label: "EP-18 / near miss" },
    { code: "EP-07", label: "EP-07 / archive branch" }
  ],
  canonicalChain: {
    observations: ["RO-000001", "RO-000002", "RO-000003"],
    logs: [
      { id: "LOGI-000001", code: "LOG-21", transition: "坎 -> 巽" },
      { id: "LOGI-000002", code: "LOG-33", transition: "巽 -> 乾" }
    ],
    episode: { id: "EPI-000001", code: "EP-17", transition: "坎 -> 乾", logSequence: ["LOG-21", "LOG-33"] },
    pattern: "PAT-000001",
    impression: "IMP-000001",
    retrieval: { query: "RQ-000001", result: "RR-000001", trace: "RT-000001" },
    learning: { candidate: "LC-000001", mutation: "MUT-000001", audit: "AUD-000001" }
  },
  retrievalSteps: [
    { id: "episode-in", title: "New Episode Code In", note: "讀入 EP-xx 查詢" },
    { id: "leaf", title: "Leaf Activation", note: "Episode 葉節點亮起" },
    { id: "pattern", title: "Pattern Matching", note: "父層 Pattern 比對" },
    { id: "pruning", title: "Branch Pruning", note: "不相容分支淡出" },
    { id: "convergence", title: "Impression Convergence", note: "收斂到最佳 Impression" },
    { id: "count", title: "Update Count Sequence", note: "顯示審核後計數序列" },
    { id: "complete", title: "Retrieval Complete", note: "結果與 trace 完成" }
  ],
  impressions: [
    {
      id: "IMP-000001",
      label: "Impression A",
      title: "canonical adaptive growth",
      family: "family-a",
      confidence: 0.94,
      occurrenceCount: 4,
      patterns: [
        {
          id: "PAT-000001",
          label: "Pattern P1",
          supportCount: 2,
          episodes: [
            { id: "EPI-000001", code: "EP-17", label: "坎 -> 乾", logSequence: ["LOG-21", "LOG-33"], canonical: true },
            { id: "EPI-000032", code: "EP-32", label: "branch echo", logSequence: ["LOG-12", "LOG-32"] }
          ]
        },
        {
          id: "PAT-000002",
          label: "Pattern P2",
          supportCount: 2,
          episodes: [
            { id: "EPI-000008", code: "EP-08", label: "secondary basin", logSequence: ["LOG-08"] },
            { id: "EPI-000017B", code: "EP-17", label: "reviewed repeat", logSequence: ["LOG-21", "LOG-33"] }
          ]
        }
      ]
    },
    {
      id: "IMP-000002",
      label: "Impression B",
      title: "contrast regulation",
      family: "family-b",
      confidence: 0.72,
      occurrenceCount: 2,
      patterns: [
        { id: "PAT-000003", label: "Pattern P3", supportCount: 1, episodes: [
          { id: "EPI-000045", code: "EP-45", label: "alternate cycle", logSequence: ["LOG-45"] },
          { id: "EPI-000011", code: "EP-11", label: "shared signal", logSequence: ["LOG-11"] }
        ] },
        { id: "PAT-000004", label: "Pattern P4", supportCount: 1, episodes: [
          { id: "EPI-000052", code: "EP-52", label: "low match", logSequence: ["LOG-52"] },
          { id: "EPI-000009", code: "EP-09", label: "archive basin", logSequence: ["LOG-09"] }
        ] }
      ]
    },
    {
      id: "IMP-000003",
      label: "Impression C",
      title: "near-neighbor cluster",
      family: "family-c",
      confidence: 0.68,
      occurrenceCount: 2,
      patterns: [
        { id: "PAT-000005", label: "Pattern P5", supportCount: 1, episodes: [
          { id: "EPI-000032C", code: "EP-32", label: "near repeat", logSequence: ["LOG-32"] },
          { id: "EPI-000018", code: "EP-18", label: "near miss", logSequence: ["LOG-18"] }
        ] },
        { id: "PAT-000006", label: "Pattern P6", supportCount: 1, episodes: [
          { id: "EPI-000011C", code: "EP-11", label: "shared signal", logSequence: ["LOG-11"] },
          { id: "EPI-000007", code: "EP-07", label: "archive leaf", logSequence: ["LOG-07"] }
        ] }
      ]
    }
  ]
};

const FALLBACK_VALIDATION_DATA = {
  sprint1: {
    title: "Sprint 1: registry / validation foundation",
    status: "pending",
    summary: "確認 registry manifest 可讀，基礎 invariant 存在。",
    examples: ["CB-INDEX v2.2", "CONST-INDEX v2.1", "SCHEMA-INDEX v1.0", "RFC-INDEX v1.0"],
    checks: ["docs folders exist", "registry manifests readable"]
  },
  sprint2: {
    title: "Sprint 2: observation -> log -> episode",
    status: "pending",
    summary: "人工觀測形成 LOG-21 / LOG-33 與 EP-17。",
    examples: ["RO-000001", "LOG-21", "LOG-33", "EP-17"],
    checks: ["LogSequence preserved", "EpisodeCode64 is summary only"]
  },
  sprint3: {
    title: "Sprint 3: pattern -> impression",
    status: "pending",
    summary: "Episode 可形成 Pattern，Pattern 可形成 Impression。",
    examples: ["EPI-000001", "PAT-000001", "IMP-000001"],
    checks: ["source refs preserved"]
  },
  sprint4: {
    title: "Sprint 4: retrieval runtime",
    status: "pending",
    summary: "Retrieval read-only，branch pruning 只影響候選視覺狀態。",
    examples: ["RQ-000001", "RR-000001", "RT-000001"],
    checks: ["top match IMP-000001", "no mutation"]
  },
  sprint5: {
    title: "Sprint 5: learning gate",
    status: "pending",
    summary: "LearningCandidate 通過審核後才有 MutationRecord 與 AuditRecord。",
    examples: ["LC-000001", "MUT-000001", "AUD-000001"],
    checks: ["approved candidate required", "audit append-only"]
  }
};

const state = {
  treeData: FALLBACK_TREE_DATA,
  validationData: FALLBACK_VALIDATION_DATA,
  queryEpisode: "EP-17",
  currentStep: -1,
  validationStatuses: {}
};

const els = {};

function html(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function loadJson(path, fallback) {
  if (window.location.protocol === "file:") {
    return fallback;
  }
  try {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) throw new Error(`Unable to load ${path}`);
    return await response.json();
  } catch (_error) {
    return fallback;
  }
}

function collectMatches(episodeCode) {
  const activeEpisodes = new Set();
  const activePatterns = new Set();
  const activeImpressions = new Set();
  const matchRecords = [];

  state.treeData.impressions.forEach((impression) => {
    impression.patterns.forEach((pattern) => {
      pattern.episodes.forEach((episode) => {
        if (episode.code.toUpperCase() === episodeCode.toUpperCase()) {
          activeEpisodes.add(episode.id);
          activePatterns.add(pattern.id);
          activeImpressions.add(impression.id);
          matchRecords.push({ impression, pattern, episode });
        }
      });
    });
  });

  const best = matchRecords
    .slice()
    .sort((a, b) => {
      const impressionDelta = Number(b.impression.confidence) - Number(a.impression.confidence);
      if (impressionDelta !== 0) return impressionDelta;
      return Number(b.pattern.supportCount) - Number(a.pattern.supportCount);
    })[0];

  return { activeEpisodes, activePatterns, activeImpressions, matchRecords, best };
}

function nodeClass(base, id, activeSet, anyMatch, stepThreshold, bestId) {
  const classes = ["tree-node", base];
  const active = activeSet.has(id);
  if (active && state.currentStep >= stepThreshold) classes.push("active");
  if (active) classes.push("matching");
  if (bestId && id === bestId && state.currentStep >= 4) classes.push("best");
  if (anyMatch && !active && state.currentStep >= 3) classes.push("pruned");
  return classes.join(" ");
}

function renderTree() {
  const matches = collectMatches(state.queryEpisode);
  const anyMatch = matches.matchRecords.length > 0;
  const bestImpressionId = matches.best?.impression.id;
  const bestPatternId = matches.best?.pattern.id;

  const impressionBranches = state.treeData.impressions
    .map((impression) => {
      const patterns = impression.patterns
        .map((pattern) => {
          const episodes = pattern.episodes
            .map((episode) => `
              <div class="${nodeClass("episode", episode.id, matches.activeEpisodes, anyMatch, 1, null)}" data-node-id="${html(episode.id)}">
                <span class="node-id">${html(episode.id)}</span>
                <span class="node-title">${html(episode.code)}</span>
                <span class="node-meta">${html(episode.label)}<br>LogSequence: ${html(episode.logSequence.join(" + "))}</span>
              </div>
            `)
            .join("");

          return `
            <div class="pattern-unit">
              <div class="${nodeClass("pattern", pattern.id, matches.activePatterns, anyMatch, 2, bestPatternId)}" data-node-id="${html(pattern.id)}">
                <span class="node-id">${html(pattern.id)}</span>
                <span class="node-title">${html(pattern.label)}</span>
                <span class="node-meta">support: ${html(pattern.supportCount)} / Episode 結構</span>
              </div>
              <div class="episode-row">${episodes}</div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="tree-branch">
          <div class="${nodeClass(`impression ${impression.family}`, impression.id, matches.activeImpressions, anyMatch, 4, bestImpressionId)}" data-node-id="${html(impression.id)}">
            <span class="node-id">${html(impression.id)}</span>
            <span class="node-title">${html(impression.label)}</span>
            <span class="node-meta">${html(impression.title)}<br>confidence: ${html(impression.confidence)}</span>
          </div>
          <div class="pattern-row">${patterns}</div>
        </div>
      `;
    })
    .join("");

  els.treeCanvas.innerHTML = `
    <div class="tree-root">
      <div class="tree-node memory">
        <span class="node-id">${html(state.treeData.memoryBlock.id)}</span>
        <span class="node-title">${html(state.treeData.memoryBlock.title)}</span>
        <span class="node-meta">${html(state.treeData.memoryBlock.subtitle)}</span>
      </div>
      <div class="tree-node tree-label">
        <span class="node-id">TREE-000001</span>
        <span class="node-title">Impression Tree</span>
        <span class="node-meta">Log -> Episode -> Pattern -> Impression</span>
      </div>
      <div class="tree-children">${impressionBranches}</div>
    </div>
  `;
}

function renderFlow() {
  els.flowSteps.innerHTML = state.treeData.retrievalSteps
    .map((step, index) => {
      let status = "pending";
      if (state.currentStep > index) status = "complete";
      if (state.currentStep === index) status = "active";
      return `
        <li class="flow-step ${status}">
          <strong>${index + 1}. ${html(step.title)}</strong>
          <span>${html(step.note)}</span>
        </li>
      `;
    })
    .join("");
}

function renderControls() {
  els.episodeSelect.innerHTML = state.treeData.episodeOptions
    .map((option) => `<option value="${html(option.code)}">${html(option.label)}</option>`)
    .join("");
  els.episodeSelect.value = state.queryEpisode;
  els.episodeInput.value = state.queryEpisode;
}

function renderProgress() {
  const matches = collectMatches(state.queryEpisode);
  const stepTitle = state.currentStep >= 0 ? state.treeData.retrievalSteps[state.currentStep].title : "尚未開始";
  const activeBranches = [...matches.activeImpressions].join(", ") || "無";
  const prunedCount = state.currentStep >= 3
    ? state.treeData.impressions.length - matches.activeImpressions.size
    : 0;
  const patterns = [...matches.activePatterns].join(", ") || "無";
  const impressions = [...matches.activeImpressions].join(", ") || "無";
  const status = state.currentStep === state.treeData.retrievalSteps.length - 1
    ? "completed"
    : state.currentStep >= 0
      ? "running"
      : "idle";

  els.progressList.innerHTML = `
    <dt>query episode</dt><dd>${html(state.queryEpisode)}</dd>
    <dt>active branches</dt><dd>${html(activeBranches)}</dd>
    <dt>pruned branches</dt><dd>${html(prunedCount)}</dd>
    <dt>matched patterns</dt><dd>${html(patterns)}</dd>
    <dt>matched impressions</dt><dd>${html(impressions)}</dd>
    <dt>retrieval status</dt><dd>${html(status)}</dd>
    <dt>current step</dt><dd>${html(stepTitle)}</dd>
  `;
}

function renderResult() {
  const matches = collectMatches(state.queryEpisode);
  const best = matches.best;
  const visible = state.currentStep >= 4 && best;
  const confidence = visible ? Math.round(Number(best.impression.confidence) * 100) : 0;
  const summary = visible
    ? `RR-000001 selects ${best.impression.id}; RT-000001 records leaf activation, pruning, ranking, and result selection.`
    : "等待 Impression Convergence 後顯示。";

  els.resultSummary.innerHTML = `
    <div class="result-item">
      <strong>best impression</strong>
      <span>${visible ? html(`${best.impression.id} / ${best.impression.label}`) : "尚未收斂"}</span>
    </div>
    <div class="result-item">
      <strong>best pattern</strong>
      <span>${visible ? html(`${best.pattern.id} / ${best.pattern.label}`) : "尚未收斂"}</span>
    </div>
    <div class="result-item">
      <strong>confidence</strong>
      <span>${visible ? `${confidence}%` : "pending"}</span>
    </div>
    <div class="result-item">
      <strong>predicted next candidate</strong>
      <span>${visible ? "EP-32 / deterministic placeholder, not a prediction model" : "未啟用真實 Prediction"}</span>
    </div>
    <div class="result-item">
      <strong>retrieval result summary</strong>
      <span>${html(summary)}</span>
    </div>
  `;
}

function renderCountSequence() {
  const matches = collectMatches(state.queryEpisode);
  const best = matches.best;
  if (!best) {
    els.countSequence.innerHTML = `<div class="count-item"><strong>沒有可更新的 count sequence</strong><span>此 EpisodeCode 未命中任何 demo branch。</span></div>`;
    return;
  }

  const countActive = state.currentStep >= 5;
  const patternBefore = Number(best.pattern.supportCount);
  const patternAfter = countActive ? patternBefore + 1 : patternBefore;
  const impressionBefore = Number(best.impression.occurrenceCount);
  const impressionAfter = countActive ? impressionBefore + 1 : impressionBefore;
  const patternWidth = Math.min(100, patternAfter * 18);
  const impressionWidth = Math.min(100, impressionAfter * 16);

  els.countSequence.innerHTML = `
    <div class="count-bars">
      <div class="count-item">
        <strong>Pattern count sequence</strong>
        <span>${html(best.pattern.id)}: ${patternBefore} -> ${patternAfter}</span>
        <div class="count-track"><div class="count-fill" style="width:${patternWidth}%"></div></div>
      </div>
      <div class="count-item">
        <strong>Impression count sequence</strong>
        <span>${html(best.impression.id)}: ${impressionBefore} -> ${impressionAfter}</span>
        <div class="count-track"><div class="count-fill" style="width:${impressionWidth}%"></div></div>
      </div>
      <div class="count-item">
        <strong>updated repetition count</strong>
        <span>${countActive ? "Learning Gate approved demo update is visible." : "等待 step 6: Update Count Sequence。"}</span>
      </div>
    </div>
  `;
}

function validationPassState(key) {
  const chain = state.treeData.canonicalChain;
  const matches = collectMatches("EP-17");
  const checks = {
    sprint1: Boolean(state.treeData && state.validationData && state.treeData.retrievalSteps.length === 7),
    sprint2: chain.logs.map((log) => log.code).join(",") === "LOG-21,LOG-33" && chain.episode.code === "EP-17",
    sprint3: chain.episode.id === "EPI-000001" && chain.pattern === "PAT-000001" && chain.impression === "IMP-000001",
    sprint4: matches.best?.impression.id === "IMP-000001" && state.treeData.canonicalChain.retrieval.result === "RR-000001",
    sprint5: chain.learning.candidate === "LC-000001" && chain.learning.mutation === "MUT-000001" && chain.learning.audit === "AUD-000001"
  };
  return checks[key] ? "pass" : "fail";
}

function renderValidation() {
  els.validationGrid.innerHTML = Object.entries(state.validationData)
    .map(([key, item]) => {
      const status = state.validationStatuses[key] || item.status || "pending";
      return `
        <article class="validation-card ${status}">
          <span class="validation-status">${html(status)}</span>
          <h3>${html(item.title)}</h3>
          <p>${html(item.summary)}</p>
          <ul>
            ${item.examples.map((example) => `<li>${html(example)}</li>`).join("")}
          </ul>
        </article>
      `;
    })
    .join("");
}

function runValidation(key) {
  if (key === "all") {
    Object.keys(state.validationData).forEach((itemKey) => {
      state.validationStatuses[itemKey] = validationPassState(itemKey);
    });
  } else {
    state.validationStatuses[key] = validationPassState(key);
  }
  renderValidation();
}

function renderAll() {
  renderTree();
  renderFlow();
  renderProgress();
  renderResult();
  renderCountSequence();
  renderValidation();
}

function selectedEpisodeFromControls() {
  const manual = els.episodeInput.value.trim().toUpperCase();
  return manual || els.episodeSelect.value || state.treeData.defaultEpisodeCode;
}

function bindEvents() {
  els.episodeSelect.addEventListener("change", () => {
    state.queryEpisode = els.episodeSelect.value;
    els.episodeInput.value = state.queryEpisode;
    state.currentStep = -1;
    renderAll();
  });

  els.episodeInput.addEventListener("change", () => {
    state.queryEpisode = selectedEpisodeFromControls();
    state.currentStep = -1;
    renderAll();
  });

  els.randomButton.addEventListener("click", () => {
    const options = state.treeData.episodeOptions;
    const choice = options[Math.floor(Math.random() * options.length)];
    state.queryEpisode = choice.code;
    state.currentStep = -1;
    renderControls();
    renderAll();
  });

  els.startButton.addEventListener("click", () => {
    state.queryEpisode = selectedEpisodeFromControls();
    state.currentStep = 0;
    renderControls();
    renderAll();
  });

  els.stepButton.addEventListener("click", () => {
    state.queryEpisode = selectedEpisodeFromControls();
    if (state.currentStep < 0) {
      state.currentStep = 0;
    } else {
      state.currentStep = Math.min(state.currentStep + 1, state.treeData.retrievalSteps.length - 1);
    }
    renderControls();
    renderAll();
  });

  els.resetButton.addEventListener("click", () => {
    state.queryEpisode = state.treeData.defaultEpisodeCode;
    state.currentStep = -1;
    renderControls();
    renderAll();
  });

  els.runCanonicalButton.addEventListener("click", () => {
    state.queryEpisode = "EP-17";
    state.currentStep = state.treeData.retrievalSteps.length - 1;
    renderControls();
    runValidation("all");
    renderAll();
  });

  document.querySelectorAll("[data-validation]").forEach((button) => {
    button.addEventListener("click", () => runValidation(button.dataset.validation));
  });
}

async function init() {
  els.dataStatus = document.querySelector("#dataStatus");
  els.treeCanvas = document.querySelector("#treeCanvas");
  els.flowSteps = document.querySelector("#flowSteps");
  els.episodeSelect = document.querySelector("#episodeSelect");
  els.episodeInput = document.querySelector("#episodeInput");
  els.randomButton = document.querySelector("#randomButton");
  els.startButton = document.querySelector("#startButton");
  els.stepButton = document.querySelector("#stepButton");
  els.resetButton = document.querySelector("#resetButton");
  els.runCanonicalButton = document.querySelector("#runCanonicalButton");
  els.progressList = document.querySelector("#progressList");
  els.resultSummary = document.querySelector("#resultSummary");
  els.countSequence = document.querySelector("#countSequence");
  els.validationGrid = document.querySelector("#validationGrid");

  const [treeData, validationData] = await Promise.all([
    loadJson("data/demo_memory_tree.json", FALLBACK_TREE_DATA),
    loadJson("data/demo_validation_cases.json", FALLBACK_VALIDATION_DATA)
  ]);
  state.treeData = treeData;
  state.validationData = validationData;
  state.queryEpisode = treeData.defaultEpisodeCode;

  els.dataStatus.textContent = window.location.protocol === "file:"
    ? "使用 embedded demo data"
    : "demo JSON loaded";

  renderControls();
  renderAll();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
