from memory_system.retrieval.models import RetrievalResult, RetrievalTrace
from memory_system.retrieval.trace import REQUIRED_TRACE_STAGES


def validate_retrieval_result(result: RetrievalResult) -> list[str]:
    errors: list[str] = []
    if result.schema_id != "SCHEMA-06":
        errors.append("schema_id must be SCHEMA-06")
    for key in (
        "memory_modified",
        "support_count_modified",
        "occurrence_count_modified",
        "mutation_record_created",
    ):
        if result.read_only_validation.get(key) is not False:
            errors.append(f"{key} must be false")
    if result.learning_candidate.get("learning_candidate_ref") is not None:
        errors.append("Sprint 4 must not create LearningCandidate object")
    return errors


def validate_retrieval_trace(trace: RetrievalTrace) -> list[str]:
    errors: list[str] = []
    if trace.schema_id != "SCHEMA-06":
        errors.append("schema_id must be SCHEMA-06")
    for stage in REQUIRED_TRACE_STAGES:
        if stage not in trace.stages:
            errors.append(f"missing trace stage: {stage}")
    boundary = trace.evidence_boundary_check
    if boundary.get("evidence_types_not_mixed") is not True:
        errors.append("evidence_types_not_mixed must be true")
    if boundary.get("route_evidence_is_boundary_decider") is not False:
        errors.append("route_evidence_is_boundary_decider must be false")
    return errors
