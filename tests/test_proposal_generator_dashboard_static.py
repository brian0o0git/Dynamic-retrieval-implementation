import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WEB_DASHBOARD = ROOT / "web_dashboard"


def read_json(relative):
    return json.loads((WEB_DASHBOARD / relative).read_text(encoding="utf-8"))


def test_proposal_generator_files_exist():
    for relative in (
        "proposal_generator.html",
        "proposal_generator.css",
        "proposal_generator.js",
        "data/demo_proposal_generator.json",
        "README-proposal-generator.md",
    ):
        assert (WEB_DASHBOARD / relative).exists()


def test_proposal_generator_html_references_assets_and_controls():
    page = (WEB_DASHBOARD / "proposal_generator.html").read_text(encoding="utf-8")
    assert 'href="proposal_generator.css"' in page
    assert 'src="proposal_generator.js"' in page
    for control_id in (
        "scenarioSelect",
        "logRows",
        "addLogButton",
        "episodeBadge",
        "retrievalSelect",
        "impressionSelect",
        "patternSelect",
        "routingSelect",
        "decisionCard",
        "generatePreviewButton",
        "sendGateButton",
        "candidatePreview",
        "validationList",
        "proposalHistory",
        "semanticDialog",
    ):
        assert f'id="{control_id}"' in page


def test_demo_data_contains_canonical_mapping_inputs():
    data = read_json("data/demo_proposal_generator.json")
    order = data["baguaOrder"]
    assert [item["id"] for item in order] == ["QIAN", "DUI", "LI", "ZHEN", "XUN", "KAN", "GEN", "KUN"]
    assert next(item for item in order if item["id"] == "QIAN")["bits"] == "111"
    assert next(item for item in order if item["id"] == "LI")["bits"] == "010"
    assert next(item for item in order if item["id"] == "XUN")["bits"] == "110"
    assert data["canonicalLogs"] == [
        {
            "logCode": "LOG-21",
            "lowerBagua": "LI",
            "upperBagua": "XUN",
            "semanticRef": "SEMHEX-21",
            "semanticSummary": "canonical first Log",
        },
        {
            "logCode": "LOG-33",
            "lowerBagua": "XUN",
            "upperBagua": "QIAN",
            "semanticRef": "SEMHEX-33",
            "semanticSummary": "canonical second Log",
        },
    ]
    assert data["canonicalEpisode"]["episodeCode"] == "EP-17"
    assert data["canonicalEpisode"]["logSequence"] == ["LOG-21", "LOG-33"]


def test_demo_data_contains_routing_and_semantic_popup_content():
    data = read_json("data/demo_proposal_generator.json")
    retrieval_ids = {item["id"] for item in data["retrievalResults"]}
    scenario_ids = {item["id"] for item in data["scenarioModes"]}
    assert {"RR-000001", "RR-000002", "RR-000003", "RR-BLOCK-001"}.issubset(retrieval_ids)
    assert {
        "update_pattern",
        "create_pattern",
        "create_impression",
        "correct_pattern",
        "correct_impression",
        "direct_mutation",
    }.issubset(scenario_ids)
    assert {"LOG-21", "LOG-33", "EP-17"}.issubset(data["semanticEntries"])
    assert "basin_route_evidence" in data["semanticEntries"]["LOG-21"]["basinRouteEvidence"]
    assert "external_transition" in data["semanticEntries"]["LOG-21"]["externalTransition"]


def test_frontend_defines_visible_proposal_generation_flow():
    script = (WEB_DASHBOARD / "proposal_generator.js").read_text(encoding="utf-8")
    for token in (
        "resolveLogCode",
        "resolveEpisodeCode",
        "validateContinuity",
        "deriveEpisode",
        "decideProposalType",
        "buildCandidate",
        "generatePreview",
        "sendToGate",
        "proposalHistory",
        "openSemanticPopup",
        "semanticRowsForLog",
        "semanticRowsForEpisode",
        "learningCandidateCounter",
        "patternCandidateCounter",
        "impressionCandidateCounter",
        "episodeCandidateCounter",
    ):
        assert token in script
    assert "LOG-37" in script
    assert "LOG-33, not LOG-37" in script
    assert "transition" + "_path" not in script


def test_proposal_generator_avoids_disallowed_runtime_stack():
    combined = "\n".join(
        path.read_text(encoding="utf-8")
        for path in (
            WEB_DASHBOARD / "proposal_generator.html",
            WEB_DASHBOARD / "proposal_generator.css",
            WEB_DASHBOARD / "proposal_generator.js",
            WEB_DASHBOARD / "data" / "demo_proposal_generator.json",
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
