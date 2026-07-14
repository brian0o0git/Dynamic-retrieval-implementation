from datetime import datetime, timezone

from memory_system.learning.models import AuditRecord, LearningCandidate, MutationRecord
from memory_system.learning.validators import validate_audit_record, validate_mutation_record


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def create_audit_record(
    audit_record_id: str,
    candidate: LearningCandidate,
    mutation_record: MutationRecord,
    approver_id: str,
    approval_reason: str,
) -> AuditRecord:
    mutation_errors = validate_mutation_record(mutation_record)
    if mutation_errors:
        raise ValueError(f"cannot audit invalid MutationRecord: {mutation_errors}")
    if mutation_record.approved_candidate_ref != candidate.learning_candidate_id:
        raise ValueError("AuditRecord candidate and MutationRecord references must match")

    audit_record = AuditRecord(
        schema_id="SCHEMA-07",
        schema_version="v1.0",
        audit_record_id=audit_record_id,
        audit_state="recorded",
        audit_kind="learning_gate_mutation_audit",
        references={
            "learning_candidate_ref": candidate.learning_candidate_id,
            "mutation_record_ref": mutation_record.mutation_record_id,
            "source_refs": list(candidate.evidence.get("source_refs", [])),
            "target_ref": mutation_record.target.get("target_ref"),
        },
        approval={
            "approved_by": approver_id,
            "approval_reason": approval_reason,
            "approved_at": _now_iso(),
            "candidate_decision": candidate.learning_gate.get("decision"),
        },
        checks={
            "mutation_has_approved_candidate": True,
            "learning_gate_reviewed": True,
            "source_evidence_preserved": True,
            "rollback_plan_exists": bool(mutation_record.operation.get("rollback_plan")),
            "retrieval_was_read_only": mutation_record.validation.get("direct_retrieval_write") is False,
            "prediction_simulation_deferred": True,
        },
        immutability={
            "append_only": True,
            "hard_delete_forbidden": True,
            "supersede_instead_of_edit": True,
        },
        rollback={
            "rollback_plan": mutation_record.operation.get("rollback_plan"),
            "rollback_record_required": True,
        },
        audit={
            "created_at": _now_iso(),
            "created_by": "AuditRecordBuilder",
            "schema_versions": {"SCHEMA-07": "v1.0"},
        },
    )

    errors = validate_audit_record(audit_record)
    if errors:
        raise ValueError(f"invalid AuditRecord: {errors}")
    return audit_record
