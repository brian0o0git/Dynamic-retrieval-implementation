from memory_system.learning.validators import (
    validate_audit_record,
    validate_learning_candidate,
    validate_mutation_record,
)
from memory_system.reserved import is_prediction_simulation_deferred
from memory_system.runtime.store import InMemoryRuntimeStore


def _ids(items: list[object], attr: str) -> list[str]:
    return [str(getattr(item, attr)) for item in items]


def validate_runtime_chain(runtime_output: dict[str, object]) -> list[str]:
    errors: list[str] = []
    store = runtime_output.get("store")
    if not isinstance(store, InMemoryRuntimeStore):
        return ["runtime_output must include InMemoryRuntimeStore"]

    if _ids(store.observations, "observation_id") != ["RO-000001", "RO-000002", "RO-000003"]:
        errors.append("canonical observations must be RO-000001..RO-000003")
    if _ids(store.logs, "log_instance_id") != ["LOGI-000001", "LOGI-000002"]:
        errors.append("canonical logs must be LOGI-000001 and LOGI-000002")
    if [log.log_code_ref for log in store.logs] != ["LOG-21", "LOG-33"]:
        errors.append("canonical logs must resolve to LOG-21 and LOG-33")
    if _ids(store.episodes, "episode_instance_id") != ["EPI-000001"]:
        errors.append("canonical episode must be EPI-000001")
    if store.episodes and store.episodes[0].episode_code.get("episode_code_ref") != "EP-17":
        errors.append("canonical episode must resolve to EP-17")
    if _ids(store.patterns, "pattern_id") != ["PAT-000001"]:
        errors.append("canonical pattern must be PAT-000001")
    if _ids(store.impressions, "impression_id") != ["IMP-000001"]:
        errors.append("canonical impression must be IMP-000001")
    if _ids(store.retrieval_results, "result_id") != ["RR-000001"]:
        errors.append("canonical retrieval result must be RR-000001")
    if _ids(store.retrieval_traces, "trace_id") != ["RT-000001"]:
        errors.append("canonical retrieval trace must be RT-000001")
    if _ids(store.learning_candidates, "learning_candidate_id") != ["LC-000001"]:
        errors.append("canonical learning candidate must be LC-000001")
    if _ids(store.mutation_records, "mutation_record_id") != ["MUT-000001"]:
        errors.append("canonical mutation record must be MUT-000001")
    if _ids(store.audit_records, "audit_record_id") != ["AUD-000001"]:
        errors.append("canonical audit record must be AUD-000001")

    if store.retrieval_results:
        read_only = store.retrieval_results[0].read_only_validation
        if read_only != {
            "memory_modified": False,
            "support_count_modified": False,
            "occurrence_count_modified": False,
            "mutation_record_created": False,
        }:
            errors.append("retrieval result must remain read-only")
        if store.retrieval_results[0].result_summary.get("top_match_ref") != "IMP-000001":
            errors.append("retrieval top match must be IMP-000001")

    for candidate in store.learning_candidates:
        errors.extend(validate_learning_candidate(candidate))
        if candidate.candidate_state != "approved":
            errors.append("runtime learning candidate must be approved before mutation")

    for mutation_record in store.mutation_records:
        errors.extend(validate_mutation_record(mutation_record))
        if store.learning_candidates and mutation_record.approved_candidate_ref != store.learning_candidates[0].learning_candidate_id:
            errors.append("mutation record must reference approved LearningCandidate")

    for audit_record in store.audit_records:
        errors.extend(validate_audit_record(audit_record))
        if store.mutation_records and audit_record.references.get("mutation_record_ref") != store.mutation_records[0].mutation_record_id:
            errors.append("audit record must reference MutationRecord")

    if not is_prediction_simulation_deferred():
        errors.append("Prediction/Simulation must remain deferred in Sprint 5")

    return errors
