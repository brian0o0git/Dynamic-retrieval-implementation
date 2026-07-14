from dataclasses import replace

import pytest

from memory_system.learning import (
    apply_controlled_memory_update,
    create_audit_record,
    create_learning_candidate,
    create_mutation_record_from_candidate,
    review_learning_candidate,
    validate_audit_record,
    validate_learning_candidate,
    validate_mutation_record,
)
from memory_system.reserved import is_prediction_simulation_deferred
from memory_system.runtime import build_canonical_memory_chain, run_canonical_retrieval
from memory_system.runtime.store import InMemoryRuntimeStore


def _approved_candidate_and_retrieval():
    chain = build_canonical_memory_chain()
    retrieval = run_canonical_retrieval(chain)
    pattern = chain["store"].patterns[0]
    after_summary = {
        **pattern.support_metrics,
        "support_count": int(pattern.support_metrics["support_count"]) + 1,
    }
    candidate = create_learning_candidate(
        "LC-000001",
        source_type="retrieval_result",
        source_ref=retrieval["result"].result_id,
        retrieval_trace_ref=retrieval["trace"].trace_id,
        mutation_action="increase approved support count",
        target_object_type="Pattern",
        target_ref=pattern.pattern_id,
        mutation_target_field="support_metrics",
        proposed_change=after_summary,
    )
    approved = review_learning_candidate(candidate, True, "AUDITOR-001", "reviewed evidence")
    return chain, retrieval, approved, pattern, after_summary


def test_retrieval_result_can_create_learning_candidate_not_mutation_record():
    chain, retrieval, candidate, _pattern, _after_summary = _approved_candidate_and_retrieval()
    assert candidate.source["source_ref"] == retrieval["result"].result_id
    assert candidate.learning_candidate_id == "LC-000001"
    assert candidate.candidate_state == "approved"
    assert validate_learning_candidate(candidate) == []
    assert chain["store"].retrieval_results[0].read_only_validation["mutation_record_created"] is False


def test_learning_candidate_can_be_approved_or_rejected():
    _chain, retrieval, _approved, pattern, after_summary = _approved_candidate_and_retrieval()
    candidate = create_learning_candidate(
        "LC-REJECT",
        source_type="retrieval_result",
        source_ref=retrieval["result"].result_id,
        mutation_action="increase approved support count",
        target_object_type="Pattern",
        target_ref=pattern.pattern_id,
        mutation_target_field="support_metrics",
        proposed_change=after_summary,
    )
    rejected = review_learning_candidate(candidate, False, "AUDITOR-001", "not enough evidence")
    assert rejected.candidate_state == "rejected"
    assert rejected.learning_gate["decision"] == "rejected"


def test_mutation_record_requires_approved_learning_candidate():
    _chain, _retrieval, candidate, pattern, after_summary = _approved_candidate_and_retrieval()
    mutation_record = create_mutation_record_from_candidate(
        "MUT-000001",
        candidate,
        before_summary=pattern.support_metrics,
        after_summary=after_summary,
    )
    assert mutation_record.approved_candidate_ref == candidate.learning_candidate_id
    assert validate_mutation_record(mutation_record) == []


def test_rejected_learning_candidate_cannot_create_mutation_record():
    _chain, retrieval, _approved, pattern, after_summary = _approved_candidate_and_retrieval()
    candidate = create_learning_candidate(
        "LC-REJECT",
        source_type="retrieval_result",
        source_ref=retrieval["result"].result_id,
        mutation_action="increase approved support count",
        target_object_type="Pattern",
        target_ref=pattern.pattern_id,
        mutation_target_field="support_metrics",
        proposed_change=after_summary,
    )
    rejected = review_learning_candidate(candidate, False, "AUDITOR-001", "not enough evidence")
    with pytest.raises(ValueError):
        create_mutation_record_from_candidate("MUT-BLOCKED", rejected)


def test_retrieval_result_cannot_directly_create_mutation_record():
    _chain, retrieval, _approved, _pattern, _after_summary = _approved_candidate_and_retrieval()
    with pytest.raises(TypeError):
        create_mutation_record_from_candidate("MUT-BLOCKED", retrieval["result"])


