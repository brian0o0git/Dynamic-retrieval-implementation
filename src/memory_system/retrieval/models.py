from dataclasses import dataclass, field


@dataclass(frozen=True)
class RetrievalQuery:
    schema_id: str
    schema_version: str
    query_id: str
    query_state: str
    query_kind: str
    requester: dict[str, object]
    query_input: dict[str, object]
    search_scope: dict[str, object]
    ranking_policy: dict[str, object]
    safety_policy: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)


@dataclass(frozen=True)
class RetrievalResult:
    schema_id: str
    schema_version: str
    result_id: str
    query_ref: str
    result_state: str
    selected_items: list[dict[str, object]]
    result_summary: dict[str, object]
    learning_candidate: dict[str, object]
    read_only_validation: dict[str, bool]
    audit: dict[str, object] = field(default_factory=dict)


@dataclass(frozen=True)
class RetrievalTrace:
    schema_id: str
    schema_version: str
    trace_id: str
    query_ref: str
    result_ref: str | None
    trace_state: str
    stages: dict[str, object]
    evidence_boundary_check: dict[str, object]
    audit: dict[str, object] = field(default_factory=dict)
