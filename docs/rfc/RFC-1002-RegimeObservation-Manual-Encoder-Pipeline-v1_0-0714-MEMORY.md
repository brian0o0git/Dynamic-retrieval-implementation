# RFC-1002 RegimeObservation Manual Encoder Pipeline

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1002
Name: RegimeObservation Manual Encoder Pipeline
Version: v1.0
Status: Sprint 2 Draft
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - C:\Users\a5201\Desktop\0714-MEMORY\docs\rfc

Sprint:
  - Sprint 2: Manual Observation / Log / Episode Core

Primary Purpose:
  - 定義第一版 RegimeObservation 建立流程
  - 支援手動輸入與 mock fixture，不要求真實五行模型
  - 固定 external_bagua / internal_sixiang 的 codebook lookup
  - 產出符合 SCHEMA-01 的 RegimeObservation
  - 提供 RFC-1003 LogInstance Builder 的輸入來源
```

---

## 1. Scope

RFC-1002 定義 Sprint 2 的手動 / mock RegimeObservation pipeline。

第一版不要求真實感測器、RE-ID、RSSM、Dreamer 或五行模型。

第一版只需要支援：

```text
1. manual external_bagua input
2. manual internal_sixiang input
3. manual five-element delta input
4. fixture-based RegimeObservation input
5. deterministic validation
```

輸出物件：

```text
SCHEMA-01 RegimeObservation
```

---

## 2. Non-Goals

RFC-1002 v1.0 不實作：

```text
1. 真實五行 value / delta 模型
2. 真實 RE-ID observation packet
3. 真實 RSSM state
4. 真實 PredictionError / CIF
5. 自動學習五行閾值
6. GUI sliders
7. Pattern / Impression / Retrieval runtime
```

---

## 3. Dependencies

Codex 實作前必須先讀取：

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
```

並先讀 registry：

```text
CB-INDEX
CONST-INDEX
SCHEMA-INDEX
RFC-INDEX
```

本 RFC 直接依賴：

```text
CB-01 External Bagua 8 Codebook v2.0
CB-02 Internal Sixiang 4 Codebook v2.0
SCHEMA-01 RegimeObservation Schema v1.0
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
RFC-1000
RFC-1001
RFC-1010
```

---

## 4. Input Modes

### 4.1 Manual Bagua / Sixiang Input

允許直接輸入：

```yaml
external_bagua: 坎
internal_sixiang: 防守
```

此模式適合測試與人工建立 fixture。

必須驗證：

```text
external_bagua in CB-01
internal_sixiang in CB-02
```

---

### 4.2 Manual Delta Input

允許輸入五行 delta：

```yaml
water_delta: negative
fire_delta: positive
wood_delta: negative
earth_delta: positive
metal_delta: negative
```

或：

```yaml
water_delta: -0.1
fire_delta: 0.2
wood_delta: -0.3
earth_delta: 0.4
metal_delta: -0.2
```

第一版規則：

```text
positive / > 0 -> 過
negative / < 0 -> 缺
zero -> 依 zero_delta_policy
```

zero_delta_policy 第一版支援：

```text
hold_previous
treat_as_missing
reject
```

若沒有 previous value，建議使用：

```text
treat_as_missing 或 reject
```

---

### 4.3 Fixture Input

測試 fixture 可以直接提供：

```yaml
observation_id: RO-000001
external_bagua: 坎
internal_sixiang: 防守
external_bits: "010"
internal_bits: "10"
```

fixture 必須仍通過 CB-01 / CB-02 validation。

---

## 5. Required Mapping Rules

### 5.1 External Bagua

external bits order 固定為：

```text
water_bit + fire_bit + wood_bit
```

bit meaning：

```text
1 = 過
0 = 缺
```

必要 mapping：

```text
坎 = 010 = 缺水 過火 缺木
巽 = 110 = 過水 過火 缺木
乾 = 111 = 過水 過火 過木
```

禁止把：

```text
巽 = 011
兌 = 110
```

---

### 5.2 Internal Sixiang

internal bits order 固定為：

```text
earth_bit + metal_bit
```

bit meaning：

