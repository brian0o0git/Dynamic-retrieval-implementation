from dataclasses import dataclass, field


@dataclass(frozen=True)
class Pattern:
    schema_id: str
    schema_version: str
    pattern_id: str
    pattern_state: str
    pattern_kind: str
    agent_scope: dict[str, object]
    source_episodes: dict[str, object]
    source_trace: dict[str, object]
    pattern_signature: dict[str, object]
    support_metrics: dict[str, object]
    validation: dict[str, object]
    promotion: dict[str, object]
    lifecycle: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)
