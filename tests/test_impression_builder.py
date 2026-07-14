from memory_system.episodes import build_episode_instance_from_logs
from memory_system.impressions import build_impression_from_patterns, validate_impression
from memory_system.logs import build_log_instance_from_bagua_pair
from memory_system.patterns import build_pattern_from_episodes


def _canonical_pattern(pattern_state: str = "approved"):
    logs = [
        build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽", "RO-000001", "RO-000002"),
        build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾", "RO-000002", "RO-000003"),
    ]
    episode = build_episode_instance_from_logs("EPI-000001", logs)
    return build_pattern_from_episodes("PAT-000001", [episode], pattern_state=pattern_state)


def test_approved_pattern_can_create_consolidated_impression():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    assert impression.impression_state == "consolidated"
    assert validate_impression(impression) == []


def test_impression_contains_source_pattern_refs():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    refs = impression.source_patterns["source_pattern_refs"]
    assert refs[0]["pattern_ref"] == "PAT-000001"


def test_impression_episode_code_abstraction_contains_ep_17():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    assert impression.impression_signature["episode_code_abstraction"] == ["EP-17"]


def test_impression_log_code_abstraction_contains_log_21_and_log_33():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    assert impression.impression_signature["log_code_abstraction"] == ["LOG-21", "LOG-33"]


def test_impression_source_pattern_trace_is_preserved():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    trace = impression.source_trace["source_pattern_trace"]
    assert trace[0]["pattern_ref"] == "PAT-000001"


def test_source_episode_trace_is_reachable_through_source_pattern():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    trace = impression.source_trace["source_pattern_trace"]
    assert trace[0]["source_episode_refs"][0]["episode_instance_ref"] == "EPI-000001"


def test_external_transition_abstraction_is_separated_from_basin_route_evidence_abstraction():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    signature = impression.impression_signature
    assert signature["external_transition_abstraction"]
    assert signature["basin_route_evidence_abstraction"]
    assert signature["external_transition_abstraction"] != signature["basin_route_evidence_abstraction"]


def test_retrieval_interface_exists_but_runtime_is_not_implemented():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    assert impression.retrieval_interface["retrievable"] is True
    assert "retrieval_interface" in impression.__dataclass_fields__
    assert not hasattr(impression, "retrieval_result")
    assert not hasattr(impression, "retrieval_trace")


def test_retrieval_does_not_write_impression_in_sprint_3():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    assert impression.validation["no_direct_retrieval_write"] is True
    assert impression.audit["created_by"] == "ImpressionBuilder"


def test_candidate_pattern_cannot_create_consolidated_impression():
    pattern = _canonical_pattern(pattern_state="candidate")
    impression = build_impression_from_patterns("IMP-INVALID", [pattern])
    assert impression.impression_state == "rejected"
    assert validate_impression(impression)


def test_impression_state_is_consolidated_not_finalized():
    impression = build_impression_from_patterns("IMP-000001", [_canonical_pattern()])
    assert impression.impression_state == "consolidated"
    assert impression.impression_state != "finalized"