```text
1 = 過
0 = 缺
```

必要 mapping：

```text
專家 = 11 = 過土 過金
防守 = 10 = 過土 缺金
創造 = 01 = 缺土 過金
混亂 = 00 = 缺土 缺金
```

---

## 6. Required Output Object

輸出 RegimeObservation 建議格式：

```yaml
schema_id: SCHEMA-01
schema_version: v1.0
observation_id: RO-000001
observation_state: validated
timestamp: "2026-07-15T00:00:00+08:00"
sequence_index: 1
agent_id: AGENT-001
source_port: manual
source_ref: fixture:canonical_path_kan_xun_qian

regime_input:
  input_kind: manual_bagua_sixiang
  previous_values: null
  current_values: null
  regime_delta: null
  zero_delta_policy: reject

encoded_regime:
  external_bits: "010"
  internal_bits: "10"
  external_bagua: 坎
  internal_sixiang: 防守

confidence: 1.0

validation:
  cb01_lookup_valid: true
  cb02_lookup_valid: true
  schema_required_fields_present: true
  validation_state: valid

audit:
  created_by: ManualObservationBuilder
  codebook_versions:
    CB-01: v2.0
    CB-02: v2.0
  schema_versions:
    SCHEMA-01: v1.0
```

---

## 7. Required Python Components

Suggested files:

```text
src\memory_system\observations\__init__.py
src\memory_system\observations\models.py
src\memory_system\observations\manual_encoder.py
src\memory_system\observations\validators.py
```

Required functions:

```python
create_manual_observation(
    observation_id: str,
    external_bagua: str,
    internal_sixiang: str,
    sequence_index: int,
    agent_id: str | None = None,
    source_ref: str | None = None,
) -> RegimeObservation
```

```python
create_observation_from_delta(
    observation_id: str,
    deltas: dict[str, float | str],
    sequence_index: int,
    zero_delta_policy: str = "reject",
    agent_id: str | None = None,
    source_ref: str | None = None,
) -> RegimeObservation
```

```python
validate_regime_observation(observation: RegimeObservation) -> list[str]
```

---

## 8. Required Tests

Create:

```text
tests\test_manual_encoder.py
```

Must test:

```text
1. manual 坎 / 防守 creates validated RegimeObservation
2. manual 巽 / 專家 creates validated RegimeObservation
3. manual 乾 / 專家 creates validated RegimeObservation
4. 坎 maps to external_bits 010
5. 巽 maps to external_bits 110
6. 乾 maps to external_bits 111
7. 防守 maps to internal_bits 10
8. 專家 maps to internal_bits 11
9. invalid external_bagua fails validation
10. invalid internal_sixiang fails validation
11. zero delta with reject policy fails or reports validation error
```

---

## 9. Canonical Fixture

Use canonical path:

```text
坎 -> 巽 -> 乾
```

Required fixture observations:

```text
RO-000001: 坎 / 防守
RO-000002: 巽 / 專家
RO-000003: 乾 / 專家
```

These will be used by RFC-1003 and RFC-1004 tests.

---

## 10. Forbidden Behavior

RFC-1002 implementation must not:

```text
1. Create LogInstance
2. Create EpisodeInstance
3. Create Pattern
4. Create Impression
5. Run Retrieval
6. Create LearningCandidate
7. Create MutationRecord
8. Use Prediction / Simulation runtime
9. Treat RegimeObservation as finalized Log
10. Store lower_bagua / upper_bagua inside RegimeObservation
```

SCHEMA-01 is single-point observation only.

---

## 11. Acceptance Criteria

RFC-1002 passes when:

```text
1. Manual RegimeObservation creation works
2. Delta-based mock observation creation works or gracefully validates
3. CB-01 / CB-02 mapping tests pass
4. Canonical observations 坎、巽、乾 can be created
5. RegimeObservation does not contain Log / Episode fields
6. uv run pytest tests/test_manual_encoder.py passes
```

---

## 12. Quick Check

RFC-1002 的核心是：

```text
手動 / mock 輸入
  -> RegimeObservation
```

不是：

```text
Log builder
Episode builder
Retrieval
Prediction
```
