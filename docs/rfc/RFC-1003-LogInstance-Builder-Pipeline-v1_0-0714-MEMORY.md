# RFC-1003 LogInstance Builder Pipeline

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1003
Name: LogInstance Builder Pipeline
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
  - 定義 RegimeObservation sequence 如何形成 LogInstance
  - 固定 LogInstance 是 occurrence，不是 LogCode64 type
  - 固定 external_transition / basin_route_evidence / observed_atomic_route / transition_validation 四者分離
  - 固定 CB-04 route_path 不得被當成 Log pair external_transition
  - 固定 canonical LogCode：坎巽 = LOG-21、巽乾 = LOG-33
```

---

## 1. Scope

RFC-1003 定義 Sprint 2 的 LogInstance builder。

輸入：

```text
validated RegimeObservation sequence
```

或測試用直接輸入：

```text
lower_bagua
upper_bagua
```

輸出：

```text
SCHEMA-02 LogInstance
```

---

## 2. Non-Goals

RFC-1003 v1.0 不實作：

```text
1. EpisodeInstance builder
2. Pattern builder
3. Impression builder
4. Retrieval runtime
5. Learning Gate runtime
6. Prediction / Simulation
7. 自動 boundary discovery 的完整演算法
```

第一版可以手動指定 observation pair 形成 LogInstance。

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

本 RFC 依賴：

```text
CB-01 External Bagua 8 Codebook v2.0
CB-03 Bagua Position Internal Mode Codebook v2.0
CB-04 Route Candidate / Cycle Path Codebook v2.2
CB-05 LogCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-01 RegimeObservation Schema v1.0
SCHEMA-02 LogInstance Schema v1.0
CONST-02 Log-Episode Boundary Constitution v2.2
RFC-1002
```

---

## 4. LogInstance Definition

LogInstance 是：

```text
lower_bagua -> upper_bagua 的一次實際 occurrence
```

LogCode64 是：

```text
lower_bagua + upper_bagua 的 codebook type
```

因此：

```text
LOG-21 = 坎巽 type
LOGI-000001 = 某一次 坎 -> 巽 occurrence
```

二者不可混用。

---

## 5. Required Output Fields

LogInstance 第一版至少包含：

```yaml
schema_id: SCHEMA-02
schema_version: v1.0
log_instance_id: LOGI-000001
log_state: finalized

lower_bagua: 坎
upper_bagua: 巽
log_code_ref: LOG-21
semantic_hexagram_ref: SEMHEX-21

endpoint_evidence:
  lower_observation_ref: RO-000001
  upper_observation_ref: RO-000002
  lower_endpoint_confirmed: true
  upper_endpoint_confirmed: true

external_transition:
  from_bagua: 坎
  to_bagua: 巽
  from_external_state: [缺水, 過火, 缺木]
  to_external_state: [過水, 過火, 缺木]
  changed_axes: [水]
  derived_from_CB01: true
  consistency_checked: true

basin_route_evidence:
  lower_basin:
    bagua: 坎
    position: lower
    internal_mode: 防守
    route_source: CB-04
    route_path: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
    usage: auxiliary_evidence
  upper_basin:
    bagua: 巽
    position: upper
    internal_mode: 專家
    route_source: CB-04
    route_path: null
    usage: auxiliary_evidence

observed_atomic_route:
  route_states: []
  edge_check_source: CB-04
  all_edges_legal: null
  anomalous_edges: []

transition_validation:
  log_code_resolved: true
  endpoint_evidence_confirmed: true
  external_transition_consistent: true
  basin_route_evidence_checked_by_CB04: true
  observed_atomic_route_checked_by_CB04: false
  route_evidence_is_boundary_decider: false
  semantic_hexagram_is_boundary_decider: false
  micro_cycle_is_boundary_decider: false
```

---

## 6. external_transition Rule

external_transition 必須由 CB-01 的 Bagua external state 推出。

Canonical examples：

```text
坎 -> 巽:
  缺水過火缺木 -> 過水過火缺木
  changed_axes = [水]

