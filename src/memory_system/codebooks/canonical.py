from typing import Literal


AXIS_NAMES = ("水", "火", "木")
INTERNAL_AXIS_NAMES = ("土", "金")

BAGUA_BITS = {
    "乾": "111",
    "離": "101",
    "坎": "010",
    "坤": "000",
    "巽": "110",
    "艮": "100",
    "震": "001",
    "兌": "011",
}

BAGUA_ORDER = ["乾", "離", "坎", "坤", "巽", "艮", "震", "兌"]

SIXIANG_BITS = {
    "專家": "11",
    "防守": "10",
    "創造": "01",
    "混亂": "00",
}

BAGUA_EXTERNAL_STATES = {
    "乾": ["過水", "過火", "過木"],
    "離": ["過水", "缺火", "過木"],
    "坎": ["缺水", "過火", "缺木"],
    "坤": ["缺水", "缺火", "缺木"],
    "巽": ["過水", "過火", "缺木"],
    "艮": ["過水", "缺火", "缺木"],
    "震": ["缺水", "缺火", "過木"],
    "兌": ["缺水", "過火", "過木"],
}

SIXIANG_INTERNAL_STATES = {
    "專家": ["過土", "過金"],
    "防守": ["過土", "缺金"],
    "創造": ["缺土", "過金"],
    "混亂": ["缺土", "缺金"],
}

BAGUA_POSITION_INTERNAL_MODE = {
    "乾": {"lower": "混亂", "upper": "專家"},
    "離": {"lower": "混亂", "upper": "創造"},
    "坎": {"lower": "防守", "upper": "專家"},
    "坤": {"lower": "混亂", "upper": "專家"},
    "巽": {"lower": "混亂", "upper": "專家"},
    "艮": {"lower": "創造", "upper": "專家"},
    "震": {"lower": "混亂", "upper": "專家"},
    "兌": {"lower": "混亂", "upper": "防守"},
}

CANONICAL_BASIN_ROUTE_PATHS = {
    ("坎", "防守"): ["缺水", "缺木", "過土", "缺水", "過火", "缺金", "缺水"],
    ("坎", "專家"): ["缺水", "過火", "過土", "過金", "缺木", "過土", "缺水"],
    ("乾", "專家"): ["過水", "過木", "過火", "過土", "過金", "過水"],
    ("乾", "混亂"): ["過水", "過木", "過火", "缺金", "過木", "缺土", "過水"],
}

CANONICAL_LOG_CODES = {
    ("坎", "巽"): "LOG-21",
    ("巽", "乾"): "LOG-33",
}

CANONICAL_EPISODE_CODES = {
    ("坎", "乾"): "EP-17",
}


def get_bagua_external_state(bagua: str) -> list[str]:
    if bagua not in BAGUA_EXTERNAL_STATES:
        raise ValueError(f"unknown bagua: {bagua}")
    return list(BAGUA_EXTERNAL_STATES[bagua])


def get_sixiang_internal_state(sixiang: str) -> list[str]:
    if sixiang not in SIXIANG_INTERNAL_STATES:
        raise ValueError(f"unknown sixiang: {sixiang}")
    return list(SIXIANG_INTERNAL_STATES[sixiang])


def get_position_internal_mode(bagua: str, position: Literal["lower", "upper"]) -> str:
    if bagua not in BAGUA_POSITION_INTERNAL_MODE:
        raise ValueError(f"unknown bagua: {bagua}")
    return BAGUA_POSITION_INTERNAL_MODE[bagua][position]


def get_changed_axes(lower_bagua: str, upper_bagua: str) -> list[str]:
    lower_bits = BAGUA_BITS[lower_bagua]
    upper_bits = BAGUA_BITS[upper_bagua]
    return [axis for axis, lower_bit, upper_bit in zip(AXIS_NAMES, lower_bits, upper_bits) if lower_bit != upper_bit]


def resolve_pair_code(lower: str, upper: str, namespace: Literal["LOG", "EP"]) -> str:
    if lower not in BAGUA_ORDER:
        raise ValueError(f"unknown lower bagua: {lower}")
    if upper not in BAGUA_ORDER:
        raise ValueError(f"unknown upper bagua: {upper}")

    row_index = BAGUA_ORDER.index(lower) + 1
    column_index = BAGUA_ORDER.index(upper) + 1
    index = (row_index - 1) * 8 + column_index
    return f"{namespace}-{index:02d}"
