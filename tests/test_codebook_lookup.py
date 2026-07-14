from memory_system.codebooks import (
    BAGUA_BITS,
    CANONICAL_EPISODE_CODES,
    CANONICAL_LOG_CODES,
    resolve_pair_code,
)


def test_canonical_bagua_bits():
    assert BAGUA_BITS["坎"] == "010"
    assert BAGUA_BITS["巽"] == "110"
    assert BAGUA_BITS["乾"] == "111"


def test_canonical_log_code_examples():
    assert CANONICAL_LOG_CODES[("坎", "巽")] == "LOG-21"
    assert CANONICAL_LOG_CODES[("巽", "乾")] == "LOG-33"
    assert resolve_pair_code("坎", "巽", "LOG") == "LOG-21"
    assert resolve_pair_code("巽", "乾", "LOG") == "LOG-33"


def test_canonical_episode_code_example():
    assert CANONICAL_EPISODE_CODES[("坎", "乾")] == "EP-17"
    assert resolve_pair_code("坎", "乾", "EP") == "EP-17"


def test_xun_qian_does_not_resolve_to_log_37():
    assert resolve_pair_code("巽", "乾", "LOG") != "LOG-37"
