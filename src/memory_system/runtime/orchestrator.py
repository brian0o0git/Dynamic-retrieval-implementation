from memory_system.codebooks.canonical import BAGUA_ORDER, get_position_internal_mode
from memory_system.episodes import build_episode_instance_from_logs
from memory_system.impressions import build_impression_from_patterns
from memory_system.learning import (
    apply_controlled_memory_update,
    create_audit_record,
    create_learning_candidate,
    create_mutation_record_from_candidate,
    review_learning_candidate,
)
from memory_system.logs import build_log_instance_from_observations
from memory_system.observations import create_manual_observation
from memory_system.patterns import build_pattern_from_episodes
from memory_system.patterns.models import Pattern
from memory_system.retrieval import create_retrieval_query, run_retrieval
from memory_system.runtime.store import InMemoryRuntimeStore
from memory_system.runtime.validators import validate_runtime_chain


def _canonical_bagua_sequence() -> tuple[str, str, str]:
    return BAGUA_ORDER[2], BAGUA_ORDER[4], BAGUA_ORDER[0]


def build_canonical_memory_chain(agent_id: str | None = None) -> dict[str, object]:
    first_bagua, second_bagua, third_bagua = _canonical_bagua_sequence()
    observations = [
        create_manual_observation(
            "RO-000001",
            first_bagua,
            get_position_internal_mode(first_bagua, "lower"),
            1,
            agent_id=agent_id,
            source_ref="manual-sprint5-001",
        ),
        create_manual_observation(
            "RO-000002",
            second_bagua,
            get_position_internal_mode(second_bagua, "lower"),
            2,
            agent_id=agent_id,
            source_ref="manual-sprint5-002",
        ),
        create_manual_observation(
            "RO-000003",
            third_bagua,
            get_position_internal_mode(third_bagua, "upper"),
            3,
            agent_id=agent_id,
            source_ref="manual-sprint5-003",
        ),
    ]

    logs = [
        build_log_instance_from_observations("LOGI-000001", observations[0], observations[1]),
        build_log_instance_from_observations("LOGI-000002", observations[1], observations[2]),
    ]
    episode = build_episode_instance_from_logs("EPI-000001", logs, agent_id=agent_id)
    pattern = build_pattern_from_episodes("PAT-000001", [episode], agent_id=agent_id)
    impression = build_impression_from_patterns("IMP-000001", [pattern], agent_id=agent_id)

    store = InMemoryRuntimeStore(
        observations=observations,
        logs=logs,
        episodes=[episode],
        patterns=[pattern],
        impressions=[impression],
    )
    return {
        "store": store,
        "observations": observations,
        "logs": logs,
        "episode": episode,
        "pattern": pattern,
        "impression": impression,
    }


def run_canonical_retrieval(memory_chain: dict[str, object]) -> dict[str, object]:
    store = memory_chain["store"]
    if not isinstance(store, InMemoryRuntimeStore):
        raise TypeError("memory_chain must include InMemoryRuntimeStore")

    query = create_retrieval_query(
        "RQ-000001",
        episode_code_refs=["EP-17"],
        log_code_refs=["LOG-21", "LOG-33"],
        context_tags=["adaptive_growth"],
    )
    result, trace = run_retrieval(
        query,
        impressions=store.impressions,
        patterns=store.patterns,
        episodes=store.episodes,
    )
    store.add_retrieval_bundle(result, trace)
    return {"query": query, "result": result, "trace": trace}


def run_canonical_learning_flow(
    memory_chain: dict[str, object],
    retrieval_bundle: dict[str, object],
    approver_id: str = "AUDITOR-001",
) -> dict[str, object]:
    store = memory_chain["store"]
    if not isinstance(store, InMemoryRuntimeStore):
        raise TypeError("memory_chain must include InMemoryRuntimeStore")

    pattern = store.patterns[0]
    before_summary = dict(pattern.support_metrics)
    after_summary = {
        **before_summary,
        "support_count": int(before_summary.get("support_count", 0)) + 1,
        "occurrence_count": int(before_summary.get("occurrence_count", 0)) + 1,
    }

    result = retrieval_bundle["result"]
    trace = retrieval_bundle["trace"]
    candidate = create_learning_candidate(
        "LC-000001",
        source_type="retrieval_result",
        source_ref=result.result_id,
        retrieval_trace_ref=trace.trace_id,
        mutation_action="increase approved support count",
        target_object_type="Pattern",
        target_ref=pattern.pattern_id,
        mutation_target_field="support_metrics",
        proposed_change=after_summary,
        reason="retrieval evidence suggests one reviewed support increment",
    )
    approved_candidate = review_learning_candidate(
        candidate,
        approve=True,
        approver_id=approver_id,
        approval_reason="canonical Sprint 5 controlled support update",
    )
    mutation_record = create_mutation_record_from_candidate(
        "MUT-000001",
        approved_candidate,
        before_summary=before_summary,
        after_summary=after_summary,
        actor_id=approver_id,
    )
    updated_pattern = apply_controlled_memory_update(pattern, mutation_record)
    if not isinstance(updated_pattern, Pattern):
        raise TypeError("canonical Pattern update failed")
    store.replace_pattern(updated_pattern)
    memory_chain["pattern"] = updated_pattern

    audit_record = create_audit_record(
        "AUD-000001",
        approved_candidate,
        mutation_record,
        approver_id=approver_id,
        approval_reason="canonical Sprint 5 controlled support update",
    )
    store.append_learning_candidate(approved_candidate)
    store.append_mutation_record(mutation_record)
    store.append_audit_record(audit_record)

    return {
        "candidate": approved_candidate,
        "mutation_record": mutation_record,
        "audit_record": audit_record,
        "updated_pattern": updated_pattern,
    }


def run_end_to_end_canonical_flow(agent_id: str | None = None) -> dict[str, object]:
    memory_chain = build_canonical_memory_chain(agent_id=agent_id)
    retrieval_bundle = run_canonical_retrieval(memory_chain)
    learning_bundle = run_canonical_learning_flow(memory_chain, retrieval_bundle)
    runtime_output = {
        "store": memory_chain["store"],
        "memory_chain": memory_chain,
        "retrieval_bundle": retrieval_bundle,
        "learning_bundle": learning_bundle,
        "validation_errors": [],
    }
    runtime_output["validation_errors"] = validate_runtime_chain(runtime_output)
    return runtime_output
