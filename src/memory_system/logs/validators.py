from memory_system.codebooks.canonical import BAGUA_BITS, resolve_pair_code
from memory_system.logs.models import LogInstance


def validate_log_instance(log_instance: LogInstance) -> list[str]:
    errors: list[str] = []

    if log_instance.lower_bagua not in BAGUA_BITS:
        errors.append("lower_bagua must exist in CB-01")
    if log_instance.upper_bagua not in BAGUA_BITS:
        errors.append("upper_bagua must exist in CB-01")

    if not errors:
        expected_code = resolve_pair_code(log_instance.lower_bagua, log_instance.upper_bagua, "LOG")
        if log_instance.log_code_ref != expected_code:
            errors.append("log_code_ref must match CB-05 row-major code")

    if log_instance.external_transition == log_instance.basin_route_evidence:
        errors.append("external_transition must be separated from basin_route_evidence")

    flags = log_instance.transition_validation
    for flag in (
        "route_evidence_is_boundary_decider",
        "semantic_hexagram_is_boundary_decider",
        "micro_cycle_is_boundary_decider",
    ):
        if flags.get(flag) is not False:
            errors.append(f"{flag} must be false")

    if "observed_atomic_route" not in log_instance.__dataclass_fields__:
        errors.append("observed_atomic_route field must exist")

    return errors
