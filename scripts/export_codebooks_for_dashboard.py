"""Export authoritative codebook data for the static dashboard."""

from __future__ import annotations

import json
import os
import re
from pathlib import Path
from typing import Any


REPO_ROOT = Path(os.environ.get("MEMORY_REPO_ROOT", Path(__file__).resolve().parents[1]))
CODEBOOK_DIR = REPO_ROOT / "docs" / "codebooks"
OUTPUT_DIR = REPO_ROOT / "web_dashboard" / "data"

BAGUA_ID_BY_NAME = {
    "乾": "QIAN",
    "離": "LI",
    "坎": "KAN",
    "坤": "KUN",
    "巽": "XUN",
    "艮": "GEN",
    "震": "ZHEN",
    "兌": "DUI",
}

CODEBOOK_FILES = {
    "cb01": [
        "CB-01-External-Bagua-8-Codebook-v2_0-0714-MEMORY.md",
        "CB-01-External-Bagua-8-Codebook-v2_0-0714-MEMORY(1).md",
    ],
    "cb02": [
        "CB-02-Internal-Sixiang-4-Codebook-v2_0-0714-MEMORY.md",
        "CB-02-Internal-Sixiang-4-Codebook-v2_0-0714-MEMORY(1).md",
    ],
    "cb03": ["CB-03-Bagua-Position-Internal-Mode-Codebook-v2_0-0714-MEMORY.md"],
    "cb04": ["CB-04-Route-Candidate-Cycle-Path-Codebook-v2_2-0714-MEMORY.md"],
    "cb05": ["CB-05-LogCode64-Codebook-v2_0-0714-MEMORY.md"],
    "cb06": ["CB-06-EpisodeCode64-Codebook-v2_0-0714-MEMORY.md"],
    "cb07": ["CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md"],
}


def codebook_path(key: str) -> Path:
    for name in CODEBOOK_FILES[key]:
        path = CODEBOOK_DIR / name
        if path.exists():
            return path
    raise FileNotFoundError(f"Missing mandatory codebook: {CODEBOOK_FILES[key][0]}")


def split_markdown_row(line: str) -> list[str]:
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def clean_text(value: str) -> str:
    return re.sub(r"\s+", " ", (value or "").strip())


def state_value(value: str) -> str:
    text = clean_text(value)
    if text.startswith("過"):
        return "on"
    if text.startswith("缺"):
        return "off"
    return text


def parse_cb01(markdown: str) -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    row_re = re.compile(r"^\|\s*BG-(\d{2})\s*\|")
    for line in markdown.splitlines():
        match = row_re.match(line)
        if not match:
            continue
        cells = split_markdown_row(line)
        if len(cells) < 7:
            continue
        name = clean_text(cells[1])
        bagua_id = BAGUA_ID_BY_NAME.get(name)
        if not bagua_id:
            raise RuntimeError(f"CB-01 parser found unknown Bagua label: {name}")
        entries.append(
            {
                "id": bagua_id,
                "bg_id": cells[0],
                "index": int(match.group(1)),
                "name": name,
                "label": name,
                "promptLabel": name,
                "bits": clean_text(cells[2]),
                "externalState": {
                    "water": state_value(cells[3]),
                    "fire": state_value(cells[4]),
                    "wood": state_value(cells[5]),
                },
                "literal_external_state": clean_text(cells[6]),
                "source": "CB-01",
            }
        )
    if len(entries) != 8:
        raise RuntimeError(f"CB-01 parser expected 8 rows, got {len(entries)}.")
    if [entry["index"] for entry in entries] != list(range(1, 9)):
        raise RuntimeError("CB-01 parser found non-contiguous Bagua order.")
    return entries


def parse_cb02(markdown: str) -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    row_re = re.compile(r"^\|\s*SX-(\d{2})\s*\|")
    for line in markdown.splitlines():
        match = row_re.match(line)
        if not match:
            continue
        cells = split_markdown_row(line)
        if len(cells) < 6:
            continue
        entries.append(
            {
                "id": cells[0],
                "index": int(match.group(1)),
                "label": clean_text(cells[1]),
                "bits": clean_text(cells[2]),
                "internalState": {
                    "earth": state_value(cells[3]),
                    "metal": state_value(cells[4]),
                },
                "literal_internal_state": clean_text(cells[5]),
                "source": "CB-02",
            }
        )
    if len(entries) != 4:
        raise RuntimeError(f"CB-02 parser expected 4 rows, got {len(entries)}.")
    return entries


