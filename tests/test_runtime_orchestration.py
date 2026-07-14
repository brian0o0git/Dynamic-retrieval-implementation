from memory_system.runtime import (
    build_canonical_memory_chain,
    run_canonical_learning_flow,
    run_canonical_retrieval,
    run_end_to_end_canonical_flow,
    validate_runtime_chain,
)


def test_build_canonical_memory_chain_creates_expected_memory_objects():
    chain = build_canonical_memory_chain()
    store = chain["store"]
    assert [item.observation_id for item in store.observations] == ["RO-000001", "RO-000002", "RO-000003"]
    assert [item.log_instance_id for item in store.logs] == ["LOGI-000001", "LOGI-000002"]
    assert [item.log_code_ref for item in store.logs] == ["LOG-21", "LOG-33"]
    assert store.episodes[0].episode_instance_id == "EPI-000001"
    assert store.episodes[0].episode_code["episode_code_ref"] == "EP-17"


def test_canonical_episode_preserves_logsequence_and_pattern_impression_sources():
    chain = build_canonical_memory_chain()
    store = chain["store"]
    episode = store.episodes[0]
    pattern = store.patterns[0]
    impression = store.impressions[0]

    assert len(episode.log_sequence["logs"]) == 2
    assert episode.log_sequence["logs"][0]["log_code_ref"] == "LOG-21"
    assert pattern.source_episodes["source_episode_refs"][0]["episode_instance_ref"] == "EPI-000001"
    assert pattern.source_trace["source_logsequence_trace"][0]["episode_instance_ref"] == "EPI-000001"
    assert impression.source_patterns["source_pattern_refs"][0]["pattern_ref"] == "PAT-000001"
    assert impression.source_trace["source_episode_trace_reachable"] is True


def test_canonical_retrieval_returns_imp_000001_and_stays_read_only():
    chain = build_canonical_memory_chain()
    retrieval = run_canonical_retrieval(chain)
    result = retrieval["result"]
    assert retrieval["query"].query_id == "RQ-000001"
    assert result.result_id == "RR-000001"
    assert retrieval["trace"].trace_id == "RT-000001"
    assert result.result_summary["top_match_ref"] == "IMP-000001"
    assert result.read_only_validation == {
        "memory_modified": False,
        "support_count_modified": False,
        "occurrence_count_modified": False,
        "mutation_record_created": False,
    }


def test_canonical_learning_flow_orders_candidate_before_mutation_and_audit():
    chain = build_canonical_memory_chain()
    retrieval = run_canonical_retrieval(chain)
    learning = run_canonical_learning_flow(chain, retrieval)
    store = chain["store"]

    assert learning["candidate"].learning_candidate_id == "LC-000001"
    assert learning["candidate"].candidate_state == "approved"
    assert learning["mutation_record"].mutation_record_id == "MUT-000001"
    assert learning["mutation_record"].approved_candidate_ref == "LC-000001"
    assert learning["audit_record"].audit_record_id == "AUD-000001"
    assert learning["audit_record"].references["mutation_record_ref"] == "MUT-000001"
    assert learning["audit_record"].immutability["append_only"] is True
    assert [candidate.learning_candidate_id for candidate in store.learning_candidates] == ["LC-000001"]
    assert [mutation.mutation_record_id for mutation in store.mutation_records] == ["MUT-000001"]
    assert [audit.audit_record_id for audit in store.audit_records] == ["AUD-000001"]


def test_end_to_end_canonical_flow_has_no_prediction_or_simulation_outputs():
    output = run_end_to_end_canonical_flow()
    assert "prediction" not in output
    assert "simulation" not in output
    assert output["validation_errors"] == []
    assert validate_runtime_chain(output) == []


def test_end_to_end_canonical_flow_contains_all_expected_ids():
    output = run_end_to_end_canonical_flow()
    store = output["store"]
    assert [item.observation_id for item in store.observations] == ["RO-000001", "RO-000002", "RO-000003"]
    assert [item.log_code_ref for item in store.logs] == ["LOG-21", "LOG-33"]
    assert store.episodes[0].episode_code["episode_code_ref"] == "EP-17"
    assert store.patterns[0].pattern_id == "PAT-000001"
    assert store.impressions[0].impression_id == "IMP-000001"
    assert store.retrieval_results[0].result_id == "RR-000001"
    assert store.retrieval_traces[0].trace_id == "RT-000001"
    assert store.learning_candidates[0].learning_candidate_id == "LC-000001"
    assert store.mutation_records[0].mutation_record_id == "MUT-000001"
    assert store.audit_records[0].audit_record_id == "AUD-000001"
