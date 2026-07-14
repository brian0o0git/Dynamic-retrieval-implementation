from memory_system.codebooks.canonical import BAGUA_BITS, resolve_pair_code


PREDICTION_SIMULATION_STATUS = "deferred"
SEMANTIC_HEXAGRAM_ROLE = "meaning_reference_only"
RETRIEVAL_MODE = "read_only"
MUTATION_GATE = "approved_learning_candidate_required"
AUDIT_RECORD_MODE = "append_only"

EXTERNAL_TRANSITION_KIND = "log_pair_external_state_change"
BASIN_ROUTE_EVIDENCE_KIND = "auxiliary_basin_route_reference"
CB04_ROUTE_KIND = "basin_route_evidence"
LOG_PAIR_ROUTE_KIND = "external_transition"
EPISODE_CODE_KIND = "lossy_summary"
LOG_SEQUENCE_KIND = "ordered_log_sequence"

ALLOWED_RUNTIME_FIELD_NAMES = (
    "external_transition",
    "basin_route_evidence",
    "observed_atomic_route",
    "transition_validation",
)


def get_allowed_runtime_field_names() -> tuple[str, ...]:
    return ALLOWED_RUNTIME_FIELD_NAMES


def is_retrieval_read_only() -> bool:
    return RETRIEVAL_MODE == "read_only"


def is_prediction_simulation_deferred() -> bool:
    return PREDICTION_SIMULATION_STATUS in {"deferred", "reserved", "hypothetical"}


def is_mutation_requires_learning_gate() -> bool:
    return MUTATION_GATE == "approved_learning_candidate_required"


def is_audit_record_append_only() -> bool:
    return AUDIT_RECORD_MODE == "append_only"


def validate_global_invariants() -> list[str]:
    errors: list[str] = []

    if EXTERNAL_TRANSITION_KIND == BASIN_ROUTE_EVIDENCE_KIND:
        errors.append("external_transition must not equal basin_route_evidence")
    if CB04_ROUTE_KIND == LOG_PAIR_ROUTE_KIND:
        errors.append("CB-04 route_path must not equal Log pair external_transition")
    if EPISODE_CODE_KIND == LOG_SEQUENCE_KIND:
        errors.append("EpisodeCode64 must not replace LogSequence")
    if SEMANTIC_HEXAGRAM_ROLE != "meaning_reference_only":
        errors.append("SemanticHexagram64 must be a meaning reference only")
    if not is_retrieval_read_only():
        errors.append("Retrieval must be read-only")
    if not is_prediction_simulation_deferred():
        errors.append("Prediction / Simulation must be deferred or hypothetical")
    if not is_mutation_requires_learning_gate():
        errors.append("MutationRecord must require approved LearningCandidate")
    if not is_audit_record_append_only():
        errors.append("AuditRecord must be append-only")
    if BAGUA_BITS.get("坎") != "010" or BAGUA_BITS.get("巽") != "110":
        errors.append("canonical Bagua bits are inconsistent")
    if resolve_pair_code("巽", "乾", "LOG") == "LOG-37":
        errors.append("巽乾 must not resolve to LOG-37")

    return errors
