# SCHEMA-01 RegimeObservation Schema

```text
Document Type: Schema
Schema ID: SCHEMA-01
Name: RegimeObservation Schema
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Data Contract
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 定義一次五行 / 八卦觀測結果的資料格式
  - 固定 RegimeObservation 只能表示單點觀測，不得表示 Log / Episode
  - 固定 external_bagua 必須依 CB-01 解析
  - 固定 internal_sixiang 必須依 CB-02 解析
  - 固定 RegimeObservation 可作為 LogInstance 的來源證據，但不得自行決定 Log boundary
  - 固定 RegimeObservation 不得包含 lower_bagua、upper_bagua、LogCode64、EpisodeCode64
```

---

## 1. Purpose

SCHEMA-01 定義 `RegimeObservation` 的最小資料契約。

`RegimeObservation` 是整個 Memory 系統的最底層觀測單位。

它表示：

```text
在某個時間點或序列位置，系統根據五行 regime input / delta / encoded bits
得到一個 external_bagua 與 internal_sixiang 的觀測結果。
```

它不表示：

```text
LogInstance
EpisodeInstance
Pattern
Impression
Prediction
Retrieval result
Learning mutation
```

---

## 2. Authority and Dependencies

SCHEMA-01 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-INDEX Constitution Registry Manifest v2.1
```

SCHEMA-01 必須引用：

```text
CB-INDEX v2.2
CB-01 External Bagua 8 Codebook v2.0
CB-02 Internal Sixiang 4 Codebook v2.0
```

SCHEMA-01 不直接依賴：

```text
CB-04 Route Candidate / Cycle Path Codebook
CB-05 LogCode64 Codebook
CB-06 EpisodeCode64 Codebook
CB-07 SemanticHexagram64 Codebook
```

因為 RegimeObservation 不是 Log、不是 Episode、不是 semantic pair。

---

## 3. Core Object

```yaml
RegimeObservation:
  schema_id: SCHEMA-01
  schema_version: v1.0
  observation_id: string
  observation_state: enum
  timestamp: datetime
  sequence_index: integer | null
  agent_id: string | null
  source_port: enum | string
  source_ref: string | null

  regime_input:
    input_kind: enum
    previous_values: FiveElementValues | null
    current_values: FiveElementValues | null
    regime_delta: FiveElementDelta | null
    zero_delta_policy: enum | null

  encoded_regime:
    external_bits: ExternalBaguaBits
    internal_bits: InternalSixiangBits | null
    external_bagua: BaguaRef
    internal_sixiang: SixiangRef | null

  confidence:
    value: float
    method: string | null

  validation:
    bit_order_valid: boolean
    external_bagua_valid_by_CB01: boolean
    internal_sixiang_valid_by_CB02: boolean | null
    no_log_fields_present: boolean
    no_episode_fields_present: boolean
    validation_state: enum
    validation_notes: string | null

  audit:
    created_at: datetime
    created_by: string | null
    encoder_version: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