def parse_cb03(
    markdown: str,
    bagua_order: list[dict[str, Any]],
    sixiang: list[dict[str, Any]],
) -> dict[str, dict[str, dict[str, str]]]:
    bagua_id_by_name = {str(entry["name"]): str(entry["id"]) for entry in bagua_order}
    mode_by_label = {str(entry["label"]): entry for entry in sixiang}
    entries: dict[str, dict[str, dict[str, str]]] = {str(entry["id"]): {} for entry in bagua_order}
    for line in markdown.splitlines():
        if not line.lstrip().startswith("|"):
            continue
        cells = split_markdown_row(line)
        if len(cells) < 5 or cells[1] not in {"lower", "upper"}:
            continue
        bagua_id = bagua_id_by_name.get(clean_text(cells[0]))
        mode = mode_by_label.get(clean_text(cells[2]))
        if not bagua_id or not mode:
            continue
        entries[bagua_id][cells[1]] = {
            "mode": str(mode["label"]),
            "bits": clean_text(cells[3]),
            "plain": clean_text(cells[4]),
            "source": "CB-03",
        }
    expected = len(bagua_order) * 2
    actual = sum(len(value) for value in entries.values())
    if actual != expected:
        raise RuntimeError(f"CB-03 parser expected {expected} rows, got {actual}.")
    return entries


