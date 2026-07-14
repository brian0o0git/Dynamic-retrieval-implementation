from dataclasses import dataclass, field


@dataclass(frozen=True)
class LearningCandidate:
    schema_id: str
    schema_version: str
    learning_candidate_id: str
    candidate_state: str
    candidate_kind: str
    source: dict[str, object]
    evidence: dict[str, object]
    proposed_change: dict[str, object]
    validation: dict[str, object]
    learning_gate: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)


@dataclass(frozen=True)
class MutationRecord:
    schema_id: str
    schema_version: str
    mutation_record_id: str
    mutation_state: str
    mutation_kind: str
    approved_candidate_ref: str
    target: dict[str, object]
    operation: dict[str, object]
    validation: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)


@dataclass(frozen=True)
class AuditRecord:
    schema_id: str
    schema_version: str
    audit_record_id: str
    audit_state: str
    audit_kind: str
    references: dict[str, object]
    approval: dict[str, object]
    checks: dict[str, object]
    immutability: dict[str, object]
    rollback: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)
