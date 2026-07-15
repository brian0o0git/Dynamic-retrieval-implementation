import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WEB_DASHBOARD = ROOT / "web_dashboard"


def read_text(relative):
    return (WEB_DASHBOARD / relative).read_text(encoding="utf-8")


def read_json(relative):
    return json.loads((WEB_DASHBOARD / relative).read_text(encoding="utf-8"))


def test_unified_dashboard_files_exist():
    for relative in (
        "index.html",
        "styles.css",
        "app.js",
        "data/dashboard_seed_state.json",
        "data/cb01_external_bagua.json",
        "data/cb01_external_bagua.js",
        "data/cb02_sixiang.json",
        "data/cb02_sixiang.js",
        "data/cb03_bagua_position_modes.json",
        "data/cb03_bagua_position_modes.js",
        "data/cb04_route_candidates.json",
        "data/cb04_route_candidates.js",
        "data/cb05_logcode64.json",
        "data/cb05_logcode64.js",
        "data/cb06_episodecode64.json",
        "data/cb06_episodecode64.js",
        "data/cb07_semantic_hexagram64.json",
        "data/cb07_semantic_hexagram64.js",
        "README-unified-dashboard.md",
    ):
        assert (WEB_DASHBOARD / relative).exists()


def test_dashboard_html_references_static_assets_and_three_pages():
    html = read_text("index.html")
    assert '<meta charset="UTF-8"' in html
    assert 'href="styles.css"' in html
    assert 'src="data/cb07_semantic_hexagram64.js"' in html
    assert 'src="app.js"' in html
    for page_id in ("page-proposal", "page-learning", "page-retrieval"):
        assert f'id="{page_id}"' in html
    for control_id in (
        "proposalLogRows",
        "activeCandidatePanel",
        "retrievalLogRows",
        "retrievalStepButton",
        "retrievalResetButton",
        "retrievalAutoplayButton",
        "retrievalProgressPanel",
        "autoGateModeSelect",
        "autoJudgePanel",
        "validationGrid",
        "semanticDialog",
    ):
        assert f'id="{control_id}"' in html


def test_seed_state_contains_dashboard_state_sections():
    data = read_json("data/dashboard_seed_state.json")
    for section in (
        "codebooks",
        "proposalState",
        "memoryState",
        "retrievalState",
        "learningState",
        "uiState",
    ):
        assert section in data
    assert data["proposalState"]["logRows"] == [
        {"lower": "KAN", "upper": "XUN"},
        {"lower": "XUN", "upper": "QIAN"},
    ]
    assert data["memoryState"]["logs"] == ["LOG-21", "LOG-33"]
    assert set(data["retrievalState"]["visualState"]) == {
        "activeEpisodes",
        "matchedPatterns",
        "matchedImpressions",
        "prunedImpressions",
        "prunedPatterns",
        "prunedEpisodes",
        "convergedImpression",
        "updatedPattern",
    }


def test_seed_state_preserves_canonical_mappings_and_log_sequence():
    data = read_json("data/dashboard_seed_state.json")
    assert [entry["id"] for entry in data["codebooks"]["baguaOrder"]] == ["QIAN", "LI", "KAN", "KUN", "XUN", "GEN", "ZHEN", "DUI"]
    mappings = data["codebooks"]["canonicalMappings"]
    assert mappings["KAN->XUN"] == "LOG-21"
    assert mappings["XUN->QIAN"] == "LOG-33"
    assert mappings["KAN->QIAN"] == "EP-17"
    episode = data["memoryState"]["impressions"][0]["patterns"][0]["episodes"][0]
    assert episode["code"] == "EP-17"
    assert episode["logSequence"] == ["LOG-21", "LOG-33"]


def test_frontend_defines_required_state_handoff_and_lookup_helpers():
    script = read_text("app.js")
    for token in (
        "DashboardState",
        "localStorage",
        "resolveLogCode",
        "resolveEpisodeCode",
        "resolveBaguaExternalField",
        "resolvePositionSixiangMode",
        "loadBaguaCodebook",
        "buildCodeLookupTables",
        "pairToLogCode",
        "logCodeToPair",
        "resolveSemanticSummaryForLog",
        "resolveSemanticSummaryForEpisode",
        "loadSemanticHexagramCodebook",
        "resolveSemanticByCodeRef",
        "resolveSemanticByPair",
        "resolveSemanticByBaguaPair",
        "resolveLogSemantic",
        "resolveEpisodeSemantic",
        "buildLogSemanticCard",
        "buildEpisodeSemanticCard",
        "onProposalGenerated",
        "onMemoryMutationApplied",
        "onRetrievalCompleted",
    ):
        assert token in script


def test_page_three_preserves_original_retrieval_panels_and_steps():
    html = read_text("index.html")
    script = read_text("app.js")
    for control_id in (
        "retrievalLogRows",
        "retrievalProgressPanel",
        "retrievalResultPanel",
        "countSequence",
        "retrievalFlow",
    ):
        assert f'id="{control_id}"' in html
    for step in (
        "New Episode Code In",
        "Leaf Activation",
        "Pattern Matching",
        "Branch Pruning",
        "Impression Convergence",
        "Update Count Sequence",
        "Retrieval Complete",
    ):
        assert step in script


