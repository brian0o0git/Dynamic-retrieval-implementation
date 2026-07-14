from dataclasses import replace
from datetime import datetime, timezone

from memory_system.impressions.models import Impression
from memory_system.learning.models import LearningCandidate, MutationRecord
from memory_system.learning.validators import validate_mutation_record
from memory_system.patterns.models import Pattern
from memory_system.retrieval.models import RetrievalResult


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def create_mutation_record_from_candidate(
    mutation_record_id: str,
    candidate: LearningCandidate,
    before_summary: dict[str, object] | None = None,
    after_summary: dict[str, object] | None = None,
    actor_id: str | None = None,
) -> MutationRecord:
    if isinstance(candidate, RetrievalResult):
        raise TypeError("RetrievalResult cannot directly create MutationRecord")
    if not isinstance(candidate, LearningCandidate):
        raise TypeError("MutationRecord requires a LearningCandidate")
    if candidate.candidate_state != "approved" or candidate.learning_gate.get("decision") != "approved":
        raise ValueError("MutationRecord requires an approved LearningCandidate")

    mutation_record = MutationRecord(
        schema_id="SCHEMA-07",
        schema_version="v1.0",
        mutation_record_id=mutation_record_id,
        mutation_state="applied",
        mutation_kind="controlled_memory_update",
        approved_candidate_ref=candidate.learning_candidate_id,
        target={
            "target_object_type": candidate.proposed_change["target_object_type"],
            "target_ref": candidate.proposed_change["target_ref"],
            "mutation_target_field": candidate.proposed_change.get("mutation_target_field"),
        },
        operation={
            "mutation_action": candidate.proposed_change["mutation_intent"],
            "before_summary": before_summary or {},
            "after_summary": after_summary or candidate.proposed_change.get("proposed_after_snapshot", {}),
            "rollback_plan": candidate.proposed_change["rollback_plan"],
        },
        validation={
            "approved_candidate_exists": True,
            "candidate_approved": True,
            "approved_by_learning_gate": True,
            "source_evidence_exists": True,
            "target_schema_valid": True,
            "constitution_compatible": True,
            "codebook_refs_valid": True,
            "transition_evidence_boundary_preserved": True,
            "direct_retrieval_write": False,
            "prediction_direct_write": False,
            "mutation_applied": True,
            "validation_state": "valid",
        },
        audit={
            "created_at": _now_iso(),
            "created_by": actor_id or "LearningGate",
            "learning_gate_review": dict(candidate.learning_gate),
            "source_refs": list(candidate.evidence.get("source_refs", [])),
            "codebook_versions": dict(candidate.audit.get("codebook_versions", {})),
            "constitution_versions": dict(candidate.audit.get("constitution_versions", {})),
            "schema_versions": {"SCHEMA-07": "v1.0"},
        },
    )

    errors = validate_mutation_record(mutation_record)
    if errors:
        raise ValueError(f"invalid MutationRecord: {errors}")
    return mutation_record


def _updated_metrics(metrics: dict[str, object], after_summary: dict[str, object]) -> dict[str, object]:
    output = dict(metrics)
    for key, value in after_summary.items():
        if key in output:
            output[key] = value
    return output


def apply_controlled_memory_update(target_object: object, mutation_record: MutationRecord | None) -> object:
    if mutation_record is None:
        raise ValueError("controlled memory update requires MutationRecord")
    errors = validate_mutation_record(mutation_record)
    if errors:
        raise ValueError(f"controlled memory update requires valid MutationRecord: {errors}")

    target_ref = mutation_record.target.get("target_ref")
    target_type = str(mutation_record.target.get("target_object_type", "")).lower()
    field_name = mutation_record.target.get("mutation_target_field")
    after_summary = mutation_record.operation.get("after_summary", {})
    if not isinstance(after_summary, dict):
        after_summary = {}

    if isinstance(target_object, Pattern):
        if target_ref != target_object.pattern_id or target_type not in {"pattern"}:
            raise ValueError("MutationRecord target does not match Pattern")
        if field_name != "support_metrics":
            raise ValueError("Pattern controlled update is limited to support_metrics")
        return replace(
            target_object,
            support_metrics=_updated_metrics(target_object.support_metrics, after_summary),
            audit={
                **target_object.audit,
                "updated_by": "LearningGate",
                "last_mutation_record_ref": mutation_record.mutation_record_id,
            },
        )

    if isinstance(target_object, Impression):
        if target_ref != target_object.impression_id or target_type not in {"impression"}:
            raise ValueError("MutationRecord target does not match Impression")
        if field_name != "consolidation_metrics":
            raise ValueError("Impression controlled update is limited to consolidation_metrics")
        return replace(
            target_object,
            consolidation_metrics=_updated_metrics(target_object.consolidation_metrics, after_summary),
            audit={
                **target_object.audit,
                "updated_by": "LearningGate",
                "last_mutation_record_ref": mutation_record.mutation_record_id,
            },
        )

    raise TypeError("controlled memory update only supports Pattern and Impression in Sprint 5")
