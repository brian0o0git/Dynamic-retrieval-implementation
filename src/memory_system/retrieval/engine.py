from dataclasses import replace

from memory_system.episodes.models import EpisodeInstance
from memory_system.impressions.models import Impression
from memory_system.logs.models import LogInstance
from memory_system.patterns.models import Pattern
from memory_system.retrieval.models import RetrievalQuery, RetrievalResult, RetrievalTrace
from memory_system.retrieval.scoring import score_candidate
from memory_system.retrieval.trace import build_retrieval_trace, now_iso
from memory_system.retrieval.validators import validate_retrieval_result, validate_retrieval_trace


TYPE_PRIORITY = {"impression": 4, "pattern": 3, "episode": 2, "log": 1}


def _candidate_ref(candidate: object) -> str:
    for attr in ("impression_id", "pattern_id", "episode_instance_id", "log_instance_id"):
        value = getattr(candidate, attr, None)
        if value:
            return str(value)
    return "UNKNOWN"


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


def _candidate_state(candidate: object) -> str:
    for attr in ("impression_state", "pattern_state", "episode_state", "log_state"):
        value = getattr(candidate, attr, None)
        if value:
            return str(value)
    return "unknown"


def _is_deprecated(candidate: object) -> bool:
    lifecycle = getattr(candidate, "lifecycle", None)
    return isinstance(lifecycle, dict) and bool(lifecycle.get("deprecated"))


def _is_anomalous(candidate: object) -> bool:
    state = _candidate_state(candidate)
    lifecycle = getattr(candidate, "lifecycle", None)
    return state in {"anomalous", "needs_revalidation"} or (
        isinstance(lifecycle, dict) and bool(lifecycle.get("needs_revalidation"))
    )


def _collect_candidates(
    query: RetrievalQuery,
    impressions: list[Impression] | None,
    patterns: list[Pattern] | None,
    episodes: list[EpisodeInstance] | None,
    logs: list[LogInstance] | None,
) -> list[object]:
    scope = query.search_scope
    candidates: list[object] = []
    if scope.get("include_impressions"):
        candidates.extend(impressions or [])
    if scope.get("include_patterns"):
        candidates.extend(patterns or [])
    if scope.get("include_episodes"):
        candidates.extend(episodes or [])
    if scope.get("include_logs"):
        candidates.extend(logs or [])
    return candidates


def _filter_candidates(query: RetrievalQuery, candidates: list[object]) -> tuple[list[object], list[dict[str, object]]]:
    remaining = list(candidates)
    filters: list[dict[str, object]] = []
    if not query.search_scope.get("include_deprecated"):
        before = len(remaining)
        remaining = [candidate for candidate in remaining if not _is_deprecated(candidate)]
        filters.append(
            {
                "filter_name": "exclude_deprecated",
                "filter_reason": "include_deprecated=false",
                "removed_count": before - len(remaining),
            }
        )
    if not query.search_scope.get("include_anomalous"):
        before = len(remaining)
        remaining = [candidate for candidate in remaining if not _is_anomalous(candidate)]
        filters.append(
            {
                "filter_name": "exclude_anomalous",
                "filter_reason": "include_anomalous=false",
                "removed_count": before - len(remaining),
            }
        )
    return remaining, filters


def _result_item(rank: int, candidate: object, score: dict[str, object]) -> dict[str, object]:
    candidate_type = _candidate_type(candidate)
    return {
        "rank": rank,
        "item_ref": _candidate_ref(candidate),
        "item_type": candidate_type,
        "item_state_at_retrieval": _candidate_state(candidate),
        "score": {
            "total_score": score["total_score"],
            "score_breakdown": score["score_breakdown"],
        },
        "matched_evidence": score["matched_evidence"],
        "explanation": {
            "summary": f"Matched {candidate_type} {_candidate_ref(candidate)} by weighted deterministic retrieval.",
            "evidence_boundary_note": "external_transition and basin_route_evidence are scored separately",
        },
    }


