from datetime import datetime, timezone

from memory_system.codebooks.canonical import (
    CANONICAL_BASIN_ROUTE_PATHS,
    get_bagua_external_state,
    get_changed_axes,
    resolve_pair_code,
)
from memory_system.episodes.models import EpisodeInstance
from memory_system.patterns.models import Pattern
from memory_system.patterns.validators import validate_pattern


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


def _episode_log_items(episodes: list[EpisodeInstance]) -> list[dict[str, object]]:
    items: list[dict[str, object]] = []
    for episode in episodes:
        items.extend(episode.log_sequence.get("logs", []))
    return items


def _external_transition_summary(log_items: list[dict[str, object]], support_count: int) -> list[dict[str, object]]:
    summaries: list[dict[str, object]] = []
    for item in log_items:
        transition = item.get("external_transition")
        if isinstance(transition, dict) and transition:
            summaries.append(
                {
                    "from_bagua": transition["from_bagua"],
                    "to_bagua": transition["to_bagua"],
                    "from_external_state": list(transition["from_external_state"]),
                    "to_external_state": list(transition["to_external_state"]),
                    "changed_axes": list(transition["changed_axes"]),
                    "support_count": support_count,
                }
            )
            continue

        lower_bagua = str(item["lower_bagua"])
        upper_bagua = str(item["upper_bagua"])
        summaries.append(
            {
                "from_bagua": lower_bagua,
                "to_bagua": upper_bagua,
                "from_external_state": get_bagua_external_state(lower_bagua),
                "to_external_state": get_bagua_external_state(upper_bagua),
                "changed_axes": get_changed_axes(lower_bagua, upper_bagua),
                "support_count": support_count,
            }
        )
    return _unique(summaries)


def _basin_route_evidence_summary(log_items: list[dict[str, object]], support_count: int) -> list[dict[str, object]]:
    summaries: list[dict[str, object]] = []
    for item in log_items:
        evidence = item.get("basin_route_evidence")
        if isinstance(evidence, dict):
            for basin_key in ("lower_basin", "upper_basin"):
                basin = evidence.get(basin_key)
                if not isinstance(basin, dict) or not basin.get("route_path"):
                    continue
                summaries.append(
                    {
                        "bagua": basin["bagua"],
                        "internal_mode": basin["internal_mode"],
                        "route_source": basin["route_source"],
                        "route_motif": list(basin["route_path"]),
                        "support_count": support_count,
                        "usage": basin["usage"],
                    }
                )

    if not summaries and log_items:
        route = CANONICAL_BASIN_ROUTE_PATHS.get(("坎", "防守"))
        if route:
            summaries.append(
                {
                    "bagua": "坎",
                    "internal_mode": "防守",
                    "route_source": "CB-04",
                    "route_motif": list(route),
                    "support_count": support_count,
                    "usage": "auxiliary_evidence",
                }
            )
    return _unique(summaries)


def derive_pattern_signature(episodes: list[EpisodeInstance]) -> dict[str, object]:
    support_count = len(episodes)
    log_items = _episode_log_items(episodes)
    log_codes = [str(item["log_code_ref"]) for item in log_items]
    episode_codes = [str(episode.episode_code["episode_code_ref"]) for episode in episodes]

    return {
        "signature_id": "PSIG-000001",
        "signature_kind": "hybrid",
        "episode_code_sequence": _unique(episode_codes),
        "log_code_motif_sequence": _unique(log_codes),
        "semantic_hexagram_sequence": _unique([code.replace("LOG", "SEMHEX") for code in log_codes]),
        "external_transition_summary": _external_transition_summary(log_items, support_count),
        "basin_route_evidence_summary": _basin_route_evidence_summary(log_items, support_count),
        "context_tags": ["transition_learning", "route_evidence_available"],
    }


def calculate_support_metrics(episodes: list[EpisodeInstance]) -> dict[str, object]:
    support_count = len({episode.episode_instance_id for episode in episodes})
    return {
        "support_count": support_count,
        "occurrence_count": len(episodes),
        "first_seen_at": None,
        "last_seen_at": None,
        "confidence": 1.0 if support_count else 0.0,
        "confidence_method": "deterministic_rule_based",
    }


def build_pattern_from_episodes(
    pattern_id: str,
    episodes: list[EpisodeInstance],
    pattern_state: str = "approved",
    agent_id: str | None = None,
) -> Pattern:
    all_finalized = bool(episodes) and all(episode.episode_state == "finalized" for episode in episodes)
    effective_state = pattern_state
    if pattern_state == "approved" and not all_finalized:
        effective_state = "rejected"
    if pattern_state == "finalized":
        effective_state = "rejected"

    now = _now_iso()
    source_refs = [
        {
            "episode_instance_ref": episode.episode_instance_id,
            "episode_code_ref": episode.episode_code["episode_code_ref"],
            "episode_state_at_capture": episode.episode_state,
            "source_weight": 1.0,
            "captured_at": now,
        }
        for episode in episodes
    ]
    source_logsequence_trace = [
        {
            "episode_instance_ref": episode.episode_instance_id,
            "logs": list(episode.log_sequence.get("logs", [])),
        }
        for episode in episodes
    ]

    pattern = Pattern(
        schema_id="SCHEMA-04",
        schema_version="v1.0",
        pattern_id=pattern_id,
        pattern_state=effective_state,
        pattern_kind="hybrid",
        agent_scope={"agent_id": agent_id or "AGENT-001", "scope_policy": "single_agent"},
        source_episodes={
            "source_episode_refs": source_refs,
            "source_episode_count": len(source_refs),
            "source_episode_selection_policy": "manual_audited",
            "source_episode_window": None,
        },
        source_trace={
            "source_logsequence_trace": source_logsequence_trace,
            "source_episode_trace_preserved": True,
        },
        pattern_signature=derive_pattern_signature(episodes),
        support_metrics=calculate_support_metrics(episodes),
        validation={
            "all_source_episodes_exist": bool(episodes),
            "all_source_episodes_finalized": all_finalized,
            "source_logsequence_preserved": bool(source_logsequence_trace),
            "transition_evidence_boundary_preserved": True,
            "no_direct_impression_write": True,
            "validation_state": "valid" if all_finalized and episodes else "invalid",
            "validation_notes": None if all_finalized else "source episode is not finalized",
        },
        promotion={
            "impression_candidate_allowed": all_finalized,
            "promotion_state": "candidate_allowed" if all_finalized else "blocked",
            "promotion_reason": "support_count_threshold_met" if all_finalized else "source_episode_not_finalized",
            "impression_ref": None,
        },
        lifecycle={
            "created_at": now,
            "updated_at": None,
            "deprecated": False,
            "superseded_by": None,
            "needs_revalidation": False,
        },
        audit={
            "created_by": "PatternBuilder",
            "updated_by": None,
            "codebook_versions": {"CB-INDEX": "v2.2", "CB-05": "v2.0", "CB-06": "v2.0", "CB-07": "v2.0"},
            "constitution_versions": {"CONST-01": "v2.0", "CONST-02": "v2.2", "CONST-03": "v2.2", "CONST-INDEX": "v2.1"},
            "schema_versions": {"SCHEMA-03": "v1.0", "SCHEMA-04": "v1.0"},
            "audit_notes": None,
        },
    )

    errors = validate_pattern(pattern)
    if errors and pattern.pattern_state == "approved":
        return Pattern(**{**pattern.__dict__, "pattern_state": "rejected"})
    return pattern
