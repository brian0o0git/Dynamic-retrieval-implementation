from dataclasses import replace

from memory_system.episodes import build_episode_instance_from_logs
from memory_system.impressions import build_impression_from_patterns
from memory_system.logs import build_log_instance_from_bagua_pair
from memory_system.patterns import build_pattern_from_episodes
from memory_system.retrieval import (
    create_retrieval_query,
    run_retrieval,
    validate_retrieval_result,
    validate_retrieval_trace,
)


def _canonical_memory():
    logs = [
        build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽", "RO-000001", "RO-000002"),
        build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾", "RO-000002", "RO-000003"),
    ]
    episode = build_episode_instance_from_logs("EPI-000001", logs)
    pattern = build_pattern_from_episodes("PAT-000001", [episode])
    impression = build_impression_from_patterns("IMP-000001", [pattern])
    return logs, episode, pattern, impression


def _canonical_query():
    return create_retrieval_query(
        "RQ-000001",
        episode_code_refs=["EP-17"],
        log_code_refs=["LOG-21", "LOG-33"],
        context_tags=["adaptive_growth"],
    )


def test_retrieval_query_can_be_created_with_canonical_codes():
    query = _canonical_query()
    assert query.query_input["episode_code_refs"] == ["EP-17"]
    assert query.query_input["log_code_refs"] == ["LOG-21", "LOG-33"]
    assert query.safety_policy["read_only_enforced"] is True
    assert query.safety_policy["allow_direct_mutation"] is False


def test_retrieval_over_canonical_impression_returns_impression_top_result():
    _logs, episode, pattern, impression = _canonical_memory()
    result, trace = run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    assert result.result_summary["top_match_ref"] == "IMP-000001"
    assert result.result_summary["top_match_type"] == "impression"
    assert validate_retrieval_result(result) == []
    assert validate_retrieval_trace(trace) == []


def test_retrieval_over_pattern_returns_pattern_when_impressions_absent():
    _logs, episode, pattern, _impression = _canonical_memory()
    result, _trace = run_retrieval(_canonical_query(), patterns=[pattern], episodes=[episode])
    assert result.result_summary["top_match_ref"] == "PAT-000001"
    assert result.result_summary["top_match_type"] == "pattern"


def test_retrieval_over_episode_returns_episode_when_higher_layers_absent():
    _logs, episode, _pattern, _impression = _canonical_memory()
    result, _trace = run_retrieval(_canonical_query(), episodes=[episode])
    assert result.result_summary["top_match_ref"] == "EPI-000001"
    assert result.result_summary["top_match_type"] == "episode"


def test_retrieval_result_contains_score_breakdown():
    _logs, episode, pattern, impression = _canonical_memory()
    result, _trace = run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    score_breakdown = result.selected_items[0]["score"]["score_breakdown"]
    assert "external_transition_score" in score_breakdown
    assert "basin_route_evidence_score" in score_breakdown


def test_retrieval_trace_contains_required_stages():
    _logs, episode, pattern, impression = _canonical_memory()
    _result, trace = run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    for stage in (
        "query_normalization",
        "candidate_collection",
        "filtering",
        "scoring",
        "ranking",
        "result_selection",
    ):
        assert stage in trace.stages


def test_read_only_validation_all_false():
    _logs, episode, pattern, impression = _canonical_memory()
    result, _trace = run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    assert result.read_only_validation == {
        "memory_modified": False,
        "support_count_modified": False,
        "occurrence_count_modified": False,
        "mutation_record_created": False,
    }


def test_retrieval_does_not_modify_impression_occurrence_count():
    _logs, episode, pattern, impression = _canonical_memory()
    before = impression.consolidation_metrics["occurrence_count"]
    run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    assert impression.consolidation_metrics["occurrence_count"] == before


def test_retrieval_does_not_modify_pattern_support_count():
    _logs, episode, pattern, impression = _canonical_memory()
    before = pattern.support_metrics["support_count"]
    run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    assert pattern.support_metrics["support_count"] == before


def test_external_transition_and_basin_route_scores_are_separated():
    _logs, episode, pattern, impression = _canonical_memory()
    result, trace = run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    breakdown = result.selected_items[0]["score"]["score_breakdown"]
    assert breakdown["external_transition_score"] > 0
    assert breakdown["basin_route_evidence_score"] > 0
    assert breakdown["external_transition_score"] != breakdown["basin_route_evidence_score"]
    assert trace.evidence_boundary_check["evidence_types_not_mixed"] is True


def test_basin_route_evidence_is_not_treated_as_external_transition():
    _logs, episode, pattern, impression = _canonical_memory()
    result, trace = run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    matched = result.selected_items[0]["matched_evidence"]
    assert matched["external_transition_matches"] != matched["basin_route_evidence_matches"]
    assert trace.evidence_boundary_check["route_evidence_is_boundary_decider"] is False


def test_retrieval_does_not_create_mutation_record():
    _logs, episode, pattern, impression = _canonical_memory()
    result, _trace = run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    assert result.read_only_validation["mutation_record_created"] is False
    assert not hasattr(result, "mutation_record")


def test_retrieval_does_not_create_learning_candidate_object_in_sprint_4():
    _logs, episode, pattern, impression = _canonical_memory()
    result, _trace = run_retrieval(_canonical_query(), impressions=[impression], patterns=[pattern], episodes=[episode])
    assert result.learning_candidate["learning_candidate_allowed"] is False
    assert result.learning_candidate["learning_candidate_ref"] is None
    assert not hasattr(result, "learning_candidate_object")


def test_deprecated_and_anomalous_objects_are_filtered_when_include_flags_false():
    _logs, episode, pattern, impression = _canonical_memory()
    deprecated_impression = replace(
        impression,
        lifecycle={**impression.lifecycle, "deprecated": True},
    )
    anomalous_pattern = replace(pattern, pattern_state="anomalous")
    result, trace = run_retrieval(
        _canonical_query(),
        impressions=[deprecated_impression],
        patterns=[anomalous_pattern],
        episodes=[episode],
    )
    assert result.result_summary["top_match_ref"] == "EPI-000001"
    assert "IMP-000001" in trace.stages["candidate_collection"]["candidate_refs"]
    assert "PAT-000001" in trace.stages["candidate_collection"]["candidate_refs"]
    assert "IMP-000001" not in trace.stages["ranking"]["ranked_candidate_refs"]
    assert "PAT-000001" not in trace.stages["ranking"]["ranked_candidate_refs"]
