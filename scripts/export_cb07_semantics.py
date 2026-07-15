"""Export CB-07 SemanticHexagram64 markdown into dashboard JSON."""

from __future__ import annotations

import json
import os
import re
from pathlib import Path


BAGUA_ORDER = [
    {"id": "QIAN", "label": "乾", "bits": "111"},
    {"id": "DUI", "label": "兌", "bits": "101"},
    {"id": "KAN", "label": "坎", "bits": "010"},
    {"id": "KUN", "label": "坤", "bits": "000"},
    {"id": "XUN", "label": "巽", "bits": "110"},
    {"id": "GEN", "label": "艮", "bits": "100"},
    {"id": "ZHEN", "label": "震", "bits": "001"},
    {"id": "LI", "label": "離", "bits": "011"},
]

REPO_ROOT = Path(os.environ.get("MEMORY_REPO_ROOT", Path(__file__).resolve().parents[1]))
CB07_PATH = REPO_ROOT / "docs" / "codebooks" / "CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md"
OUTPUT_PATH = REPO_ROOT / "web_dashboard" / "data" / "cb07_semantic_hexagram64.json"
JS_OUTPUT_PATH = REPO_ROOT / "web_dashboard" / "data" / "cb07_semantic_hexagram64.js"


def split_markdown_row(line: str) -> list[str]:
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def is_corrupted_text(value: str) -> bool:
    text = (value or "").strip()
    if not text:
        return True
    if text in {"??", "?->?", "undefined", "null", "NaN"}:
        return True
    if re.search(r"Yi Reference|semanticRef|SEMHEX-\d+", text, re.IGNORECASE):
        return True
    return text.count("?") >= 2 or "甇" in text or "嚙" in text


def semantic_id_to_pair(index: int) -> tuple[dict[str, str], dict[str, str]]:
    row_index = (index - 1) // 8
    column_index = (index - 1) % 8
    return BAGUA_ORDER[row_index], BAGUA_ORDER[column_index]


def display_summary(entry_id: str, lower: dict[str, str], upper: dict[str, str], raw_summary: str) -> str:
    if not is_corrupted_text(raw_summary):
        return raw_summary.strip()
    return f"CB-07 語意已載入：{lower['label']} -> {upper['label']}（{entry_id}）。原始摘要需重新匯出乾淨文字。"


def parse_cb07(markdown: str) -> dict[str, dict[str, object]]:
    entries: dict[str, dict[str, object]] = {}
    for line in markdown.splitlines():
        if not line.lstrip().startswith("| SEMHEX-"):
            continue
        cells = split_markdown_row(line)
        if len(cells) < 6:
            continue
        semantic_id, name, six_bit_code, lower_raw, upper_raw, summary_raw = cells[:6]
        match = re.fullmatch(r"SEMHEX-(\d{2})", semantic_id)
        if not match:
            continue
        index = int(match.group(1))
        lower, upper = semantic_id_to_pair(index)
        entries[semantic_id] = {
            "id": semantic_id,
            "code": f"{index:02d}",
            "log_code": f"LOG-{index:02d}",
            "episode_code": f"EP-{index:02d}",
            "name": name,
            "six_bit_code": six_bit_code,
            "lower_bagua": lower["id"],
            "upper_bagua": upper["id"],
            "lower_bagua_label": lower["label"],
            "upper_bagua_label": upper["label"],
            "lower_bagua_raw": lower_raw,
            "upper_bagua_raw": upper_raw,
            "summary": summary_raw,
            "display_summary": display_summary(semantic_id, lower, upper, summary_raw),
            "summary_is_clean": not is_corrupted_text(summary_raw),
            "source": "CB-07",
        }
    return dict(sorted(entries.items()))


def export_cb07() -> dict[str, object]:
    if not CB07_PATH.exists():
        raise FileNotFoundError(f"CB-07 file not found: {CB07_PATH}")
    markdown = CB07_PATH.read_text(encoding="utf-8")
    entries = parse_cb07(markdown)
    if not entries:
        raise RuntimeError("CB-07 parsing failed. Please inspect table format.")
    if len(entries) != 64:
        raise RuntimeError(f"CB-07 parsing expected 64 entries, got {len(entries)}.")
    payload = {
        "source": "CB-07",
        "source_file": str(CB07_PATH.relative_to(REPO_ROOT)).replace("\\", "/"),
        "entry_count": len(entries),
        "bagua_order": BAGUA_ORDER,
        "entries": entries,
    }
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    JS_OUTPUT_PATH.write_text(
        "window.CB07_SEMANTIC_HEXAGRAM64 = "
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    return payload


if __name__ == "__main__":
    payload = export_cb07()
    print(f"Exported {payload['entry_count']} CB-07 entries to {OUTPUT_PATH} and {JS_OUTPUT_PATH}")
