from memory_system.episodes.models import EpisodeInstance
from memory_system.impressions.models import Impression
from memory_system.logs.models import LogInstance
from memory_system.patterns.models import Pattern
from memory_system.retrieval.models import RetrievalQuery


DEFAULT_RETRIEVAL_WEIGHTS = {
    "impression_weight": 0.30,
    "pattern_weight": 0.20,
    "episode_code_weight": 0.15,
    "log_code_weight": 0.15,
    "semantic_weight": 0.05,
    "external_transition_weight": 0.10,
    "basin_route_evidence_weight": 0.03,
    "context_weight": 0.02,
}


def _overlap_score(query_items: list[object], candidate_items: list[object]) -> float:
    if not query_items:
        return 0.0
    matches = 0
    for query_item in query_items:
        if any(_item_matches(query_item, candidate_item) for candidate_item in candidate_items):
            matches += 1
    return matches / len(query_items)


def _item_matches(query_item: object, candidate_item: object) -> bool:
    if isinstance(query_item, dict) and isinstance(candidate_item, dict):
        for key, query_value in query_item.items():
            if key not in candidate_item:
                continue
            if candidate_item[key] != query_value:
                return False
        return True
    return query_item == candidate_item


def _candidate_type(candidate: object) -> str:
    if isinstance(candidate, Impression):
        return "impression"
    if isinstance(candidate, Pattern):
        return "pattern"
    if isinstance(candidate, EpisodeInstance):
        return "episode"
    if isinstance(candidate, LogInstance):
        return "log"
    return "unknown"


def _candidate_codes(candidate: object) -> dict[str, list[object]]:
    if isinstance(candidate, Impression):
        signature = candidate.impression_signature
        return {
            "episode": list(signature.get("episode_code_abstraction", [])),
            "log": list(signature.get("log_code_abstraction", [])),
            "semantic": list(signature.get("semantic_hexagram_abstraction", [])),
            "external": list(signature.get("external_transition_abstraction", [])),
            "basin": list(signature.get("basin_route_evidence_abstraction", [])),
            "context": list(signature.get("context_tags", [])),
        }
    if isinstance(candidate, Pattern):
        signature = candidate.pattern_signature
        return {
            "episode": list(signature.get("episode_code_sequence", [])),
            "log": list(signature.get("log_code_motif_sequence", [])),
            "semantic": list(signature.get("semantic_hexagram_sequence", [])),
            "external": list(signature.get("external_transition_summary", [])),
            "basin": list(signature.get("basin_route_evidence_summary", [])),
            "context": list(signature.get("context_tags", [])),
        }
    if isinstance(candidate, EpisodeInstance):
        log_items = candidate.log_sequence.get("logs", [])
        return {
            "episode": [candidate.episode_code["episode_code_ref"]],
            "log": [item["log_code_ref"] for item in log_items],
            "semantic": [str(item["log_code_ref"]).replace("LOG", "SEMHEX") for item in log_items],
            "external": [item["external_transition"] for item in log_items if "external_transition" in item],
            "basin": [
                basin
                for item in log_items
                for basin in _basin_entries(item.get("basin_route_evidence"))
            ],
            "context": [],
        }
    if isinstance(candidate, LogInstance):
        return {
            "episode": [],
            "log": [candidate.log_code_ref],
            "semantic": [candidate.semantic_hexagram_ref],
            "external": [candidate.external_transition],
            "basin": _basin_entries(candidate.basin_route_evidence),
            "context": [],
        }
    return {"episode": [], "log": [], "semantic": [], "external": [], "basin": [], "context": []}


def _basin_entries(evidence: object) -> list[object]:
    if not isinstance(evidence, dict):
        return []
    entries = []
    for key in ("lower_basin", "upper_basin"):
        value = evidence.get(key)
        if isinstance(value, dict) and value.get("route_path"):
            entries.append(
                {
                    "bagua": value.get("bagua"),
                    "internal_mode": value.get("internal_mode"),
                    "route_source": value.get("route_source"),
                    "route_motif": value.get("route_path"),
                    "usage": value.get("usage"),
                }
            )
    return entries


def _query_codes(query: RetrievalQuery) -> dict[str, list[object]]:
    query_input = query.query_input
    return {
        "episode": list(query_input.get("episode_code_refs", [])),
        "log": list(query_input.get("log_code_refs", [])),
        "semantic": list(query_input.get("semantic_hexagram_refs", [])),
        "external": list(query_input.get("external_transition_query", [])),
        "basin": list(query_input.get("basin_route_evidence_query", [])),
        "context": list(query_input.get("context_tags", [])),
    }


def score_candidate(query: RetrievalQuery, candidate: object) -> dict[str, object]:
    weights = {**DEFAULT_RETRIEVAL_WEIGHTS, **query.ranking_policy.get("weights", {})}
    candidate_type = _candidate_type(candidate)
    query_codes = _query_codes(query)
    candidate_codes = _candidate_codes(candidate)

    breakdown = {
        "impression_score": weights["impression_weight"] if candidate_type == "impression" else 0.0,
        "pattern_score": weights["pattern_weight"] if candidate_type == "pattern" else 0.0,
        "episode_code_score": weights["episode_code_weight"]
        * _overlap_score(query_codes["episode"], candidate_codes["episode"]),
        "log_code_score": weights["log_code_weight"] * _overlap_score(query_codes["log"], candidate_codes["log"]),
        "semantic_score": weights["semantic_weight"]
        * _overlap_score(query_codes["semantic"], candidate_codes["semantic"]),
        "external_transition_score": weights["external_transition_weight"]
        * _overlap_score(query_codes["external"], candidate_codes["external"]),
        "basin_route_evidence_score": weights["basin_route_evidence_weight"]
        * _overlap_score(query_codes["basin"], candidate_codes["basin"]),
        "context_score": weights["context_weight"] * _overlap_score(query_codes["context"], candidate_codes["context"]),
    }
    total_score = round(sum(breakdown.values()), 6)
    return {
        "total_score": total_score,
        "score_breakdown": breakdown,
        "matched_evidence": {
            "episode_code_refs": [item for item in query_codes["episode"] if any(_item_matches(item, x) for x in candidate_codes["episode"])],
            "log_code_refs": [item for item in query_codes["log"] if any(_item_matches(item, x) for x in candidate_codes["log"])],
            "semantic_hexagram_refs": [
                item for item in query_codes["semantic"] if any(_item_matches(item, x) for x in candidate_codes["semantic"])
            ],
            "external_transition_matches": [
                f"{_candidate_ref(candidate)}.external_transition"
            ]
            if breakdown["external_transition_score"] > 0
            else [],
            "basin_route_evidence_matches": [
                f"{_candidate_ref(candidate)}.basin_route_evidence"
            ]
            if breakdown["basin_route_evidence_score"] > 0
            else [],
            "context_matches": [item for item in query_codes["context"] if any(_item_matches(item, x) for x in candidate_codes["context"])],
        },
    }


def _candidate_ref(candidate: object) -> str:
    for attr in ("impression_id", "pattern_id", "episode_instance_id", "log_instance_id"):
        value = getattr(candidate, attr, None)
        if value:
            return str(value)
    return "UNKNOWN"
