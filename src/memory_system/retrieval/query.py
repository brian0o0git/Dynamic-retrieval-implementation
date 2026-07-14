from datetime import datetime, timezone

from memory_system.codebooks.canonical import CANONICAL_BASIN_ROUTE_PATHS, get_bagua_external_state, get_changed_axes
from memory_system.retrieval.models import RetrievalQuery
from memory_system.retrieval.scoring import DEFAULT_RETRIEVAL_WEIGHTS


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def create_retrieval_query(
    query_id: str,
    episode_code_refs: list[str] | None = None,
    log_code_refs: list[str] | None = None,
    semantic_hexagram_refs: list[str] | None = None,
    context_tags: list[str] | None = None,
    agent_id: str | None = None,
) -> RetrievalQuery:
    log_refs = log_code_refs or []
    semantic_refs = semantic_hexagram_refs or [code.replace("LOG", "SEMHEX") for code in log_refs]
    external_transition_query = [
        {
            "from_bagua": "坎",
            "to_bagua": "巽",
            "from_external_state": get_bagua_external_state("坎"),
            "to_external_state": get_bagua_external_state("巽"),
            "changed_axes": get_changed_axes("坎", "巽"),
        },
        {
            "from_bagua": "巽",
            "to_bagua": "乾",
            "from_external_state": get_bagua_external_state("巽"),
            "to_external_state": get_bagua_external_state("乾"),
            "changed_axes": get_changed_axes("巽", "乾"),
        },
    ]
    basin_route_evidence_query = [
        {
            "bagua": "坎",
            "internal_mode": "防守",
            "route_source": "CB-04",
            "route_motif": list(CANONICAL_BASIN_ROUTE_PATHS[("坎", "防守")]),
            "usage": "auxiliary_evidence",
        }
    ]

    return RetrievalQuery(
        schema_id="SCHEMA-06",
        schema_version="v1.0",
        query_id=query_id,
        query_state="created",
        query_kind="hybrid_memory_retrieval",
        requester={
            "agent_id": agent_id or "AGENT-001",
            "requester_type": "agent",
            "request_context_ref": None,
        },
        query_input={
            "input_mode": "hybrid",
            "episode_code_refs": episode_code_refs or [],
            "log_code_refs": log_refs,
            "semantic_hexagram_refs": semantic_refs,
            "external_transition_query": external_transition_query,
            "basin_route_evidence_query": basin_route_evidence_query,
            "context_tags": context_tags or [],
            "raw_text_query": None,
        },
        search_scope={
            "memory_scope": "impressions_first",
            "agent_scope_policy": "same_agent_only",
            "include_impressions": True,
            "include_patterns": True,
            "include_episodes": True,
            "include_logs": False,
            "include_deprecated": False,
            "include_anomalous": False,
        },
        ranking_policy={
            "ranking_method": "weighted_sum",
            "weights": dict(DEFAULT_RETRIEVAL_WEIGHTS),
            "max_results": 5,
            "score_threshold": 0.0,
        },
        safety_policy={
            "read_only_enforced": True,
            "allow_learning_candidate_output": False,
            "allow_direct_mutation": False,
        },
        audit={
            "created_at": _now_iso(),
            "created_by": "RetrievalEngine",
            "codebook_versions": {"CB-INDEX": "v2.2", "CB-04": "v2.2", "CB-05": "v2.0", "CB-06": "v2.0", "CB-07": "v2.0"},
            "constitution_versions": {
                "CONST-01": "v2.0",
                "CONST-02": "v2.2",
                "CONST-03": "v2.2",
                "CONST-04": "v2.1",
                "CONST-05": "v2.1",
                "CONST-INDEX": "v2.1",
            },
            "schema_versions": {
                "SCHEMA-02": "v1.0",
                "SCHEMA-03": "v1.0",
                "SCHEMA-04": "v1.0",
                "SCHEMA-05": "v1.0",
                "SCHEMA-06": "v1.0",
            },
        },
    )
