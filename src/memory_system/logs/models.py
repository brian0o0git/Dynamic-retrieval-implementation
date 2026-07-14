from dataclasses import dataclass, field


@dataclass(frozen=True)
class LogInstance:
    schema_id: str
    schema_version: str
    log_instance_id: str
    log_state: str
    lower_bagua: str
    upper_bagua: str
    log_code_ref: str
    semantic_hexagram_ref: str
    endpoint_evidence: dict[str, object]
    external_transition: dict[str, object]
    basin_route_evidence: dict[str, object]
    observed_atomic_route: dict[str, object]
    transition_validation: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)
