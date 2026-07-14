from memory_system.codebooks import BAGUA_BITS, SIXIANG_BITS
from memory_system.observations import (
    create_manual_observation,
    create_observation_from_delta,
    validate_regime_observation,
)


def test_manual_kan_fangshou_creates_validated_regime_observation():
    observation = create_manual_observation("RO-000001", "坎", "防守", 1)
    assert observation.observation_state == "validated"
    assert validate_regime_observation(observation) == []


def test_manual_xun_zhuanjia_creates_validated_regime_observation():
    observation = create_manual_observation("RO-000002", "巽", "專家", 2)
    assert observation.observation_state == "validated"
    assert validate_regime_observation(observation) == []


def test_manual_qian_zhuanjia_creates_validated_regime_observation():
    observation = create_manual_observation("RO-000003", "乾", "專家", 3)
    assert observation.observation_state == "validated"
    assert validate_regime_observation(observation) == []


def test_canonical_external_bagua_bits():
    assert BAGUA_BITS["坎"] == "010"
    assert BAGUA_BITS["巽"] == "110"
    assert BAGUA_BITS["乾"] == "111"


def test_canonical_internal_sixiang_bits():
    assert SIXIANG_BITS["防守"] == "10"
    assert SIXIANG_BITS["專家"] == "11"


def test_invalid_external_bagua_fails_validation():
    observation = create_manual_observation("RO-INVALID", "不存在", "防守", 1)
    assert observation.observation_state == "invalid"
    assert validate_regime_observation(observation)


def test_invalid_internal_sixiang_fails_validation():
    observation = create_manual_observation("RO-INVALID", "坎", "不存在", 1)
    assert observation.observation_state == "invalid"
    assert validate_regime_observation(observation)


def test_zero_delta_reject_policy_reports_validation_error():
    observation = create_observation_from_delta(
        "RO-ZERO",
        {
            "water_delta": 0.0,
            "fire_delta": "positive",
            "wood_delta": "negative",
            "earth_delta": "positive",
            "metal_delta": "negative",
        },
        1,
        zero_delta_policy="reject",
    )
    assert observation.observation_state == "invalid"
    assert "zero delta rejected by policy" in validate_regime_observation(observation)
