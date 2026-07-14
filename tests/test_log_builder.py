from memory_system.logs import (
    attach_basin_route_evidence,
    build_log_instance_from_bagua_pair,
    build_log_instance_from_observations,
    derive_external_transition,
    validate_log_instance,
)
from memory_system.observations import create_manual_observation


def test_kan_to_xun_creates_log_21_from_observations():
    lower = create_manual_observation("RO-000001", "坎", "防守", 1)
    upper = create_manual_observation("RO-000002", "巽", "專家", 2)
    log = build_log_instance_from_observations("LOGI-000001", lower, upper)
    assert log.log_code_ref == "LOG-21"
    assert validate_log_instance(log) == []


def test_xun_to_qian_creates_log_33():
    log = build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾")
    assert log.log_code_ref == "LOG-33"


def test_xun_to_qian_does_not_create_log_37():
    log = build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾")
    assert log.log_code_ref != "LOG-37"


def test_kan_to_xun_changed_axes_is_water():
    transition = derive_external_transition("坎", "巽")
    assert transition["changed_axes"] == ["水"]


def test_xun_to_qian_changed_axes_is_wood():
    transition = derive_external_transition("巽", "乾")
    assert transition["changed_axes"] == ["木"]


def test_kan_fangshou_route_path_appears_only_in_basin_route_evidence():
    log = build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽")
    route_path = log.basin_route_evidence["lower_basin"]["route_path"]
    assert route_path == ["缺水", "缺木", "過土", "缺水", "過火", "缺金", "缺水"]
    assert route_path != log.external_transition["from_external_state"]
    assert route_path != log.external_transition["to_external_state"]


def test_basin_route_evidence_is_not_external_transition():
    log = build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽")
    assert log.basin_route_evidence != log.external_transition


def test_boundary_decider_flags_are_false():
    log = build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽")
    assert log.transition_validation["route_evidence_is_boundary_decider"] is False
    assert log.transition_validation["semantic_hexagram_is_boundary_decider"] is False
    assert log.transition_validation["micro_cycle_is_boundary_decider"] is False


def test_observed_atomic_route_exists():
    log = build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽")
    assert log.observed_atomic_route["route_states"] == []
    assert log.observed_atomic_route["all_edges_legal"] is None


def test_invalid_bagua_pair_fails_validation():
    log = build_log_instance_from_bagua_pair("LOGI-INVALID", "不存在", "巽")
    assert log.log_state == "invalid"
    assert validate_log_instance(log)


def test_attach_basin_route_evidence_uses_auxiliary_usage():
    evidence = attach_basin_route_evidence("坎", "巽")
    assert evidence["lower_basin"]["usage"] == "auxiliary_evidence"
