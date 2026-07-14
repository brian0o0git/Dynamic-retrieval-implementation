from memory_system.learning.models import AuditRecord, LearningCandidate, MutationRecord


FORBIDDEN_MUTATION_TARGET_FIELDS = (
    "route",
    "path",
    "log_evidence",
    "transition" + "_path",
)

ALLOWED_LOG_EVIDENCE_MUTATION_FIELDS = (
    "external_transition",
    "basin_route_evidence",
    "observed_atomic_route",
    "transition_validation",
    "endpoint_evidence",
)

APPROVED_STATES = {"approved"}
REJECTED_STATES = {"rejected"}
VALID_CANDIDATE_STATES = {
    "submitted",
    "under_review",
    "approved",
    "rejected",
    "deferred",
    "needs_more_evidence",
    "superseded",
}
VALID_MUTATION_STATES = {"planned", "applied", "failed", "rolled_back", "superseded", "deprecated"}


def _state_is_valid(validation: dict[str, object]) -> bool:
    return validation.get("validation_state") == "valid"


def validate_learning_candidate(candidate: LearningCandidate) -> list[str]:
    errors: list[str] = []
    if candidate.schema_id != "SCHEMA-07":
        errors.append("LearningCandidate must use SCHEMA-07")
    if candidate.candidate_state not in VALID_CANDIDATE_STATES:
        errors.append("LearningCandidate has invalid decision state")
    if not candidate.source.get("source_type") or not candidate.source.get("source_ref"):
        errors.append("LearningCandidate requires source evidence")
    if not candidate.evidence.get("source_refs"):
        errors.append("LearningCandidate evidence must preserve source_refs")
    if not candidate.proposed_change.get("target_object_type"):
        errors.append("LearningCandidate requires target_object_type")
    if not candidate.proposed_change.get("target_ref"):
        errors.append("LearningCandidate requires target_ref")
    if not candidate.proposed_change.get("mutation_intent"):
        errors.append("LearningCandidate requires mutation_intent")

    target_field = candidate.proposed_change.get("mutation_target_field")
    if target_field in FORBIDDEN_MUTATION_TARGET_FIELDS:
        errors.append(f"forbidden mutation target field: {target_field}")

    target_type = str(candidate.proposed_change.get("target_object_type", "")).lower()
    if target_type in {"log", "log_instance", "loginstance"}:
        if not target_field:
            errors.append("Log evidence mutation requires explicit mutation_target_field")
        elif target_field not in ALLOWED_LOG_EVIDENCE_MUTATION_FIELDS:
            errors.append(f"unsupported Log evidence mutation target field: {target_field}")

    if candidate.validation.get("no_direct_runtime_write") is not True:
        errors.append("LearningCandidate must preserve runtime write boundary")
    if candidate.validation.get("retrieval_result_is_not_mutation_record") is not True:
        errors.append("RetrievalResult must not be treated as MutationRecord")
    if not _state_is_valid(candidate.validation):
        errors.append("LearningCandidate validation_state must be valid")
    return errors


def validate_mutation_record(mutation_record: MutationRecord) -> list[str]:
    errors: list[str] = []
    if mutation_record.schema_id != "SCHEMA-07":
        errors.append("MutationRecord must use SCHEMA-07")
    if mutation_record.mutation_state not in VALID_MUTATION_STATES:
        errors.append("MutationRecord has invalid application state")
    if not mutation_record.approved_candidate_ref:
        errors.append("MutationRecord requires approved_candidate_ref")
    if mutation_record.validation.get("candidate_approved") is not True:
        errors.append("MutationRecord requires approved LearningCandidate")
    if mutation_record.validation.get("approved_by_learning_gate") is not True:
        errors.append("MutationRecord must be approved by Learning Gate")
    if mutation_record.validation.get("direct_retrieval_write") is not False:
        errors.append("RetrievalResult cannot directly create MutationRecord")
    if mutation_record.validation.get("prediction_direct_write") is not False:
        errors.append("Prediction cannot directly create MutationRecord")
    if not _state_is_valid(mutation_record.validation):
        errors.append("MutationRecord validation_state must be valid")
    return errors


def validate_audit_record(audit_record: AuditRecord) -> list[str]:
    errors: list[str] = []
    if audit_record.schema_id != "SCHEMA-07":
        errors.append("AuditRecord must use SCHEMA-07")
    if not audit_record.references.get("learning_candidate_ref"):
        errors.append("AuditRecord requires learning_candidate_ref")
    if not audit_record.references.get("mutation_record_ref"):
        errors.append("AuditRecord requires mutation_record_ref")
    if audit_record.immutability.get("append_only") is not True:
        errors.append("AuditRecord must be append-only")
    if audit_record.checks.get("mutation_has_approved_candidate") is not True:
        errors.append("AuditRecord must confirm approved candidate")
    if audit_record.checks.get("learning_gate_reviewed") is not True:
        errors.append("AuditRecord must confirm Learning Gate review")
    return errors
