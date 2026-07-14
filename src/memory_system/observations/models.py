from dataclasses import dataclass, field


@dataclass(frozen=True)
class RegimeObservation:
    schema_id: str
    schema_version: str
    observation_id: str
    observation_state: str
    timestamp: str
    sequence_index: int
    agent_id: str
    source_port: str
    source_ref: str | None
    regime_input: dict[str, object | None]
    encoded_regime: dict[str, object]
    confidence: float
    validation: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)