```

---

## 4. Required Fields

每一筆 RegimeObservation 至少必須有：

```text
schema_id
schema_version
observation_id
observation_state
timestamp
source_port
regime_input.input_kind
encoded_regime.external_bits
encoded_regime.external_bagua
confidence.value
validation.bit_order_valid
validation.external_bagua_valid_by_CB01
validation.no_log_fields_present
validation.no_episode_fields_present
validation.validation_state
audit.created_at
audit.codebook_versions
audit.constitution_versions
```

若 `input_kind = full_five_element_delta`，則必須有：

```text
regime_input.previous_values
regime_input.current_values
regime_input.regime_delta
encoded_regime.internal_bits
encoded_regime.internal_sixiang
validation.internal_sixiang_valid_by_CB02
```

若 `input_kind = external_only`，則允許：

```text
encoded_regime.internal_bits = null
encoded_regime.internal_sixiang = null
validation.internal_sixiang_valid_by_CB02 = null
```

但必須標記：

```text
internal_sixiang_status = not_observed
```

---

## 5. Field Definitions

### 5.1 schema_id

固定值：

```text
SCHEMA-01
```

---

### 5.2 schema_version

目前固定值：

```text
v1.0
```

---

### 5.3 observation_id

RegimeObservation instance 的唯一 ID。

建議格式：

```text
RO-00000001
RO-YYYYMMDD-000001
```

不得使用：

```text
LOG-xx
EP-xx
SEMHEX-xx
```

---

### 5.4 observation_state

合法值：

```text
raw
encoded
validated
rejected
anomalous
```

語意：

| State | Meaning |
|---|---|
| raw | 原始輸入尚未完成 encoding |
| encoded | 已產生 bits / bagua，但尚未通過 validation |
| validated | 已通過 CB-01 / CB-02 相關檢查 |
| rejected | 無法形成有效 RegimeObservation |
| anomalous | 有異常但保留供 audit / debug |

注意：

```text
RegimeObservation 不使用 finalized。
```

`finalized` 是 LogInstance / EpisodeInstance 層級語意，不屬於 RegimeObservation。

---

### 5.5 timestamp

觀測發生時間。

格式建議：

```text
ISO-8601 datetime
```

例如：

```text
2026-07-14T10:30:00+08:00
```

---

### 5.6 sequence_index

同一段輸入序列中的順序索引。

可以為 null。

用途：

```text
Log boundary detector 可用它判斷 observation sequence 的先後順序
```

---

### 5.7 agent_id

多 Agent 系統中的 Agent identity。

可以為 null。

若存在多 Agent 記憶，後續 Log / Retrieval / Learning 必須保留 agent scope。

---

### 5.8 source_port

輸入來源。

建議合法值：

```text
EpisodeInput
MemoryTree
MRCode
Beacon
RSSMState
PredictionErrorCIF
DreamerQuery
AgentIdentity
ManualInput
EncoderOutput
```

注意：

```text
source_port 只標記來源，不代表該來源可以直接寫入 Memory。
```

---

### 5.9 source_ref

來源資料 ID。

例如：

```text
input_event_id
encoder_run_id
rssm_state_id
manual_annotation_id
```

可以為 null。

---

## 6. Regime Input

### 6.1 input_kind

合法值：

```text
full_five_element_delta
full_five_element_state
external_only
manual_encoded
imported_observation
```

---

### 6.2 FiveElementValues

```yaml
FiveElementValues:
  water: number | null
  fire: number | null
  wood: number | null
  earth: number | null
  metal: number | null
```

說明：

```text
previous_values / current_values 可以記錄原始數值。
```

若系統不保留原始數值，可填 null，但必須保留 encoded result。

---

### 6.3 FiveElementDelta

```yaml
FiveElementDelta:
  water_delta: number | null
  fire_delta: number | null
  wood_delta: number | null
  earth_delta: number | null
  metal_delta: number | null
```

delta 語意：

```text
delta = current_value - previous_value
```

基本 encoding 建議：

```text
delta > 0 -> 過 / bit 1
delta < 0 -> 缺 / bit 0
delta = 0 -> 依 zero_delta_policy
```

---

### 6.4 zero_delta_policy

合法值：

```text
hold_previous_bit
encode_as_missing
encode_as_neutral
manual_override
not_applicable
```

若 `delta = 0`，不得默默編碼，必須記錄使用的 zero_delta_policy。

---

## 7. Encoded Regime

### 7.1 ExternalBaguaBits

```yaml
ExternalBaguaBits:
  bit_order: water_fire_wood
  water_bit: 0 | 1
  fire_bit: 0 | 1
  wood_bit: 0 | 1
  bit_string: string
```

固定 bit order：

```text
water + fire + wood
```

不可改成：

```text
wood + fire + water
fire + water + wood
```

---

### 7.2 BaguaRef

```yaml
BaguaRef:
  bagua_name: enum
  bagua_bits: string
  codebook_ref: CB-01
  codebook_entry_id: string | null
```

合法 bagua_name：

```text
乾
離
坎
坤
巽
艮
震
兌
```

必須依 CB-01 查表。

例如：

```yaml
external_bits:
  bit_order: water_fire_wood
  water_bit: 0
  fire_bit: 1
  wood_bit: 0
  bit_string: "010"

external_bagua:
  bagua_name: 坎
  bagua_bits: "010"
  codebook_ref: CB-01
