from datetime import datetime, timezone

from memory_system.codebooks.canonical import BAGUA_BITS, SIXIANG_BITS
from memory_system.observations.models import RegimeObservation
from memory_system.observations.validators import validate_regime_observation


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _bits_to_bagua(bits: str) -> str | None:
    for bagua, bagua_bits in BAGUA_BITS.items():
        if bagua_bits == bits:
            return bagua
    return None


def _bits_to_sixiang(bits: str) -> str | None:
    for sixiang, sixiang_bits in SIXIANG_BITS.items():
        if sixiang_bits == bits:
            return sixiang
    return None


def _delta_to_bit(value: float | str, zero_delta_policy: str) -> tuple[str | None, bool]:
    if isinstance(value, str):
        normalized = value.lower()
        if normalized == "positive":
            return "1", False
        if normalized == "negative":
            return "0", False
        if normalized == "zero":
            return (None, True) if zero_delta_policy == "reject" else ("0", False)
        raise ValueError(f"unsupported delta value: {value}")

    if value > 0:
        return "1", False
    if value < 0:
        return "0", False
    return (None, True) if zero_delta_policy == "reject" else ("0", False)


def _build_observation(
    observation_id: str,
    external_bagua: str | None,
    internal_sixiang: str | None,
    sequence_index: int,
    agent_id: str | None,
    source_ref: str | None,
    regime_input: dict[str, object | None],
    confidence: float = 1.0,
) -> RegimeObservation:
    encoded_regime = {
        "external_bits": BAGUA_BITS.get(external_bagua, ""),
        "internal_bits": SIXIANG_BITS.get(internal_sixiang, ""),
        "external_bagua": external_bagua,
        "internal_sixiang": internal_sixiang,
    }
    validation = {
        "cb01_lookup_valid": external_bagua in BAGUA_BITS,
        "cb02_lookup_valid": internal_sixiang in SIXIANG_BITS,
        "schema_required_fields_present": True,
        "validation_state": "pending",
        "zero_delta_rejected": regime_input.get("zero_delta_rejected", False),
    }
    observation = RegimeObservation(
        schema_id="SCHEMA-01",
        schema_version="v1.0",
        observation_id=observation_id,
        observation_state="pending",
        timestamp=_now_iso(),
        sequence_index=sequence_index,
        agent_id=agent_id or "AGENT-001",
        source_port="manual",
        source_ref=source_ref,
        regime_input=regime_input,
        encoded_regime=encoded_regime,
        confidence=confidence,
        validation=validation,
        audit={
            "created_by": "ManualObservationBuilder",
            "codebook_versions": {"CB-01": "v2.0", "CB-02": "v2.0"},
            "schema_versions": {"SCHEMA-01": "v1.0"},
        },
    )

    errors = validate_regime_observation(observation)
    validation["validation_state"] = "valid" if not errors else "invalid"
    return RegimeObservation(
        **{
            **observation.__dict__,
            "observation_state": "validated" if not errors else "invalid",
            "validation": validation,
        }
    )


def create_manual_observation(
    observation_id: str,
    external_bagua: str,
    internal_sixiang: str,
    sequence_index: int,
    agent_id: str | None = None,
    source_ref: str | None = None,
) -> RegimeObservation:
    return _build_observation(
        observation_id=observation_id,
        external_bagua=external_bagua,
        internal_sixiang=internal_sixiang,
        sequence_index=sequence_index,
        agent_id=agent_id,
        source_ref=source_ref,
        regime_input={
            "input_kind": "manual_bagua_sixiang",
            "previous_values": None,
            "current_values": None,
            "regime_delta": None,
            "zero_delta_policy": "reject",
        },
    )


def create_observation_from_delta(
    observation_id: str,
    deltas: dict[str, float | str],
    sequence_index: int,
    zero_delta_policy: str = "reject",
    agent_id: str | None = None,
    source_ref: str | None = None,
) -> RegimeObservation:
    if zero_delta_policy not in {"hold_previous", "treat_as_missing", "reject"}:
        raise ValueError(f"unsupported zero_delta_policy: {zero_delta_policy}")

    zero_rejected = False
    bits: list[str] = []
    for key in ("water_delta", "fire_delta", "wood_delta", "earth_delta", "metal_delta"):
        bit, rejected = _delta_to_bit(deltas[key], zero_delta_policy)
        if rejected or bit is None:
            zero_rejected = True
            bit = "0"
        bits.append(bit)

    external_bits = "".join(bits[:3])
    internal_bits = "".join(bits[3:])
    return _build_observation(
        observation_id=observation_id,
        external_bagua=_bits_to_bagua(external_bits),
        internal_sixiang=_bits_to_sixiang(internal_bits),
        sequence_index=sequence_index,
        agent_id=agent_id,
        source_ref=source_ref,
        regime_input={
            "input_kind": "manual_delta",
            "previous_values": None,
            "current_values": None,
            "regime_delta": dict(deltas),
            "zero_delta_policy": zero_delta_policy,
            "zero_delta_rejected": zero_rejected,
        },
    )
