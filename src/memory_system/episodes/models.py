from dataclasses import dataclass, field


@dataclass(frozen=True)
class EpisodeInstance:
    schema_id: str
    schema_version: str
    episode_instance_id: str
    episode_state: str
    episode_kind: str
    agent_id: str
    temporal_extent: dict[str, object]
    log_sequence: dict[str, object]
    episode_boundary: dict[str, object]
    episode_code: dict[str, object]
    continuity_validation: dict[str, object]
    source_integrity: dict[str, object]
    status_flags: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)