```

---

### 7.3 InternalSixiangBits

```yaml
InternalSixiangBits:
  bit_order: earth_metal
  earth_bit: 0 | 1
  metal_bit: 0 | 1
  bit_string: string
```

固定 bit order：

```text
earth + metal
```

---

### 7.4 SixiangRef

```yaml
SixiangRef:
  sixiang_name: enum
  sixiang_bits: string
  codebook_ref: CB-02
  codebook_entry_id: string | null
  sixiang_status: enum
```

合法 sixiang_name：

```text
專家
防守
創造
混亂
```

合法 sixiang_status：

```text
observed
derived
not_observed
manual_override
```

若 `sixiang_status = observed`，必須依 CB-02 查表。

---

## 8. Confidence

```yaml
confidence:
  value: float
  method: string | null
```

`value` 範圍：

```text
0.0 <= value <= 1.0
```

confidence 代表 observation encoding confidence。

它不等於：

```text
Log confidence
Pattern confidence
Impression confidence
Prediction confidence
```

---

## 9. Validation

```yaml
validation:
  bit_order_valid: boolean
  external_bagua_valid_by_CB01: boolean
  internal_sixiang_valid_by_CB02: boolean | null
  no_log_fields_present: boolean
  no_episode_fields_present: boolean
  validation_state: enum
  validation_notes: string | null
```

合法 validation_state：

```text
unchecked
valid
invalid
anomalous
```

### Required validation checks

RegimeObservation 至少要檢查：

```text
external_bits.bit_order == water_fire_wood
external_bagua 可由 CB-01 查得
若 internal_sixiang 存在，internal_bits.bit_order == earth_metal
若 internal_sixiang 存在，internal_sixiang 可由 CB-02 查得
不得含有 Log / Episode 欄位
```

---

## 10. Audit

```yaml
audit:
  created_at: datetime
  created_by: string | null
  encoder_version: string | null
  codebook_versions:
    CB-INDEX: v2.2
    CB-01: v2.0
    CB-02: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-INDEX: v2.1
```

若 observation 後續被 rejected / anomalous，應新增 audit note，不得無痕修改。

---

## 11. Forbidden Fields

RegimeObservation 不得包含下列欄位：

```text
lower_bagua
upper_bagua
log_code_ref
episode_code_ref
semantic_hexagram_ref
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
log_sequence
episode_start_bagua
episode_end_bagua
pattern_id
impression_id
retrieval_result
mutation_record
prediction_result
```

原因：

```text
RegimeObservation 是單點觀測。
它不是 LogInstance，也不是 EpisodeInstance。
```

---

## 12. Relationship to LogInstance

RegimeObservation 可以被 Log-Episode Builder 作為 source evidence。

合法用法：

```text
RegimeObservation sequence
  -> Log boundary detector
    -> LogInstance candidate
```

非法用法：

```text
RegimeObservation
  -> finalized LogInstance
```

單一 RegimeObservation 不得直接建立 finalized LogInstance。

LogInstance 必須由 CONST-02 v2.2 檢查：

```text
lower_bagua confirmed
upper_bagua confirmed
endpoint evidence confirmed
LogCode64 resolved by CB-05
external_transition valid
route evidence separated
```

---

## 13. Relationship to EpisodeInstance

RegimeObservation 不得直接建立 EpisodeInstance。

合法路徑：

```text
RegimeObservation sequence
  -> LogInstance sequence
    -> EpisodeInstance
```

非法路徑：

```text
RegimeObservation
  -> EpisodeCode64
```

---

## 14. Relationship to Prediction / Simulation

若 RegimeObservation 來自 Prediction / Simulation / Dreamer / RSSM，必須標記：

```text
source_port = DreamerQuery / RSSMState
hypothetical = true
```

但注意：

```text
hypothetical RegimeObservation 不得直接作為 finalized Log 的 endpoint evidence。
```

它只能作為：

```text
PredictionCandidate
SimulationTrace
debug / planning input
```

若要進入正式 Memory，必須有真實 observation confirmation 與 Learning Gate 流程。

---

## 15. Example: Full Five-Element Observation

```yaml
schema_id: SCHEMA-01
schema_version: v1.0
observation_id: RO-000001
observation_state: validated
timestamp: "2026-07-14T10:30:00+08:00"
sequence_index: 1
agent_id: AGENT-001
source_port: EncoderOutput
source_ref: ENCODER-RUN-000001

