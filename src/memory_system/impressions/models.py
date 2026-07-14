from dataclasses import dataclass, field


@dataclass(frozen=True)
class Impression:
    schema_id: str
    schema_version: str
    impression_id: str
    impression_state: str
    impression_kind: str
    agent_scope: dict[str, object]
    source_patterns: dict[str, object]
    source_trace: dict[str, object]
    impression_signature: dict[str, object]
    consolidation_metrics: dict[str, object]
    validation: dict[str, object]
    retrieval_interface: dict[str, object]
    lifecycle: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)
