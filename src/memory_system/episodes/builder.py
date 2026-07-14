from memory_system.codebooks.canonical import resolve_pair_code
from memory_system.episodes.models import EpisodeInstance
from memory_system.episodes.validators import validate_episode_instance, validate_log_sequence_continuity
from memory_system.logs.models import LogInstance


def derive_episode_code_from_logs(logs: list[LogInstance]) -> str:
    if not logs:
        raise ValueError("cannot derive EpisodeCode64 from empty LogSequence")
    return resolve_pair_code(logs[0].lower_bagua, logs[-1].upper_bagua, "EP")


def build_episode_instance_from_logs(
    episode_instance_id: str,
    logs: list[LogInstance],
    episode_state: str = "finalized",
    agent_id: str | None = None,
) -> EpisodeInstance:
    if not logs:
        raise ValueError("logs must not be empty")

    continuity_errors = validate_log_sequence_continuity(logs)
    all_logs_finalized = all(log.log_state == "finalized" for log in logs)
    effective_state = episode_state
    if episode_state == "finalized" and (continuity_errors or not all_logs_finalized):
        effective_state = "invalid"

    log_items = [
        {
            "sequence_no": index,
            "log_instance_ref": log.log_instance_id,
            "log_code_ref": log.log_code_ref,
            "lower_bagua": log.lower_bagua,
            "upper_bagua": log.upper_bagua,
            "external_transition": log.external_transition,
            "basin_route_evidence": log.basin_route_evidence,
            "observed_atomic_route": log.observed_atomic_route,
            "transition_validation": log.transition_validation,
        }
        for index, log in enumerate(logs, start=1)
    ]
    episode_code_ref = derive_episode_code_from_logs(logs)
    first_log = logs[0]
    last_log = logs[-1]

    episode = EpisodeInstance(
        schema_id="SCHEMA-03",
        schema_version="v1.0",
        episode_instance_id=episode_instance_id,
        episode_state=effective_state,
        episode_kind="log_sequence",
        agent_id=agent_id or "AGENT-001",
        temporal_extent={
            "start_observation_ref": first_log.endpoint_evidence.get("lower_observation_ref"),
            "end_observation_ref": last_log.endpoint_evidence.get("upper_observation_ref"),
        },
        log_sequence={
            "sequence_order": "ordered",
            "logs": log_items,
        },
        episode_boundary={
            "start_bagua": first_log.lower_bagua,
            "end_bagua": last_log.upper_bagua,
            "boundary_source": "first_log_lower_and_last_log_upper",
        },
        episode_code={
            "episode_code_ref": episode_code_ref,
            "start_bagua": first_log.lower_bagua,
            "end_bagua": last_log.upper_bagua,
            "derivation": "first_log.lower_bagua + last_log.upper_bagua",
            "lossy_summary": True,
        },
        continuity_validation={
            "log_sequence_continuous": not continuity_errors,
            "discontinuity_points": continuity_errors,
        },
        source_integrity={
            "all_logs_finalized": all_logs_finalized,
            "log_sequence_preserved": True,
            "source_log_transition_evidence_preserved": True,
        },
        status_flags={
            "episode_code_is_summary_not_replacement": True,
        },
        audit={
            "created_by": "EpisodeInstanceBuilder",
            "codebook_versions": {"CB-05": "v2.0", "CB-06": "v2.0"},
            "schema_versions": {"SCHEMA-03": "v1.0"},
        },
    )

    errors = validate_episode_instance(episode)
    if errors and episode.episode_state == "finalized":
        return EpisodeInstance(**{**episode.__dict__, "episode_state": "invalid"})
    return episode
