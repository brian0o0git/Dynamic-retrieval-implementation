"""Export CB-07 SemanticHexagram64 markdown into dashboard JSON.

This compatibility entry point delegates Bagua order and parsing to the
codebook-first dashboard exporter so CB-07 cannot drift from CB-01.
"""

from __future__ import annotations

import os
import sys
from pathlib import Path
from typing import Any

REPO_ROOT_FALLBACK = Path(os.environ.get("MEMORY_REPO_ROOT", Path(__file__).resolve().parents[1]))
if str(REPO_ROOT_FALLBACK) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT_FALLBACK))

from scripts.export_codebooks_for_dashboard import (
    REPO_ROOT,
    codebook_path,
    export_all,
    parse_cb01,
    parse_cb07 as parse_cb07_with_order,
)


CB07_PATH = Path(os.environ.get("MEMORY_REPO_ROOT", REPO_ROOT)) / "docs" / "codebooks" / "CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md"
OUTPUT_PATH = Path(os.environ.get("MEMORY_REPO_ROOT", REPO_ROOT)) / "web_dashboard" / "data" / "cb07_semantic_hexagram64.json"
JS_OUTPUT_PATH = Path(os.environ.get("MEMORY_REPO_ROOT", REPO_ROOT)) / "web_dashboard" / "data" / "cb07_semantic_hexagram64.js"


def current_bagua_order() -> list[dict[str, Any]]:
    return parse_cb01(codebook_path("cb01").read_text(encoding="utf-8"))


def parse_cb07(markdown: str) -> dict[str, dict[str, Any]]:
    return parse_cb07_with_order(markdown, current_bagua_order())


def export_cb07() -> dict[str, Any]:
    exported = export_all()
    return exported["cb07_semantic_hexagram64"]


if __name__ == "__main__":
    payload = export_cb07()
    print(f"Exported {payload['entry_count']} CB-07 entries to {OUTPUT_PATH} and {JS_OUTPUT_PATH}")