def run_retrieval(
    query: RetrievalQuery,
    impressions: list[Impression] | None = None,
    patterns: list[Pattern] | None = None,
    episodes: list[EpisodeInstance] | None = None,
    logs: list[LogInstance] | None = None,
) -> tuple[RetrievalResult, RetrievalTrace]:
    normalized_query = replace(query, query_state="normalized")
    collected = _collect_candidates(normalized_query, impressions, patterns, episodes, logs)
    filtered, filters_applied = _filter_candidates(normalized_query, collected)

    scoring_records = []
    scored_candidates: list[tuple[object, dict[str, object]]] = []
    for candidate in filtered:
        score = score_candidate(normalized_query, candidate)
        scored_candidates.append((candidate, score))
        scoring_records.append(
            {
                "candidate_ref": _candidate_ref(candidate),
                "total_score": score["total_score"],
                "score_breakdown": score["score_breakdown"],
                "evidence_boundary_note": "external_transition score and basin route score separated",
            }
        )

    threshold = float(normalized_query.ranking_policy.get("score_threshold", 0.0))
    scored_candidates = [
        (candidate, score) for candidate, score in scored_candidates if float(score["total_score"]) >= threshold
    ]
    scored_candidates.sort(
        key=lambda pair: (
            float(pair[1]["total_score"]),
            TYPE_PRIORITY.get(_candidate_type(pair[0]), 0),
            _candidate_ref(pair[0]),
        ),
        reverse=True,
    )

    max_results = int(normalized_query.ranking_policy.get("max_results", 5))
    selected_pairs = scored_candidates[:max_results]
    selected_items = [_result_item(index, candidate, score) for index, (candidate, score) in enumerate(selected_pairs, start=1)]
    selected_refs = [item["item_ref"] for item in selected_items]
    rejected_refs = [_candidate_ref(candidate) for candidate, _score in scored_candidates[max_results:]]

    top_item = selected_items[0] if selected_items else None
    result = RetrievalResult(
        schema_id="SCHEMA-06",
        schema_version="v1.0",
        result_id=normalized_query.query_id.replace("RQ", "RR", 1),
        query_ref=normalized_query.query_id,
        result_state="completed" if selected_items else "empty",
        selected_items=selected_items,
        result_summary={
            "top_match_ref": top_item["item_ref"] if top_item else None,
            "top_match_type": top_item["item_type"] if top_item else None,
            "result_count": len(selected_items),
            "empty_result_reason": None if selected_items else "no candidates matched",
        },
        learning_candidate={
            "learning_candidate_allowed": False,
            "learning_candidate_ref": None,
            "learning_candidate_reason": None,
        },
        read_only_validation={
            "memory_modified": False,
            "support_count_modified": False,
            "occurrence_count_modified": False,
            "mutation_record_created": False,
        },
        audit={"created_at": now_iso(), "created_by": "RetrievalEngine"},
    )

    stages = {
        "query_normalization": {
            "stage_state": "completed",
            "input_refs": [query.query_id],
            "output_refs": [normalized_query.query_id],
            "notes": "structured query normalized without memory mutation",
        },
        "candidate_collection": {
            "stage_state": "completed",
            "candidate_sources": {
                "impressions": len(impressions or []),
                "patterns": len(patterns or []),
                "episodes": len(episodes or []),
                "logs": len(logs or []),
            },
            "candidate_refs": [_candidate_ref(candidate) for candidate in collected],
            "notes": normalized_query.search_scope["memory_scope"],
        },
        "filtering": {
            "stage_state": "completed",
            "filters_applied": filters_applied,
            "remaining_candidate_count": len(filtered),
            "notes": None,
        },
        "scoring": {
            "stage_state": "completed",
            "scoring_method": "weighted_sum",
            "scoring_records": scoring_records,
            "notes": None,
        },
        "ranking": {
            "stage_state": "completed",
            "ranking_method": "weighted_sum_desc",
            "ranked_candidate_refs": [_candidate_ref(candidate) for candidate, _score in scored_candidates],
            "notes": "tie-breaker prefers Impression over Pattern over Episode over Log",
        },
        "result_selection": {
            "stage_state": "completed",
            "selected_refs": selected_refs,
            "rejected_refs": rejected_refs,
            "empty_result_reason": None if selected_refs else "no candidates matched",
            "notes": "selected top ranked candidates only",
        },
    }
    trace = build_retrieval_trace(
        trace_id=normalized_query.query_id.replace("RQ", "RT", 1),
        query_ref=normalized_query.query_id,
        result_ref=result.result_id,
        stages=stages,
    )

    result_errors = validate_retrieval_result(result)
    trace_errors = validate_retrieval_trace(trace)
    if result_errors or trace_errors:
        failed_result = replace(result, result_state="failed")
        failed_trace = replace(trace, trace_state="failed")
        return failed_result, failed_trace
    return result, trace