regime_input:
  input_kind: full_five_element_delta
  previous_values:
    water: 0.20
    fire: 0.80
    wood: 0.30
    earth: 0.60
    metal: 0.40
  current_values:
    water: 0.10
    fire: 0.90
    wood: 0.20
    earth: 0.70
    metal: 0.30
  regime_delta:
    water_delta: -0.10
    fire_delta: 0.10
    wood_delta: -0.10
    earth_delta: 0.10
    metal_delta: -0.10
  zero_delta_policy: hold_previous_bit

encoded_regime:
  external_bits:
    bit_order: water_fire_wood
    water_bit: 0
    fire_bit: 1
    wood_bit: 0
    bit_string: "010"
  internal_bits:
    bit_order: earth_metal
    earth_bit: 1
    metal_bit: 0
    bit_string: "10"
  external_bagua:
    bagua_name: 坎
    bagua_bits: "010"
    codebook_ref: CB-01
    codebook_entry_id: BG-03
  internal_sixiang:
    sixiang_name: 防守
    sixiang_bits: "10"
    codebook_ref: CB-02
    codebook_entry_id: SX-02
    sixiang_status: observed

confidence:
  value: 0.95
  method: delta_sign_encoding

validation:
  bit_order_valid: true
  external_bagua_valid_by_CB01: true
  internal_sixiang_valid_by_CB02: true
  no_log_fields_present: true
  no_episode_fields_present: true
  validation_state: valid
  validation_notes: null

audit:
  created_at: "2026-07-14T10:30:01+08:00"
  created_by: FiveElementEncoder
  encoder_version: v1.0
  codebook_versions:
    CB-INDEX: v2.2
    CB-01: v2.0
    CB-02: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-INDEX: v2.1
```

---

## 16. Example: External-Only Observation

```yaml
schema_id: SCHEMA-01
schema_version: v1.0
observation_id: RO-000002
observation_state: validated
timestamp: "2026-07-14T10:31:00+08:00"
sequence_index: 2
agent_id: AGENT-001
source_port: ManualInput
source_ref: null

regime_input:
  input_kind: external_only
  previous_values: null
  current_values: null
  regime_delta: null
  zero_delta_policy: not_applicable

encoded_regime:
  external_bits:
    bit_order: water_fire_wood
    water_bit: 1
    fire_bit: 1
    wood_bit: 0
    bit_string: "110"
  internal_bits: null
  external_bagua:
    bagua_name: 巽
    bagua_bits: "110"
    codebook_ref: CB-01
    codebook_entry_id: BG-05
  internal_sixiang: null

confidence:
  value: 0.80
  method: manual_external_encoding

validation:
  bit_order_valid: true
  external_bagua_valid_by_CB01: true
  internal_sixiang_valid_by_CB02: null
  no_log_fields_present: true
  no_episode_fields_present: true
  validation_state: valid
  validation_notes: "external_only observation; internal_sixiang not observed"

audit:
  created_at: "2026-07-14T10:31:01+08:00"
  created_by: manual_annotation
  encoder_version: null
  codebook_versions:
    CB-INDEX: v2.2
    CB-01: v2.0
    CB-02: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-INDEX: v2.1