def test_page_three_stepper_does_not_auto_complete():
    script = read_text("app.js")
    assert "function advanceRetrievalStep" in script
    assert "function resetRetrievalStepper" in script
    run_body = script.split("function runRetrieval()", 1)[1].split("function advanceRetrievalStep", 1)[0]
    assert "finalizeRetrieval" not in run_body
    assert 'status = "running"' in run_body
    assert "currentStep = 1" in run_body
    advance_body = script.split("function advanceRetrievalStep", 1)[1].split("function resetRetrievalStepper", 1)[0]
    assert "finalizeRetrieval" in advance_body
    assert "RETRIEVAL_STEPS.length" in advance_body


def test_page_three_v13_stepper_chinese_labels_and_branch_pruning():
    script = read_text("app.js")
    styles = read_text("styles.css")
    for label in (
        "Episode Code 輸入",
        "葉節點啟動",
        "Pattern 比對",
        "分支剪枝",
        "Impression 收斂",
        "Count Sequence 更新",
        "檢索完成",
    ):
        assert label in script
    for helper in (
        "computeActiveEpisodeNodes",
        "computeMatchedPatterns",
        "computeMatchedImpressions",
        "computePrunedBranches",
        "applyLeafActivation",
        "applyPatternMatching",
        "applyBranchPruning",
        "applyImpressionConvergence",
        "applyCountSequenceUpdate",
        "resetRetrievalVisualState",
    ):
        assert f"function {helper}" in script
    assert "node-pruned" in script
    assert "branch-pruned" in script
    assert "edge-pruned" in script
    assert "opacity: 0.14" in styles


def test_page_three_v13_semantic_popup_hides_semhex_and_shows_cycle_path():
    script = read_text("app.js")
    popup_body = script.split("function semanticCardMarkup", 1)[1].split("function showSemanticPopup", 1)[0]
    assert "五行循環路徑" in popup_body
    assert "cyclePathMarkup(card.lowerCyclePath)" in popup_body
    assert "CB-07 clean summary" not in popup_body
    assert "card.semanticRef" not in popup_body
    assert "SEMHEX" not in popup_body
    assert "Yi Reference" not in popup_body
    assert "cleanDisplayText(card.summary" in popup_body


def test_cb07_semantic_data_loaded_for_dashboard_and_rows_are_clean():
    data = read_json("data/cb07_semantic_hexagram64.json")
    script = read_text("app.js")
    assert data["entry_count"] == 64
    assert data["entries"]["SEMHEX-08"]["log_code"] == "LOG-08"
    assert data["entries"]["SEMHEX-08"]["lower_bagua"] == "QIAN"
    assert data["entries"]["SEMHEX-08"]["upper_bagua"] == "DUI"
    assert "window.CB07_SEMANTIC_HEXAGRAM64?.entries" in script
    assert "window.CB05_LOGCODE64?.entries" in script
    assert "window.CB06_EPISODECODE64?.entries" in script
    assert "window.CB04_ROUTE_CANDIDATES?.routes" in script
    log_builder_body = script.split("function renderLogBuilder", 1)[1].split("function renderContinuity", 1)[0]
    assert "pairDisplayLabel(row.lower, row.upper)" in log_builder_body
    assert "SEMHEX" not in log_builder_body
    assert "semanticRef" not in log_builder_body
    assert "語意摘要尚未建立" not in log_builder_body


def test_frontend_contains_unified_validation_requirements():
    script = read_text("app.js")
    for text in (
        "三個頁面存在",
        "Page1 產生的 proposal 會出現在 Page2",
        "Page2 tree update 會出現在 Page3",
        "Page3 retrieval result 會回到 Page1 dropdown",
        "Page3 Episode input 使用 LogSequence builder",
        "LOG-21 / LOG-33 正確",
        "EP-17 正確",
        "Semantic popup 無亂碼",
        "XUN -> QIAN 是 LOG-33，不是 LOG-37",
        "EpisodeCode 不取代 LogSequence",
        "basin_route_evidence 不是 external_transition",
    ):
        assert text in script


def test_semantic_popup_uses_curated_cards_without_main_route_fields():
    script = read_text("app.js")
    assert "semanticCardMarkup" in script
    assert "外部水火木" in script
    assert "內部 Sixiang mode" in script
    assert "敺?颲刻??西粥???瑟輔??" in script
    popup_body = script.split("function semanticCardMarkup", 1)[1].split("function showSemanticPopup", 1)[0]
    assert "externalTransition" not in popup_body
    assert "basinRouteEvidence" not in popup_body


def test_unified_assets_avoid_disallowed_runtime_stack():
    combined = "\n".join(
        read_text(relative)
        for relative in (
            "index.html",
            "styles.css",
            "app.js",
            "data/dashboard_seed_state.json",
            "README-unified-dashboard.md",
        )
    )
    forbidden_terms = (
        "Fast" + "API",
        "Fla" + "sk",
        "ex" + "press",
        "sql" + "ite",
        "data" + "base",
        "vec" + "tor",
        "Dream" + "er",
        "RS" + "SM",
        "Prediction " + "model",
        "Simulation " + "model",
        "transition" + "_path",
    )
    for forbidden in forbidden_terms:
        assert forbidden not in combined
