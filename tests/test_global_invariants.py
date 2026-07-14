from memory_system.validation.invariants import (
    AUDIT_RECORD_MODE,
    BASIN_ROUTE_EVIDENCE_KIND,
    CB04_ROUTE_KIND,
    EPISODE_CODE_KIND,
    EXTERNAL_TRANSITION_KIND,
    LOG_PAIR_ROUTE_KIND,
    LOG_SEQUENCE_KIND,
    SEMANTIC_HEXAGRAM_ROLE,
    is_audit_record_append_only,
    is_mutation_requires_learning_gate,
    is_prediction_simulation_deferred,
    is_retrieval_read_only,
)


def test_external_transition_is_not_basin_route_evidence():
    assert EXTERNAL_TRANSITION_KIND != BASIN_ROUTE_EVIDENCE_KIND


def test_cb04_route_path_is_not_log_pair_external_transition():
    assert CB04_ROUTE_KIND != LOG_PAIR_ROUTE_KIND


def test_episode_code_is_not_log_sequence():
    assert EPISODE_CODE_KIND != LOG_SEQUENCE_KIND


def test_semantic_hexagram_is_meaning_reference_only():
    assert SEMANTIC_HEXAGRAM_ROLE == "meaning_reference_only"


def test_retrieval_is_read_only():
    assert is_retrieval_read_only()


def test_prediction_simulation_is_deferred_or_hypothetical():
    assert is_prediction_simulation_deferred()


def test_mutation_record_requires_approved_learning_candidate():
    assert is_mutation_requires_learning_gate()


def test_audit_record_is_append_only():
    assert is_audit_record_append_only()
    assert AUDIT_RECORD_MODE == "append_only"