巽 -> 乾:
  過水過火缺木 -> 過水過火過木
  changed_axes = [木]
```

---

## 7. basin_route_evidence Rule

basin_route_evidence 來自 CB-04 route_path。

它是輔助證據，不是 Log boundary。

Canonical example：

```text
坎 + 防守:
  缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

必須固定：

```text
basin_route_evidence != external_transition
CB-04 route_path != Log pair external_transition
route_evidence_is_boundary_decider = false
```

---

## 8. observed_atomic_route Rule

observed_atomic_route 是實際觀測或 debug 取得的 atomic route sequence。

第一版可以允許空值：

```yaml
observed_atomic_route:
  route_states: []
  all_edges_legal: null
```

但欄位必須存在，並且不得代替：

```text
external_transition
basin_route_evidence
Log boundary
```

---

## 9. LogCode Resolution

LogCode 使用 CB-05 row-major order：

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

公式：

```text
index = (row_index - 1) * 8 + column_index
```

Canonical mappings：

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
```

Forbidden:

```text
巽 -> 乾 != LOG-37
```

---

## 10. Required Python Components

Suggested files:

```text
src\memory_system\logs\__init__.py
src\memory_system\logs\models.py
src\memory_system\logs\builder.py
src\memory_system\logs\validators.py
```

Required functions:

```python
build_log_instance_from_observations(
    log_instance_id: str,
    lower_observation: RegimeObservation,
    upper_observation: RegimeObservation,
    log_state: str = "finalized",
) -> LogInstance
```

```python
build_log_instance_from_bagua_pair(
    log_instance_id: str,
    lower_bagua: str,
    upper_bagua: str,
    lower_observation_ref: str | None = None,
    upper_observation_ref: str | None = None,
    log_state: str = "finalized",
) -> LogInstance
```

```python
derive_external_transition(lower_bagua: str, upper_bagua: str) -> dict
```

```python
attach_basin_route_evidence(lower_bagua: str, upper_bagua: str) -> dict
```

```python
validate_log_instance(log_instance: LogInstance) -> list[str]
```

---

## 11. Required Tests

Create:

```text
tests\test_log_builder.py
```

Must test:

```text
1. 坎 -> 巽 creates LOG-21
2. 巽 -> 乾 creates LOG-33
3. 巽 -> 乾 does not create LOG-37
4. 坎 -> 巽 external_transition changed_axes = [水]
5. 巽 -> 乾 external_transition changed_axes = [木]
6. 坎 + 防守 basin_route_evidence route_path is attached as auxiliary evidence
7. basin_route_evidence is not external_transition
8. route_evidence_is_boundary_decider = false
9. semantic_hexagram_is_boundary_decider = false
10. observed_atomic_route field exists
11. invalid bagua pair fails validation
```

---

## 12. Canonical LogInstances

Sprint 2 must support:

```text
LOGI-000001:
  lower_bagua: 坎
  upper_bagua: 巽
  log_code_ref: LOG-21

LOGI-000002:
  lower_bagua: 巽
  upper_bagua: 乾
  log_code_ref: LOG-33
```

---

## 13. Forbidden Behavior

RFC-1003 implementation must not:

```text
1. Use transition_path as runtime field
2. Put CB-04 route_path into external_transition
3. Use basin_route_evidence to decide Log boundary
4. Use SemanticHexagram to decide Log boundary
5. Create EpisodeInstance
6. Create Pattern
7. Create Impression
8. Run Retrieval
9. Create MutationRecord
10. Use Prediction / Simulation
```

---

## 14. Acceptance Criteria

RFC-1003 passes when:

```text
1. canonical LOG-21 and LOG-33 are generated correctly
2. external_transition is correct for 坎巽 and 巽乾
3. basin_route_evidence is separated from external_transition
4. observed_atomic_route exists
5. transition_validation flags are correct
6. uv run pytest tests/test_log_builder.py passes
```

---

## 15. Quick Check

RFC-1003 的核心是：

```text
RegimeObservation pair
  -> LogInstance
```

不是：

```text
Episode
Pattern
Impression
Retrieval
Prediction
```
