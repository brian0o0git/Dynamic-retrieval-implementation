from memory_system.episodes import (
    build_episode_instance_from_logs,
    derive_episode_code_from_logs,
    validate_episode_instance,
    validate_log_sequence_continuity,
)
from memory_system.logs import build_log_instance_from_bagua_pair


def _canonical_logs():
    return [
        build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽", "RO-000001", "RO-000002"),
        build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾", "RO-000002", "RO-000003"),
    ]


def test_log_21_and_log_33_create_episode_instance():
    episode = build_episode_instance_from_logs("EPI-000001", _canonical_logs())
    assert episode.episode_instance_id == "EPI-000001"
    assert episode.episode_state == "finalized"
    assert validate_episode_instance(episode) == []


def test_episode_code_derived_as_ep_17():
    logs = _canonical_logs()
    episode = build_episode_instance_from_logs("EPI-000001", logs)
    assert derive_episode_code_from_logs(logs) == "EP-17"
    assert episode.episode_code["episode_code_ref"] == "EP-17"


def test_episode_start_and_end_bagua():
    episode = build_episode_instance_from_logs("EPI-000001", _canonical_logs())
    assert episode.episode_boundary["start_bagua"] == "坎"
    assert episode.episode_boundary["end_bagua"] == "乾"


def test_log_sequence_is_preserved():
    episode = build_episode_instance_from_logs("EPI-000001", _canonical_logs())
    assert len(episode.log_sequence["logs"]) == 2
    assert episode.source_integrity["log_sequence_preserved"] is True


def test_episode_code_is_summary_not_replacement():
    episode = build_episode_instance_from_logs("EPI-000001", _canonical_logs())
    assert episode.episode_code["lossy_summary"] is True
    assert episode.status_flags["episode_code_is_summary_not_replacement"] is True


def test_continuity_passes_for_kan_xun_and_xun_qian():
    assert validate_log_sequence_continuity(_canonical_logs()) == []


def test_discontinuity_fails_for_invalid_log_sequence():
    logs = [
        build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽"),
        build_log_instance_from_bagua_pair("LOGI-INVALID", "乾", "巽"),
    ]
    assert validate_log_sequence_continuity(logs)


def test_episode_cannot_be_finalized_if_source_logs_are_not_finalized():
    logs = [
        build_log_instance_from_bagua_pair("LOGI-000001", "坎", "巽"),
        build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾", log_state="pending"),
    ]
    episode = build_episode_instance_from_logs("EPI-INVALID", logs)
    assert episode.episode_state == "invalid"
    assert validate_episode_instance(episode)


def test_xun_qian_is_log_33_not_log_37():
    log = build_log_instance_from_bagua_pair("LOGI-000002", "巽", "乾")
    assert log.log_code_ref == "LOG-33"
    assert log.log_code_ref != "LOG-37"
