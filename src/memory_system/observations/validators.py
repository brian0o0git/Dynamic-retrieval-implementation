from memory_system.codebooks.canonical import BAGUA_BITS, SIXIANG_BITS
from memory_system.observations.models import RegimeObservation


FORBIDDEN_OBSERVATION_FIELDS = (
    "lower_bagua",
    "upper_bagua",
    "log_code_ref",
    "episode_code_ref",
    "external_transition",
    "basin_route_evidence",
    "observed_atomic_route",
    "transition_validation",
    "log_sequence",
)


def validate_regime_observation(observation: RegimeObservation) -> list[str]:
    errors: list[str] = []
    encoded = observation.encoded_regime

    external_bagua = encoded.get("external_bagua")
    internal_sixiang = encoded.get("internal_sixiang")

    if external_bagua not in BAGUA_BITS:
        errors.append("external_bagua must exist in CB-01")
    elif encoded.get("external_bits") != BAGUA_BITS[external_bagua]:
        errors.append("external_bits must match CB-01")

    if internal_sixiang not in SIXIANG_BITS:
        errors.append("internal_sixiang must exist in CB-02")
    elif encoded.get("internal_bits") != SIXIANG_BITS[internal_sixiang]:
        errors.append("internal_bits must match CB-02")

    required_fields = (
        "schema_id",
        "schema_version",
        "observation_id",
        "observation_state",
        "sequence_index",
        "encoded_regime",
        "validation",
    )
    for field_name in required_fields:
        if not hasattr(observation, field_name):
            errors.append(f"missing required field: {field_name}")

    for field_name in FORBIDDEN_OBSERVATION_FIELDS:
        if hasattr(observation, field_name):
            errors.append(f"RegimeObservation must not include {field_name}")

    if observation.regime_input.get("zero_delta_policy") == "reject" and observation.validation.get("zero_delta_rejected"):
        errors.append("zero delta rejected by policy")

    return errors
