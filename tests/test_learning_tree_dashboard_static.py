import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WEB_DASHBOARD = ROOT / "web_dashboard"


def read_json(relative):
    return json.loads((WEB_DASHBOARD / relative).read_text(encoding="utf-8"))


def test_learning_tree_dashboard_files_exist():
    for relative in (
        "learning_tree.html",
        "learning_tree.css",
        "learning_tree.js",
        "data/demo_learning_tree_updates.json",
        "data/demo_growth_templates.json",
        "data/demo_mutation_audit_cases.json",
        "README-learning-tree.md",
    ):
        assert (WEB_DASHBOARD / relative).exists()


def test_learning_tree_html_references_assets_and_repeatable_controls():
    page = (WEB_DASHBOARD / "learning_tree.html").read_text(encoding="utf-8")
    assert 'href="learning_tree.css"' in page
    assert 'src="learning_tree.js"' in page
    for control_id in (
        "categorySelect",
        "scenarioSelect",
        "autoIdToggle",
        "proposalButton",
        "approveButton",
        "rejectButton",
        "mutationButton",
        "auditButton",
        "updateTreeButton",
        "fullFlowButton",
        "repeatButton",
        "addPatternButton",
        "addImpressionButton",
        "resetScenarioButton",
        "resetSessionButton",
        "replayHistoryButton",
        "diffButton",
        "runAllValidationButton",
        "growthSummary",
        "growthHistory",
    ):
        assert f'id="{control_id}"' in page


def test_learning_tree_demo_has_twenty_grouped_scenarios():
    data = read_json("data/demo_learning_tree_updates.json")
    categories = {category["id"] for category in data["scenarioCategories"]}
    assert categories == {"pattern-growth", "new-pattern", "new-impression", "revision", "blocked"}
    assert len(data["scenarios"]) == 20
    assert {scenario["category"] for scenario in data["scenarios"]} == categories
    assert sum(1 for scenario in data["scenarios"] if scenario["blocked"]) == 4
    assert sum(1 for scenario in data["scenarios"] if scenario["category"] == "pattern-growth") == 4
    assert sum(1 for scenario in data["scenarios"] if scenario["category"] == "new-pattern") == 4
    assert sum(1 for scenario in data["scenarios"] if scenario["category"] == "new-impression") == 4
    assert sum(1 for scenario in data["scenarios"] if scenario["category"] == "revision") == 4


def test_learning_tree_demo_supports_pattern_and_impression_growth():
    data = read_json("data/demo_learning_tree_updates.json")
    templates = read_json("data/demo_growth_templates.json")
    action_types = {scenario["actionType"] for scenario in data["scenarios"]}
    assert {"create-pattern", "create-impression", "create-impression-multi"}.issubset(action_types)
    assert {"reinforce-support", "reinforce-occurrence", "add-episode-ref", "reinforce-both"}.issubset(action_types)
    assert templates["newPatternTemplate"]["support_metrics"] == {"support_count": 1, "occurrence_count": 1}
    assert templates["newImpressionTemplate"]["consolidation_metrics"]["support_pattern_count"] == 1


def test_learning_tree_canonical_ids_are_present():
    data = read_json("data/demo_learning_tree_updates.json")
    chain = data["canonicalChain"]
    assert [log["code"] for log in chain["logs"]] == ["LOG-21", "LOG-33"]
    assert chain["episode"]["code"] == "EP-17"
    assert chain["pattern"] == "PAT-000001"
    assert chain["impression"] == "IMP-000001"
    assert chain["retrieval"] == {"query": "RQ-000001", "result": "RR-000001", "trace": "RT-000001"}
    assert chain["learning"] == {"candidate": "LC-000001", "mutation": "MUT-000001", "audit": "AUD-000001"}


def test_blocked_mutations_and_append_only_audit_are_represented():
    data = read_json("data/demo_learning_tree_updates.json")
    audit = read_json("data/demo_mutation_audit_cases.json")
    blocked_reasons = " ".join(scenario.get("blockedReason", "") for scenario in data["scenarios"])
    assert "RetrievalResult" in blocked_reasons
    assert "approved LearningCandidate" in blocked_reasons
    assert "MutationRecord" in blocked_reasons
    assert "deprecated / ambiguous field" in blocked_reasons
    assert all(item["append_only"] is True for item in audit["initialAuditTrail"])
    assert all(item["append_only"] is True for item in audit["auditTemplates"].values())


def test_learning_tree_preserves_source_refs_and_evidence_boundaries():
    data = read_json("data/demo_learning_tree_updates.json")
    tree_text = json.dumps(data["initialTree"], ensure_ascii=False)
    assert "source_episode_refs" in tree_text
    assert "source_pattern_refs" in tree_text
    assert "external_transition and basin_route_evidence remain separated" in data["validationChecks"]
    assert "transition" + "_path" not in json.dumps(data)


def test_learning_tree_frontend_defines_repeatable_governance_flow():
    script = (WEB_DASHBOARD / "learning_tree.js").read_text(encoding="utf-8")
    for token in (
        "scenarioRunCounter",
        "candidateCounter",
        "mutationCounter",
        "auditCounter",
        "patternCounter",
        "impressionCounter",
        "runProposal",
        "approveCurrentRun",
        "applyMutation",
        "appendAudit",
        "updateTree",
        "runFullFlow",
        "repeatScenario",
        "nextPattern",
        "nextImpression",
        "growthSummary",
        "blockedCounter",
    ):
        assert token in script
    assert "transition" + "_path" not in script


def test_learning_tree_static_assets_avoid_disallowed_runtime_stack():
    combined = "\n".join(
        path.read_text(encoding="utf-8")
        for path in (
            WEB_DASHBOARD / "learning_tree.html",
            WEB_DASHBOARD / "learning_tree.css",
            WEB_DASHBOARD / "learning_tree.js",
        )
    )
    forbidden_terms = (
        "Fast" + "API",
        "Fla" + "sk",
        "ex" + "press",
        "sql" + "ite",
        "data" + "base",
        "vec" + "tor",
    )
    for forbidden in forbidden_terms:
        assert forbidden not in combined
