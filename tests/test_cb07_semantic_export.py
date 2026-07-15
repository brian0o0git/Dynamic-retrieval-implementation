import importlib.util
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "export_cb07_semantics.py"
CB07_JSON = ROOT / "web_dashboard" / "data" / "cb07_semantic_hexagram64.json"


def load_exporter():
    spec = importlib.util.spec_from_file_location("export_cb07_semantics", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_cb07_source_exists_and_parser_extracts_64_entries():
    exporter = load_exporter()
    assert exporter.CB07_PATH.exists()
    markdown = exporter.CB07_PATH.read_text(encoding="utf-8")
    entries = exporter.parse_cb07(markdown)
    assert len(entries) == 64
    assert entries["SEMHEX-21"]["log_code"] == "LOG-21"
    assert entries["SEMHEX-33"]["log_code"] == "LOG-33"


def test_cb07_exported_json_preserves_row_major_examples():
    payload = json.loads(CB07_JSON.read_text(encoding="utf-8"))
    assert payload["entry_count"] == 64
    entries = payload["entries"]
    assert entries["SEMHEX-08"]["log_code"] == "LOG-08"
    assert entries["SEMHEX-08"]["lower_bagua"] == "QIAN"
    assert entries["SEMHEX-08"]["upper_bagua"] == "DUI"
    assert entries["SEMHEX-21"]["lower_bagua"] == "KAN"
    assert entries["SEMHEX-21"]["upper_bagua"] == "XUN"
    assert entries["SEMHEX-33"]["lower_bagua"] == "XUN"
    assert entries["SEMHEX-33"]["upper_bagua"] == "QIAN"


def test_cb07_exported_json_has_clean_display_summaries():
    payload = json.loads(CB07_JSON.read_text(encoding="utf-8"))
    summaries = [entry["display_summary"] for entry in payload["entries"].values()]
    assert all(summary for summary in summaries)
    assert len(set(summaries)) > 32
    forbidden = ("undefined", "null", "NaN", "Yi Reference", "semanticRef", "SEMHEX-")
    for summary in summaries:
        for token in forbidden:
            assert token not in summary