```

---

## 17. Minimal JSON-Like Contract

```json
{
  "schema_id": "SCHEMA-01",
  "schema_version": "v1.0",
  "observation_id": "RO-000001",
  "observation_state": "validated",
  "timestamp": "2026-07-14T10:30:00+08:00",
  "sequence_index": 1,
  "agent_id": "AGENT-001",
  "source_port": "EncoderOutput",
  "source_ref": "ENCODER-RUN-000001",
  "regime_input": {
    "input_kind": "full_five_element_delta",
    "previous_values": {
      "water": 0.2,
      "fire": 0.8,
      "wood": 0.3,
      "earth": 0.6,
      "metal": 0.4
    },
    "current_values": {
      "water": 0.1,
      "fire": 0.9,
      "wood": 0.2,
      "earth": 0.7,
      "metal": 0.3
    },
    "regime_delta": {
      "water_delta": -0.1,
      "fire_delta": 0.1,
      "wood_delta": -0.1,
      "earth_delta": 0.1,
      "metal_delta": -0.1
    },
    "zero_delta_policy": "hold_previous_bit"
  },
  "encoded_regime": {
    "external_bits": {
      "bit_order": "water_fire_wood",
      "water_bit": 0,
      "fire_bit": 1,
      "wood_bit": 0,
      "bit_string": "010"
    },
    "internal_bits": {
      "bit_order": "earth_metal",
      "earth_bit": 1,
      "metal_bit": 0,
      "bit_string": "10"
    },
    "external_bagua": {
      "bagua_name": "坎",
      "bagua_bits": "010",
      "codebook_ref": "CB-01",
      "codebook_entry_id": "BG-03"
    },
    "internal_sixiang": {
      "sixiang_name": "防守",
      "sixiang_bits": "10",
      "codebook_ref": "CB-02",
      "codebook_entry_id": "SX-02",
      "sixiang_status": "observed"
    }
  },
  "confidence": {
    "value": 0.95,
    "method": "delta_sign_encoding"
  },
  "validation": {
    "bit_order_valid": true,
    "external_bagua_valid_by_CB01": true,
    "internal_sixiang_valid_by_CB02": true,
    "no_log_fields_present": true,
    "no_episode_fields_present": true,
    "validation_state": "valid",
    "validation_notes": null
  },
  "audit": {
    "created_at": "2026-07-14T10:30:01+08:00",
    "created_by": "FiveElementEncoder",
    "encoder_version": "v1.0",
    "codebook_versions": {
      "CB-INDEX": "v2.2",
      "CB-01": "v2.0",
      "CB-02": "v2.0"
    },
    "constitution_versions": {
      "CONST-01": "v2.0",
      "CONST-02": "v2.2",
      "CONST-INDEX": "v2.1"
    }
  }
}
```

---

## 18. Validation Checklist

每筆 RegimeObservation 至少檢查：

```text
1. schema_id == SCHEMA-01
2. observation_id exists
3. observation_state in allowed enum
4. timestamp exists
5. source_port exists
6. external_bits.bit_order == water_fire_wood
7. external_bits.bit_string == water_bit + fire_bit + wood_bit
8. external_bagua 可由 CB-01 查得
9. 若 internal_bits exists，internal_bits.bit_order == earth_metal
10. 若 internal_sixiang exists，internal_sixiang 可由 CB-02 查得
11. confidence.value between 0.0 and 1.0
12. 不包含 forbidden Log fields
13. 不包含 forbidden Episode fields
14. audit.codebook_versions exists
15. audit.constitution_versions exists
```

---

## 19. Machine-Readable Schema Summary

```yaml
SCHEMA-01:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  object_type: RegimeObservation
  authority_level: data_contract

  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-01 v2.0
      - CB-02 v2.0

  required_fields:
    - schema_id
    - schema_version
    - observation_id
    - observation_state
    - timestamp
    - source_port
    - regime_input.input_kind
    - encoded_regime.external_bits
    - encoded_regime.external_bagua
    - confidence.value
    - validation
    - audit

  forbidden_fields:
    - lower_bagua
    - upper_bagua
    - log_code_ref
    - episode_code_ref
    - semantic_hexagram_ref
    - external_transition
    - basin_route_evidence
    - observed_atomic_route
    - transition_validation
    - log_sequence
    - episode_start_bagua
    - episode_end_bagua
    - pattern_id
    - impression_id

  downstream_allowed_use:
    - source evidence for LogInstance candidate
    - observation sequence for Log boundary detector
    - audit/debug input

  downstream_forbidden_use:
    - direct finalized LogInstance
    - direct finalized EpisodeInstance
    - direct EpisodeCode64
    - direct Pattern
    - direct Impression
```

---

## 20. Quick Check

RegimeObservation 是：

```text
一次五行 / 八卦觀測結果
```

不是：

```text
Log
Episode
Pattern
Impression
```

它可以被 Log builder 使用，但不能自己決定：

```text
lower_bagua -> upper_bagua
```

它只能提供：

```text
目前觀測到的 external_bagua / internal_sixiang
```

真正的 Log boundary 仍然要由 CONST-02 v2.2 決定。
