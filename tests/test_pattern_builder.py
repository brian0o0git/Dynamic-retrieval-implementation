from memory_system.episodes import build_episode_instance_from_logs
from memory_system.logs import build_log_instance_from_bagua_pair
from memory_system.patterns import build_pattern_from_episodes, validate_pattern


def _canonical_episode():
    logs = [
        build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽", "RO-000001", "RO-000002"),
        build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾", "RO-000002", "RO-000003"),
    ]
    return build_episode_instance_from_logs("EPI-000001", logs)


def test_finalized_episode_can_create_pattern():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    assert pattern.pattern_state == "approved"
    assert validate_pattern(pattern) == []


def test_pattern_contains_source_episode_refs():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    refs = pattern.source_episodes["source_episode_refs"]
    assert refs[0]["episode_instance_ref"] == "EPI-000001"


def test_pattern_episode_code_sequence_contains_ep_17():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    assert pattern.pattern_signature["episode_code_sequence"] == ["EP-17"]


def test_pattern_log_code_motif_sequence_contains_log_21_and_log_33():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    assert pattern.pattern_signature["log_code_motif_sequence"] == ["LOG-21", "LOG-33"]


def test_pattern_preserves_source_logsequence_trace():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    trace = pattern.source_trace["source_logsequence_trace"]
    assert trace[0]["episode_instance_ref"] == "EPI-000001"
    assert len(trace[0]["logs"]) == 2


def test_pattern_external_transition_summary_includes_kan_to_xun_water_axis():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    assert {
        "from_bagua": "坎",
        "to_bagua": "巽",
        "from_external_state": ["缺水", "過火", "缺木"],
        "to_external_state": ["過水", "過火", "缺木"],
        "changed_axes": ["水"],
        "support_count": 1,
    } in pattern.pattern_signature["external_transition_summary"]


def test_pattern_external_transition_summary_includes_xun_to_qian_wood_axis():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    assert {
        "from_bagua": "巽",
        "to_bagua": "乾",
        "from_external_state": ["過水", "過火", "缺木"],
        "to_external_state": ["過水", "過火", "過木"],
        "changed_axes": ["木"],
        "support_count": 1,
    } in pattern.pattern_signature["external_transition_summary"]


def test_basin_route_evidence_summary_is_separate_from_external_transition_summary():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    assert pattern.pattern_signature["basin_route_evidence_summary"]
    assert (
        pattern.pattern_signature["basin_route_evidence_summary"]
        != pattern.pattern_signature["external_transition_summary"]
    )


def test_pattern_signature_does_not_replace_source_episode_refs():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    assert pattern.pattern_signature != pattern.source_episodes
    assert pattern.source_episodes["source_episode_refs"]


def test_non_finalized_episode_cannot_create_approved_pattern():
    logs = [
        build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽", "RO-000001", "RO-000002"),
        build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾", "RO-000002", "RO-000003"),
    ]
    episode = build_episode_instance_from_logs("EPI-INVALID", logs, episode_state="candidate")
    pattern = build_pattern_from_episodes("PAT-INVALID", [episode], pattern_state="approved")
    assert pattern.pattern_state == "rejected"
    assert validate_pattern(pattern)


def test_pattern_state_is_approved_or_candidate_not_finalized():
    pattern = build_pattern_from_episodes("PAT-000001", [_canonical_episode()])
    assert pattern.pattern_state in {"approved", "candidate"}
    assert pattern.pattern_state != "finalized"
