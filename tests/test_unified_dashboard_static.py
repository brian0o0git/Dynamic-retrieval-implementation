import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WEB_DASHBOARD = ROOT / "web_dashboard"


def test_unified_three_page_navigation_contract():
    html = (WEB_DASHBOARD / "index.html").read_text(encoding="utf-8")
    assert 'data-page-tab="proposal"' in html
    assert 'data-page-tab="learning"' in html
    assert 'data-page-tab="retrieval"' in html
    assert 'data-page="proposal"' in html
    assert 'data-page="learning"' in html
    assert 'data-page="retrieval"' in html


def test_unified_dashboard_state_seed_contract():
    seed = json.loads((WEB_DASHBOARD / "data" / "dashboard_seed_state.json").read_text(encoding="utf-8"))
    assert set(seed) >= {
        "codebooks",
        "proposalState",
        "memoryState",
        "retrievalState",
        "learningState",
        "uiState",
    }
    assert seed["codebooks"]["canonicalMappings"]["KAN->XUN"] == "LOG-21"
    assert seed["codebooks"]["canonicalMappings"]["XUN->QIAN"] == "LOG-33"
    assert seed["codebooks"]["canonicalMappings"]["KAN->QIAN"] == "EP-17"
    assert [entry["id"] for entry in seed["codebooks"]["baguaOrder"]] == ["QIAN", "LI", "KAN", "KUN", "XUN", "GEN", "ZHEN", "DUI"]
    assert seed["learningState"]["autoGate"]["mode"] == "assisted_auto"
    assert seed["retrievalState"]["playback"]["intervalMs"] == 1000


def test_unified_dashboard_frontend_helpers_and_broadcasts():
    script = (WEB_DASHBOARD / "app.js").read_text(encoding="utf-8")
    required = (
        "resolveLogCode",
        "resolveEpisodeCode",
        "resolveSemanticHexagramRef",
        "resolveBaguaExternalState",
        "resolveSixiangMode",
        "resolveBasinRouteEvidence",
        "getLogSemanticCard",
        "getEpisodeSemanticCard",
        "buildLogSemanticCard",
        "buildEpisodeSemanticCard",
        "resolveBaguaExternalField",
        "resolvePositionSixiangMode",
        "loadBaguaCodebook",
        "buildCodeLookupTables",
        "pairToLogCode",
        "logCodeToPair",
        "loadSemanticHexagramCodebook",
        "resolveSemanticByCodeRef",
        "resolveSemanticByBaguaPair",
        "resolveLogSemantic",
        "resolveEpisodeSemantic",
        "onProposalGenerated",
        "onMemoryMutationApplied",
        "onRetrievalCompleted",
        "runAutoJudge",
        "resolveFiveElementCycleRoute",
        "startRetrievalAutoplay",
    )
    for token in required:
        assert token in script
    assert "LOG-33" in script
    assert "LOG-37" in script
    assert "EpisodeCode 不取代 LogSequence" in script
    assert "transition" + "_path" not in script


def test_unified_retrieval_page_preserves_seven_step_flow():
    script = (WEB_DASHBOARD / "app.js").read_text(encoding="utf-8")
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


def test_unified_retrieval_stepper_controls_exist():
    html = (WEB_DASHBOARD / "index.html").read_text(encoding="utf-8")
    script = (WEB_DASHBOARD / "app.js").read_text(encoding="utf-8")
    assert 'id="runRetrievalButton"' in html
    assert 'id="retrievalStepButton"' in html
    assert 'id="retrievalResetButton"' in html
    assert 'id="retrievalAutoplayButton"' in html
    assert 'id="retrievalPauseButton"' in html
    assert 'id="retrievalStopButton"' in html
    assert 'id="retrievalLoopToggle"' in html
    assert "advanceRetrievalStep" in script
    assert "resetRetrievalStepper" in script
    assert "finalizeRetrieval" in script


def test_unified_retrieval_v13_visual_step_contract():
    script = (WEB_DASHBOARD / "app.js").read_text(encoding="utf-8")
    assert "renderRetrievalResultV13" in script
    assert "renderCountSequenceV13" in script
    assert "data-step-title" in script
    assert "visualState" in script
    assert "applyBranchPruning" in script
    assert "prunedImpressions" in script
    assert "prunedPatterns" in script
    assert "prunedEpisodes" in script
    assert "五行循環路徑" in script


def test_unified_dashboard_has_semantic_popup_and_validation_panel():
    html = (WEB_DASHBOARD / "index.html").read_text(encoding="utf-8")
    assert 'id="semanticDialog"' in html
    assert 'id="validationGrid"' in html
    assert 'id="autoJudgePanel"' in html
    assert 'data-popup-kind="episode"' in html
    assert 'data-popup-kind="retrieval-episode"' in html
    assert 'data/cb05_logcode64.js' in html
    assert 'data/cb06_episodecode64.js' in html
    assert 'data/cb04_route_candidates.js' in html
    assert 'data/cb07_semantic_hexagram64.js' in html


def test_unified_dashboard_loads_cb07_export_not_demo_only():
    script = (WEB_DASHBOARD / "app.js").read_text(encoding="utf-8")
    assert "window.CB07_SEMANTIC_HEXAGRAM64?.entries" in script
    assert "resolveSemanticByPair" in script
    assert "CB-07 語意尚未建立。" in script
