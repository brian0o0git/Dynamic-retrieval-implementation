import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WEB_DASHBOARD = ROOT / "web_dashboard"


def test_web_dashboard_files_exist():
    for relative in (
        "index.html",
        "styles.css",
        "app.js",
        "data/demo_memory_tree.json",
        "data/demo_validation_cases.json",
        "README.md",
    ):
        assert (WEB_DASHBOARD / relative).exists()


def test_dashboard_html_references_static_assets():
    html = (WEB_DASHBOARD / "index.html").read_text(encoding="utf-8")
    assert 'href="styles.css"' in html
    assert 'src="app.js"' in html
    assert "記憶樹" in html
    assert "Sprint 驗證面板" in html


def test_demo_memory_tree_contains_canonical_chain():
    data = json.loads((WEB_DASHBOARD / "data/demo_memory_tree.json").read_text(encoding="utf-8"))
    chain = data["canonicalChain"]
    assert [log["code"] for log in chain["logs"]] == ["LOG-21", "LOG-33"]
    assert chain["episode"]["code"] == "EP-17"
    assert chain["pattern"] == "PAT-000001"
    assert chain["impression"] == "IMP-000001"
    assert chain["retrieval"] == {"query": "RQ-000001", "result": "RR-000001", "trace": "RT-000001"}
    assert chain["learning"] == {"candidate": "LC-000001", "mutation": "MUT-000001", "audit": "AUD-000001"}


def test_demo_tree_has_real_hierarchy_not_table_only():
    data = json.loads((WEB_DASHBOARD / "data/demo_memory_tree.json").read_text(encoding="utf-8"))
    assert len(data["impressions"]) == 3
    assert all(impression["patterns"] for impression in data["impressions"])
    assert all(pattern["episodes"] for impression in data["impressions"] for pattern in impression["patterns"])


def test_frontend_logic_mentions_highlight_pruning_and_validation():
    app = (WEB_DASHBOARD / "app.js").read_text(encoding="utf-8")
    assert "pruned" in app
    assert "activeEpisodes" in app
    assert "activePatterns" in app
    assert "activeImpressions" in app
    assert "runValidation" in app
