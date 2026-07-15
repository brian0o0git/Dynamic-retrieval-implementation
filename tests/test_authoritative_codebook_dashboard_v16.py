import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WEB_DASHBOARD = ROOT / "web_dashboard"
DATA = WEB_DASHBOARD / "data"


def read_json(relative):
    return json.loads((DATA / relative).read_text(encoding="utf-8"))


def test_authoritative_codebook_exports_have_required_counts():
    expected = {
        "cb01_external_bagua.json": 8,
        "cb02_sixiang.json": 4,
        "cb03_bagua_position_modes.json": 16,
        "cb04_route_candidates.json": 35,
        "cb05_logcode64.json": 64,
        "cb06_episodecode64.json": 64,
        "cb07_semantic_hexagram64.json": 64,
    }
    for filename, count in expected.items():
        payload = read_json(filename)
        assert payload["entry_count"] == count
        assert (DATA / filename.replace(".json", ".js")).exists()


def test_cb05_cb06_drive_log_and_episode_lookup_pairs():
    cb01 = read_json("cb01_external_bagua.json")["entries"]
    cb05 = read_json("cb05_logcode64.json")["entries"]
    cb06 = read_json("cb06_episodecode64.json")["entries"]

    assert [entry["id"] for entry in cb01] == ["QIAN", "LI", "KAN", "KUN", "XUN", "GEN", "ZHEN", "DUI"]
    assert cb05["LOG-08"]["lower_bagua"] == "QIAN"
    assert cb05["LOG-08"]["upper_bagua"] == "DUI"
    assert cb05["LOG-21"]["lower_bagua"] == "KAN"
    assert cb05["LOG-21"]["upper_bagua"] == "XUN"
    assert cb05["LOG-33"]["lower_bagua"] == "XUN"
    assert cb05["LOG-33"]["upper_bagua"] == "QIAN"
    assert cb05["LOG-33"]["source"] == "CB-05"

    assert cb06["EP-08"]["lower_bagua"] == "QIAN"
    assert cb06["EP-08"]["upper_bagua"] == "DUI"
    assert cb06["EP-17"]["lower_bagua"] == "KAN"
    assert cb06["EP-17"]["upper_bagua"] == "QIAN"
    assert cb06["EP-17"]["source"] == "CB-06"


def test_cb04_stable_route_is_available_for_kan_defense_mode():
    routes = read_json("cb04_route_candidates.json")["routes"]
    kan_defense = [
        route for route in routes
        if route["bagua"] == "KAN" and route["internal_mode_bits"] == "10"
    ]

    assert kan_defense
    assert kan_defense[0]["stability"] == "stable"
    assert kan_defense[0]["source"] == "CB-04"
    assert kan_defense[0]["route_path"]

    xun_expert = [
        route for route in routes
        if route["bagua"] == "XUN" and route["internal_mode_bits"] == "11"
    ]
    assert xun_expert
    assert not any(route["stability"] == "stable" for route in xun_expert)
    assert xun_expert[0]["stability"] == "unstable"


def test_dashboard_loads_authoritative_codebook_exports_before_app():
    html = (WEB_DASHBOARD / "index.html").read_text(encoding="utf-8")
    ordered_assets = [
        "data/cb01_external_bagua.js",
        "data/cb02_sixiang.js",
        "data/cb03_bagua_position_modes.js",
        "data/cb04_route_candidates.js",
        "data/cb05_logcode64.js",
        "data/cb06_episodecode64.js",
        "data/cb07_semantic_hexagram64.js",
        "app.js",
    ]
    positions = [html.index(asset) for asset in ordered_assets]
    assert positions == sorted(positions)


def test_frontend_uses_codebook_lookup_auto_gate_and_retrieval_playback():
    script = (WEB_DASHBOARD / "app.js").read_text(encoding="utf-8")
    for token in (
        "window.CB05_LOGCODE64?.entries",
        "window.CB06_EPISODECODE64?.entries",
        "window.CB04_ROUTE_CANDIDATES?.routes",
        "window.CB01_EXTERNAL_BAGUA?.entries",
        "window.CB03_BAGUA_POSITION_MODES?.entries",
        "buildCodeLookupTables",
        "pairToLogCode",
        "pairToEpisodeCode",
        "logCodeToPair",
        "episodeCodeToPair",
        "codebookEntryByPair",
        "findCB04Routes",
        "resolveFiveElementCycleRoute",
        "runAutoJudge",
        "scoreProposalFromLogSequence",
        "motifCounters",
        "startRetrievalAutoplay",
        "retrievalAutoplayTick",
        "pauseRetrievalAutoplay",
        "stopRetrievalAutoplay",
    ):
        assert token in script


def test_seed_state_contains_v16_runtime_defaults():
    seed = json.loads((DATA / "dashboard_seed_state.json").read_text(encoding="utf-8"))
    assert seed["learningState"]["autoGate"]["mode"] == "assisted_auto"
    assert seed["learningState"]["autoGate"]["motifCounters"] == {}
    assert seed["retrievalState"]["playback"] == {
        "intervalMs": 1000,
        "loop": False,
        "running": False,
    }