def pair_from_index(index: int, bagua_order: list[dict[str, Any]]) -> tuple[dict[str, Any], dict[str, Any]]:
    lower = bagua_order[(index - 1) // 8]
    upper = bagua_order[(index - 1) % 8]
    return lower, upper


def clean_summary(entry_id: str, lower: dict[str, Any], upper: dict[str, Any], raw_summary: str) -> tuple[str, bool]:
    text = clean_text(raw_summary)
    corrupted = not text or text.count("?") >= 3 or "?竣" in text or "嚙" in text
    if corrupted:
        return f"CB-07 semantic summary missing for {lower['label']} -> {upper['label']} ({entry_id}).", False
    return text, True


def parse_code64_table(
    markdown: str,
    namespace: str,
    bagua_order: list[dict[str, Any]],
) -> dict[str, dict[str, Any]]:
    entries: dict[str, dict[str, Any]] = {}
    row_re = re.compile(rf"^\|\s*{namespace}-(\d{{2}})\s*\|")
    for line in markdown.splitlines():
        match = row_re.match(line)
        if not match:
            continue
        cells = split_markdown_row(line)
        if len(cells) < 8:
            continue
        index = int(match.group(1))
        lower, upper = pair_from_index(index, bagua_order)
        code = f"{namespace}-{index:02d}"
        entries[code] = {
            "id": code,
            "code": f"{index:02d}",
            "semantic_id": f"SEMHEX-{index:02d}",
            "name_raw": cells[1],
            "six_bit_code": cells[2],
            "lower_bagua": lower["id"],
            "upper_bagua": upper["id"],
            "lower_bagua_label": lower["label"],
            "upper_bagua_label": upper["label"],
            "lower_bagua_raw": cells[3],
            "upper_bagua_raw": cells[4],
            "source": "CB-05" if namespace == "LOG" else "CB-06",
        }
    if len(entries) != 64:
        raise RuntimeError(f"{namespace} parser expected 64 rows, got {len(entries)}.")
    return entries


def parse_cb07(markdown: str, bagua_order: list[dict[str, Any]]) -> dict[str, dict[str, Any]]:
    entries: dict[str, dict[str, Any]] = {}
    for line in markdown.splitlines():
        if not line.lstrip().startswith("| SEMHEX-"):
            continue
        cells = split_markdown_row(line)
        if len(cells) < 6:
            continue
        match = re.fullmatch(r"SEMHEX-(\d{2})", cells[0])
        if not match:
            continue
        index = int(match.group(1))
        lower, upper = pair_from_index(index, bagua_order)
        display, is_clean = clean_summary(cells[0], lower, upper, cells[5])
        entries[cells[0]] = {
            "id": cells[0],
            "code": f"{index:02d}",
            "log_code": f"LOG-{index:02d}",
            "episode_code": f"EP-{index:02d}",
            "name": cells[1],
            "six_bit_code": cells[2],
            "lower_bagua": lower["id"],
            "upper_bagua": upper["id"],
            "lower_bagua_label": lower["label"],
            "upper_bagua_label": upper["label"],
            "lower_bagua_raw": cells[3],
            "upper_bagua_raw": cells[4],
            "summary": cells[5],
            "display_summary": display,
            "summary_is_clean": is_clean,
            "source": "CB-07",
        }
    if len(entries) != 64:
        raise RuntimeError(f"CB-07 parser expected 64 rows, got {len(entries)}.")
    return entries


def route_status(stability: str, route_path: str) -> str:
    if not route_path or route_path.upper() == "N/A":
        return "missing"
    if "不穩定" in stability:
        return "unstable"
    if "穩定" in stability or "stable" in stability.lower():
        return "stable"
    return "unstable"


def parse_cb04(
    markdown: str,
    bagua_order: list[dict[str, Any]],
    sixiang: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    routes: list[dict[str, Any]] = []
    current_bagua_index = 0
    for line in markdown.splitlines():
        heading = re.match(r"^###\s+6\.(\d+)\s+", line)
        if heading:
            current_bagua_index = int(heading.group(1))
            continue
        if not line.lstrip().startswith("| RT-") or current_bagua_index < 1 or current_bagua_index > 8:
            continue
        cells = split_markdown_row(line)
        if len(cells) < 6:
            continue
        bagua = bagua_order[current_bagua_index - 1]
        raw_mode = cells[2]
        bits = None
        for mode in sixiang:
            if mode["label"] in raw_mode or mode["bits"] in raw_mode:
                bits = mode["bits"]
                break
        if bits is None:
            bits = next((mode["bits"] for mode in sixiang if str(mode["label"]) in raw_mode), None)
        status = route_status(cells[3], cells[4])
        routes.append(
            {
                "route_id": cells[0],
                "bagua": bagua["id"],
                "bagua_label": bagua["label"],
                "internal_mode_bits": bits,
                "internal_mode_label": next(
                    (mode["label"] for mode in sixiang if mode["bits"] == bits),
                    clean_text(raw_mode),
                ),
                "internal_mode_raw": raw_mode,
                "stability_raw": cells[3],
                "stability": status,
                "route_path": [] if status == "missing" else [clean_text(part) for part in cells[4].split("->")],
                "route_path_raw": cells[4],
                "notes": cells[5],
                "source": "CB-04",
            }
        )
    if not routes:
        raise RuntimeError("CB-04 route parser found 0 route candidates.")
    return routes


def write_payload(stem: str, global_name: str, payload: dict[str, Any]) -> None:
    json_path = OUTPUT_DIR / f"{stem}.json"
    js_path = OUTPUT_DIR / f"{stem}.js"
    json_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    js_path.write_text(f"window.{global_name} = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")


def export_all() -> dict[str, dict[str, Any]]:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    cb01_path = codebook_path("cb01")
    cb02_path = codebook_path("cb02")
    cb03_path = codebook_path("cb03")
    cb04_path = codebook_path("cb04")
    cb05_path = codebook_path("cb05")
    cb06_path = codebook_path("cb06")
    cb07_path = codebook_path("cb07")

    bagua_order = parse_cb01(cb01_path.read_text(encoding="utf-8"))
    sixiang = parse_cb02(cb02_path.read_text(encoding="utf-8"))
    position_modes = parse_cb03(cb03_path.read_text(encoding="utf-8"), bagua_order, sixiang)
    cb05 = parse_code64_table(cb05_path.read_text(encoding="utf-8"), "LOG", bagua_order)
    cb06 = parse_code64_table(cb06_path.read_text(encoding="utf-8"), "EP", bagua_order)
    cb07 = parse_cb07(cb07_path.read_text(encoding="utf-8"), bagua_order)
    cb04_routes = parse_cb04(cb04_path.read_text(encoding="utf-8"), bagua_order, sixiang)

    payloads: dict[str, dict[str, Any]] = {
        "cb01_external_bagua": {
            "source": "CB-01",
            "source_file": str(cb01_path.relative_to(REPO_ROOT)).replace("\\", "/"),
            "entry_count": len(bagua_order),
            "entries": bagua_order,
        },
        "cb02_sixiang": {
            "source": "CB-02",
            "source_file": str(cb02_path.relative_to(REPO_ROOT)).replace("\\", "/"),
            "entry_count": len(sixiang),
            "entries": sixiang,
        },
        "cb03_bagua_position_modes": {
            "source": "CB-03",
            "source_file": str(cb03_path.relative_to(REPO_ROOT)).replace("\\", "/"),
            "entry_count": len(bagua_order) * 2,
            "entries": position_modes,
        },
        "cb04_route_candidates": {
            "source": "CB-04",
            "source_file": str(cb04_path.relative_to(REPO_ROOT)).replace("\\", "/"),
            "entry_count": len(cb04_routes),
            "routes": cb04_routes,
        },
        "cb05_logcode64": {
            "source": "CB-05",
            "source_file": str(cb05_path.relative_to(REPO_ROOT)).replace("\\", "/"),
            "entry_count": len(cb05),
            "bagua_order": bagua_order,
            "entries": cb05,
        },
        "cb06_episodecode64": {
            "source": "CB-06",
            "source_file": str(cb06_path.relative_to(REPO_ROOT)).replace("\\", "/"),
            "entry_count": len(cb06),
            "bagua_order": bagua_order,
            "entries": cb06,
        },
        "cb07_semantic_hexagram64": {
            "source": "CB-07",
            "source_file": str(cb07_path.relative_to(REPO_ROOT)).replace("\\", "/"),
            "entry_count": len(cb07),
            "bagua_order": bagua_order,
            "entries": cb07,
        },
    }
    globals_by_stem = {
        "cb01_external_bagua": "CB01_EXTERNAL_BAGUA",
        "cb02_sixiang": "CB02_SIXIANG",
        "cb03_bagua_position_modes": "CB03_BAGUA_POSITION_MODES",
        "cb04_route_candidates": "CB04_ROUTE_CANDIDATES",
        "cb05_logcode64": "CB05_LOGCODE64",
        "cb06_episodecode64": "CB06_EPISODECODE64",
        "cb07_semantic_hexagram64": "CB07_SEMANTIC_HEXAGRAM64",
    }
    for stem, payload in payloads.items():
        write_payload(stem, globals_by_stem[stem], payload)
    return payloads


if __name__ == "__main__":
    exported = export_all()
    counts = ", ".join(f"{name}={payload['entry_count']}" for name, payload in exported.items())
    print(f"Exported dashboard codebooks: {counts}")
