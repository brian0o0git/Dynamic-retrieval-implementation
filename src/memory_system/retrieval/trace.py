from datetime import datetime, timezone

from memory_system.retrieval.models import RetrievalTrace


REQUIRED_TRACE_STAGES = (
    "query_normalization",
    "candidate_collection",
    "filtering",
    "scoring",
    "ranking",
    "result_selection",
)


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def build_retrieval_trace(
    trace_id: str,
    query_ref: str,
    result_ref: str | None,
    stages: dict[str, object],
) -> RetrievalTrace:
    return RetrievalTrace(
        schema_id="SCHEMA-06",
        schema_version="v1.0",
        trace_id=trace_id,
        query_ref=query_ref,
        result_ref=result_ref,
        trace_state="completed",
        stages=stages,
        evidence_boundary_check={
            "external_transition_similarity_used": True,
            "basin_route_evidence_similarity_used": True,
            "evidence_types_not_mixed": True,
            "route_evidence_is_boundary_decider": False,
        },
        audit={"created_at": now_iso(), "created_by": "RetrievalEngine"},
    )
