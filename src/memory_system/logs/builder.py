from memory_system.codebooks.canonical import (
    BAGUA_BITS,
    CANONICAL_BASIN_ROUTE_PATHS,
    get_bagua_external_state,
    get_changed_axes,
    get_position_internal_mode,
    resolve_pair_code,
)
from memory_system.logs.models import LogInstance
from memory_system.logs.validators import validate_log_instance
from memory_system.observations.models import RegimeObservation
from memory_system.observations.validators import validate_regime_observation


def derive_external_transition(lower_bagua: str, upper_bagua: str) -> dict[str, object]:
    if lower_bagua not in BAGUA_BITS or upper_bagua not in BAGUA_BITS:
        return {
            "from_bagua": lower_bagua,
            "to_bagua": upper_bagua,
            "from_external_state": [],
            "to_external_state": [],
            "changed_axes": [],
            "derived_from_CB01": False,
            "consistency_checked": False,
        }

    return {
        "from_bagua": lower_bagua,
        "to_bagua": upper_bagua,
        "from_external_state": get_bagua_external_state(lower_bagua),
        "to_external_state": get_bagua_external_state(upper_bagua),
        "changed_axes": get_changed_axes(lower_bagua, upper_bagua),
        "derived_from_CB01": True,
        "consistency_checked": True,
    }


def _basin_entry(bagua: str, position: str, internal_mode: str) -> dict[str, object]:
    return {
        "bagua": bagua,
        "position": position,
        "internal_mode": internal_mode,
        "route_source": "CB-04",
        "route_path": CANONICAL_BASIN_ROUTE_PATHS.get((bagua, internal_mode)),
        "usage": "auxiliary_evidence",
    }


def attach_basin_route_evidence(
    lower_bagua: str,
    upper_bagua: str,
    lower_internal_mode: str | None = None,
    upper_internal_mode: str | None = None,
) -> dict[str, object]:
    lower_mode = lower_internal_mode or get_position_internal_mode(lower_bagua, "lower")
    upper_mode = upper_internal_mode or get_position_internal_mode(upper_bagua, "upper")
    return {
        "lower_basin": _basin_entry(lower_bagua, "lower", lower_mode),
        "upper_basin": _basin_entry(upper_bagua, "upper", upper_mode),
    }


def build_log_instance_from_observations(
    log_instance_id: str,
    lower_observation: RegimeObservation,
    upper_observation: RegimeObservation,
    log_state: str = "finalized",
) -> LogInstance:
    lower_errors = validate_regime_observation(lower_observation)
    upper_errors = validate_regime_observation(upper_observation)
    lower_bagua = str(lower_observation.encoded_regime.get("external_bagua"))
    upper_bagua = str(upper_observation.encoded_regime.get("external_bagua"))
    lower_internal_mode = str(lower_observation.encoded_regime.get("internal_sixiang"))
    upper_internal_mode = str(upper_observation.encoded_regime.get("internal_sixiang"))

    log = build_log_instance_from_bagua_pair(
        log_instance_id=log_instance_id,
        lower_bagua=lower_bagua,
        upper_bagua=upper_bagua,
        lower_observation_ref=lower_observation.observation_id,
        upper_observation_ref=upper_observation.observation_id,
        log_state=log_state,
        lower_internal_mode=lower_internal_mode,
        upper_internal_mode=upper_internal_mode,
    )
    endpoint_evidence = {
        **log.endpoint_evidence,
        "lower_endpoint_confirmed": not lower_errors,
        "upper_endpoint_confirmed": not upper_errors,
    }
    return LogInstance(**{**log.__dict__, "endpoint_evidence": endpoint_evidence})


def build_log_instance_from_bagua_pair(
    log_instance_id: str,
    lower_bagua: str,
    upper_bagua: str,
    lower_observation_ref: str | None = None,
    upper_observation_ref: str | None = None,
    log_state: str = "finalized",
    lower_internal_mode: str | None = None,
    upper_internal_mode: str | None = None,
) -> LogInstance:
    valid_pair = lower_bagua in BAGUA_BITS and upper_bagua in BAGUA_BITS
    log_code_ref = resolve_pair_code(lower_bagua, upper_bagua, "LOG") if valid_pair else "LOG-INVALID"
    semantic_hexagram_ref = log_code_ref.replace("LOG", "SEMHEX") if valid_pair else "SEMHEX-INVALID"
    external_transition = derive_external_transition(lower_bagua, upper_bagua)
    basin_route_evidence = (
        attach_basin_route_evidence(lower_bagua, upper_bagua, lower_internal_mode, upper_internal_mode)
        if valid_pair
        else {"lower_basin": None, "upper_basin": None}
    )

    log = LogInstance(
        schema_id="SCHEMA-02",
        schema_version="v1.0",
        log_instance_id=log_instance_id,
        log_state=log_state,
        lower_bagua=lower_bagua,
        upper_bagua=upper_bagua,
        log_code_ref=log_code_ref,
        semantic_hexagram_ref=semantic_hexagram_ref,
        endpoint_evidence={
            "lower_observation_ref": lower_observation_ref,
            "upper_observation_ref": upper_observation_ref,
            "lower_endpoint_confirmed": lower_observation_ref is not None,
            "upper_endpoint_confirmed": upper_observation_ref is not None,
        },
        external_transition=external_transition,
        basin_route_evidence=basin_route_evidence,
        observed_atomic_route={
            "route_states": [],
            "edge_check_source": "CB-04",
            "all_edges_legal": None,
            "anomalous_edges": [],
        },
        transition_validation={
            "log_code_resolved": valid_pair,
            "endpoint_evidence_confirmed": lower_observation_ref is not None and upper_observation_ref is not None,
            "external_transition_consistent": valid_pair,
            "basin_route_evidence_checked_by_CB04": valid_pair,
            "observed_atomic_route_checked_by_CB04": False,
            "route_evidence_is_boundary_decider": False,
            "semantic_hexagram_is_boundary_decider": False,
            "micro_cycle_is_boundary_decider": False,
        },
        audit={
            "created_by": "LogInstanceBuilder",
            "codebook_versions": {"CB-01": "v2.0", "CB-04": "v2.2", "CB-05": "v2.0"},
            "schema_versions": {"SCHEMA-02": "v1.0"},
        },
    )

    errors = validate_log_instance(log)
    if errors and log_state == "finalized":
        return LogInstance(**{**log.__dict__, "log_state": "invalid"})
    return log
