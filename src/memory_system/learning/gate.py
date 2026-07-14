from dataclasses import replace
from datetime import datetime, timezone

from memory_system.learning.models import LearningCandidate
from memory_system.learning.validators import validate_learning_candidate


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def review_learning_candidate(
    candidate: LearningCandidate,
    approve: bool,
    approver_id: str,
    approval_reason: str,
) -> LearningCandidate:
    errors = validate_learning_candidate(candidate)
    if approve and errors:
        raise ValueError(f"cannot approve invalid LearningCandidate: {errors}")

    decision = "approved" if approve else "rejected"
    return replace(
        candidate,
        candidate_state=decision,
        learning_gate={
            **candidate.learning_gate,
            "review_state": "completed",
            "decision": decision,
            "reviewed_by": approver_id,
            "reviewed_at": _now_iso(),
            "review_reason": approval_reason,
        },
        audit={
            **candidate.audit,
            "reviewed_by": approver_id,
            "review_reason": approval_reason,
        },
    )
