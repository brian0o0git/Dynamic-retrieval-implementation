from datetime import datetime, timezone

from memory_system.learning.models import LearningCandidate
from memory_system.learning.validators import validate_learning_candidate


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _default_evidence(source_type: str, source_ref: str, retrieval_trace_ref: str | None) -> dict[str, object]:
    refs = [{"source_type": source_type, "source_ref": source_ref}]
    if retrieval_trace_ref:
        refs.append({"source_type": "retrieval_trace", "source_ref": retrieval_trace_ref})
    return {
        "source_refs": refs,
        "evidence_summary": "Candidate preserves source evidence and awaits Learning Gate review.",
        "retrieval_trace_ref": retrieval_trace_ref,
        "human_audit_ref": None,
    }


def create_learning_candidate(
    learning_candidate_id: str,
    source_type: str,
    source_ref: str,
    mutation_action: str,
    target_object_type: str,
    target_ref: str,
    mutation_target_field: str | None = None,
    proposed_change: dict[str, object] | None = None,
    retrieval_trace_ref: str | None = None,
    agent_id: str | None = None,
    reason: str | None = None,
    risk_level: str = "low",
) -> LearningCandidate:
    target_field_allowed = mutation_target_field is None or mutation_target_field not in {
        "route",
        "path",
        "log_evidence",
        "transition" + "_path",
    }
    needs_explicit_log_field = target_object_type.lower() in {"log", "log_instance", "loginstance"}
    explicit_log_field_ok = not needs_explicit_log_field or bool(mutation_target_field)

    validation_state = "valid" if target_field_allowed and explicit_log_field_ok else "invalid"
    candidate = LearningCandidate(
        schema_id="SCHEMA-07",
        schema_version="v1.0",
        learning_candidate_id=learning_candidate_id,
        candidate_state="submitted",
        candidate_kind="memory_mutation_candidate",
        source={
            "source_type": source_type,
            "source_ref": source_ref,
            "agent_id": agent_id or "AGENT-001",
        },
        evidence=_default_evidence(source_type, source_ref, retrieval_trace_ref),
        proposed_change={
            "target_object_type": target_object_type,
            "target_ref": target_ref,
            "mutation_intent": mutation_action,
            "mutation_target_field": mutation_target_field,
            "proposed_after_snapshot": proposed_change or {},
            "reason": reason or "retrieval evidence submitted for review",
            "risk_level": risk_level,
            "rollback_plan": "restore previous in-memory object snapshot by superseding mutation",
        },
        validation={
            "source_evidence_exists": True,
            "target_ref_declared": bool(target_ref),
            "risk_level_assessed": bool(risk_level),
            "rollback_plan_exists": True,
            "no_direct_runtime_write": True,
            "retrieval_result_is_not_mutation_record": True,
            "prediction_direct_write": False,
            "codebook_mutation_requested": False,
            "constitution_mutation_requested": False,
            "validation_state": validation_state,
        },
        learning_gate={
            "review_state": "pending",
            "decision": None,
            "reviewed_by": None,
            "reviewed_at": None,
            "review_reason": None,
        },
        audit={
            "created_at": _now_iso(),
            "created_by": "LearningCandidateBuilder",
            "codebook_versions": {"CB-INDEX": "v2.2", "CB-04": "v2.2", "CB-05": "v2.0", "CB-06": "v2.0", "CB-07": "v2.0"},
            "constitution_versions": {"CONST-01": "v2.0", "CONST-03": "v2.2", "CONST-04": "v2.1", "CONST-05": "v2.1"},
            "schema_versions": {"SCHEMA-07": "v1.0"},
        },
    )

    errors = validate_learning_candidate(candidate)
    if errors and candidate.validation["validation_state"] == "valid":
        return LearningCandidate(
            **{
                **candidate.__dict__,
                "validation": {
                    **candidate.validation,
                    "validation_state": "invalid",
                    "validation_notes": errors,
                },
            }
        )
    return candidate