def test_audit_record_is_append_only_and_references_mutation():
    _chain, _retrieval, candidate, pattern, after_summary = _approved_candidate_and_retrieval()
    mutation_record = create_mutation_record_from_candidate(
        "MUT-000001",
        candidate,
        before_summary=pattern.support_metrics,
        after_summary=after_summary,
    )
    audit_record = create_audit_record(
        "AUD-000001",
        candidate,
        mutation_record,
        approver_id="AUDITOR-001",
        approval_reason="reviewed evidence",
    )
    assert audit_record.immutability["append_only"] is True
    assert audit_record.references["mutation_record_ref"] == "MUT-000001"
    assert validate_audit_record(audit_record) == []


def test_store_rejects_non_append_only_audit_record():
    _chain, _retrieval, candidate, pattern, after_summary = _approved_candidate_and_retrieval()
    mutation_record = create_mutation_record_from_candidate(
        "MUT-000001",
        candidate,
        before_summary=pattern.support_metrics,
        after_summary=after_summary,
    )
    audit_record = create_audit_record("AUD-000001", candidate, mutation_record, "AUDITOR-001", "reviewed evidence")
    tampered = replace(audit_record, immutability={**audit_record.immutability, "append_only": False})
    with pytest.raises(ValueError):
        InMemoryRuntimeStore().append_audit_record(tampered)


def test_forbidden_target_field_blocks_learning_candidate_approval():
    _chain, retrieval, _approved, pattern, _after_summary = _approved_candidate_and_retrieval()
    candidate = create_learning_candidate(
        "LC-FORBIDDEN",
        source_type="retrieval_result",
        source_ref=retrieval["result"].result_id,
        mutation_action="update",
        target_object_type="Pattern",
        target_ref=pattern.pattern_id,
        mutation_target_field="transition" + "_path",
        proposed_change={},
    )
    assert validate_learning_candidate(candidate)
    with pytest.raises(ValueError):
        review_learning_candidate(candidate, True, "AUDITOR-001", "blocked field")


def test_log_evidence_mutation_requires_explicit_allowed_target_field():
    candidate = create_learning_candidate(
        "LC-LOG",
        source_type="human_audit",
        source_ref="AUDIT-SOURCE-001",
        mutation_action="update",
        target_object_type="LogInstance",
        target_ref="LOGI-000001",
        proposed_change={},
    )
    assert "Log evidence mutation requires explicit mutation_target_field" in validate_learning_candidate(candidate)

    allowed = create_learning_candidate(
        "LC-LOG-OK",
        source_type="human_audit",
        source_ref="AUDIT-SOURCE-001",
        mutation_action="update",
        target_object_type="LogInstance",
        target_ref="LOGI-000001",
        mutation_target_field="external_transition",
        proposed_change={"review_note": "explicit field"},
    )
    assert validate_learning_candidate(allowed) == []


def test_controlled_pattern_update_requires_valid_mutation_record():
    _chain, _retrieval, candidate, pattern, after_summary = _approved_candidate_and_retrieval()
    with pytest.raises(ValueError):
        apply_controlled_memory_update(pattern, None)

    mutation_record = create_mutation_record_from_candidate(
        "MUT-000001",
        candidate,
        before_summary=pattern.support_metrics,
        after_summary=after_summary,
    )
    updated = apply_controlled_memory_update(pattern, mutation_record)
    assert updated.support_metrics["support_count"] == after_summary["support_count"]
    assert updated.audit["last_mutation_record_ref"] == "MUT-000001"


def test_retrieval_read_only_validation_remains_false_before_learning_gate():
    chain = build_canonical_memory_chain()
    retrieval = run_canonical_retrieval(chain)
    assert retrieval["result"].read_only_validation == {
        "memory_modified": False,
        "support_count_modified": False,
        "occurrence_count_modified": False,
        "mutation_record_created": False,
    }


def test_prediction_and_simulation_remain_deferred():
    assert is_prediction_simulation_deferred() is True
