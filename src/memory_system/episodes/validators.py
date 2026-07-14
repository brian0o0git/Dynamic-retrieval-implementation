from memory_system.episodes.models import EpisodeInstance
from memory_system.logs.models import LogInstance


def validate_log_sequence_continuity(logs: list[LogInstance]) -> list[str]:
    errors: list[str] = []
    if not logs:
        return ["LogSequence must not be empty"]

    for index, (current_log, next_log) in enumerate(zip(logs, logs[1:]), start=1):
        if current_log.upper_bagua != next_log.lower_bagua:
            errors.append(
                f"discontinuity at {index}: {current_log.upper_bagua} != {next_log.lower_bagua}"
            )
    return errors


def validate_episode_instance(episode: EpisodeInstance) -> list[str]:
    errors: list[str] = []

    if not episode.source_integrity.get("all_logs_finalized"):
        errors.append("finalized EpisodeInstance requires finalized source logs")
    if not episode.source_integrity.get("log_sequence_preserved"):
        errors.append("EpisodeInstance must preserve full LogSequence")
    if not episode.status_flags.get("episode_code_is_summary_not_replacement"):
        errors.append("EpisodeCode64 must be a summary, not replacement")
    if not episode.continuity_validation.get("log_sequence_continuous"):
        errors.append("LogSequence continuity must pass")

    return errors
