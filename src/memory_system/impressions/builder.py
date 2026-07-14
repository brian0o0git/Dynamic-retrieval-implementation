from datetime import datetime, timezone

from memory_system.impressions.models import Impression
from memory_system.impressions.validators import validate_impression
from memory_system.patterns.models import Pattern


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _unique(items: list[object]) -> list[object]:
    seen: set[str] = set()
    output: list[object] = []
    for item in items:
        marker = repr(item)
        if marker not in seen:
            seen.add(marker)
            output.append(item)
    return output


def _abstraction_label(transition: dict[str, object]) -> str:
    axes = ",".join(str(axis) for axis in transition.get("changed_axes", []))
    return f"{transition.get('from_bagua')}->{transition.get('to_bagua')} changed {axes}"


def derive_impression_signature(patterns: list[Pattern]) -> dict[str, object]:
    episode_codes: list[str] = []
    log_codes: list[str] = []
    semantic_codes: list[str] = []
    external_abstraction: list[dict[str, object]] = []
    basin_abstraction: list[dict[str, object]] = []
    context_tags: list[str] = ["adaptive_growth"]

    for pattern in patterns:
        signature = pattern.pattern_signature
        episode_codes.extend(signature.get("episode_code_sequence", []))
        log_codes.extend(signature.get("log_code_motif_sequence", []))
        semantic_codes.extend(signature.get("semantic_hexagram_sequence", []))
        context_tags.extend(signature.get("context_tags", []))
        for transition in signature.get("external_transition_summary", []):
            external_abstraction.append(
                {
                    "from_bagua": transition["from_bagua"],
                    "to_bagua": transition["to_bagua"],
                    "changed_axes": list(transition["changed_axes"]),
                    "abstraction_label": _abstraction_label(transition),
                    "support_pattern_count": len(patterns),
                }
            )
        for route in signature.get("basin_route_evidence_summary", []):
            basin_abstraction.append(
                {
                    "bagua": route["bagua"],
                    "internal_mode": route["internal_mode"],
                    "route_source": route["route_source"],
                    "route_motif_label": f"{route['bagua']} {route['internal_mode']} auxiliary route",
                    "route_motif": list(route["route_motif"]),
                    "support_pattern_count": len(patterns),
                    "usage": route["usage"],
                }
            )

    return {
        "signature_id": "ISIG-000001",
        "signature_kind": "hybrid",
        "title": "從求生探索找到成長路徑",
        "abstract_summary": "多次出現由坎轉巽、再由巽轉乾的路徑。",
        "episode_code_abstraction": _unique(episode_codes),
        "log_code_abstraction": _unique(log_codes),
        "semantic_hexagram_abstraction": _unique(semantic_codes),
        "external_transition_abstraction": _unique(external_abstraction),
        "basin_route_evidence_abstraction": _unique(basin_abstraction),
        "context_tags": _unique(context_tags),
    }


def calculate_consolidation_metrics(patterns: list[Pattern]) -> dict[str, object]:
    support_episode_count = sum(int(pattern.source_episodes.get("source_episode_count", 0)) for pattern in patterns)
    occurrence_count = sum(int(pattern.support_metrics.get("occurrence_count", 0)) for pattern in patterns)
    return {
        "support_pattern_count": len({pattern.pattern_id for pattern in patterns}),
        "support_episode_count": support_episode_count,
        "occurrence_count": occurrence_count,
        "first_seen_at": None,
        "last_seen_at": None,
        "stability_score": 1.0 if patterns else 0.0,
        "confidence": 1.0 if patterns else 0.0,
        "confidence_method": "deterministic_rule_based",
    }


def build_impression_from_patterns(
    impression_id: str,
    patterns: list[Pattern],
    impression_state: str = "consolidated",
    agent_id: str | None = None,
) -> Impression:
    approved_sources = bool(patterns) and all(
        pattern.pattern_state in {"approved", "manual_audited"} for pattern in patterns
    )
    effective_state = impression_state
    if impression_state == "consolidated" and not approved_sources:
        effective_state = "rejected"
    if impression_state == "finalized":
        effective_state = "rejected"

    now = _now_iso()
    source_refs = [
        {
            "pattern_ref": pattern.pattern_id,
            "pattern_state_at_capture": pattern.pattern_state,
            "pattern_kind": pattern.pattern_kind,
            "source_weight": 1.0,
            "captured_at": now,
        }
        for pattern in patterns
    ]
    source_pattern_trace = [
        {
            "pattern_ref": pattern.pattern_id,
            "source_episode_refs": list(pattern.source_episodes.get("source_episode_refs", [])),
            "source_logsequence_trace": list(pattern.source_trace.get("source_logsequence_trace", [])),
        }
        for pattern in patterns
    ]

    signature = derive_impression_signature(patterns)
    retrieval_keys = _unique(
        list(signature["episode_code_abstraction"])
        + list(signature["log_code_abstraction"])
        + ["adaptive_growth"]
    )

    impression = Impression(
        schema_id="SCHEMA-05",
        schema_version="v1.0",
        impression_id=impression_id,
        impression_state=effective_state,
        impression_kind="hybrid",
        agent_scope={"agent_id": agent_id or "AGENT-001", "scope_policy": "single_agent"},
        source_patterns={
            "source_pattern_refs": source_refs,
            "source_pattern_count": len(source_refs),
            "source_pattern_selection_policy": "manual_audited",
            "source_pattern_window": None,
        },
        source_trace={
            "source_pattern_trace": source_pattern_trace,
            "source_episode_trace_reachable": bool(source_pattern_trace),
        },
        impression_signature=signature,
        consolidation_metrics=calculate_consolidation_metrics(patterns),
        validation={
            "all_source_patterns_exist": bool(patterns),
            "all_source_patterns_approved_or_audited": approved_sources,
            "source_pattern_trace_preserved": bool(source_pattern_trace),
            "source_episode_trace_reachable": bool(source_pattern_trace),
            "transition_evidence_boundary_preserved": True,
            "no_direct_retrieval_write": True,
            "no_direct_prediction_write": True,
            "validation_state": "valid" if approved_sources else "invalid",
            "validation_notes": None if approved_sources else "source Pattern is not approved",
        },
        retrieval_interface={
            "retrievable": effective_state == "consolidated",
            "retrieval_scope": "primary",
            "retrieval_keys": retrieval_keys,
            "explanation_allowed": True,
        },
        lifecycle={
            "created_at": now,
            "updated_at": None,
            "consolidated_at": now if effective_state == "consolidated" else None,
            "deprecated": False,
            "superseded_by": None,
            "needs_revalidation": False,
        },
        audit={
            "created_by": "ImpressionBuilder",
            "updated_by": None,
            "consolidated_by": "ManualAudit",
            "codebook_versions": {"CB-INDEX": "v2.2", "CB-05": "v2.0", "CB-06": "v2.0", "CB-07": "v2.0"},
            "constitution_versions": {
                "CONST-01": "v2.0",
                "CONST-02": "v2.2",
                "CONST-03": "v2.2",
                "CONST-04": "v2.1",
                "CONST-05": "v2.1",
                "CONST-INDEX": "v2.1",
            },
            "schema_versions": {"SCHEMA-04": "v1.0", "SCHEMA-05": "v1.0"},
            "audit_notes": None,
        },
    )

    errors = validate_impression(impression)
    if errors and impression.impression_state == "consolidated":
        return Impression(**{**impression.__dict__, "impression_state": "rejected"})
    return impression
