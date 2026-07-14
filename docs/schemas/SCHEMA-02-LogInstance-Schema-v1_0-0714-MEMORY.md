# SCHEMA-02 LogInstance Schema

```text
Document Type: Schema
Schema ID: SCHEMA-02
Name: LogInstance Schema
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Data Contract
Parent Constitution:
  - CONST-02 Log-Episode Boundary Constitution v2.2

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 定義一筆 LogInstance 的資料格式
  - 固定 LogInstance = lower_bagua -> upper_bagua 的 directed transition occurrence
  - 固定 LogCode64 只是 transition type，不等於 LogInstance 本體
  - 固定 external_transition 與 basin_route_evidence 必須分離
  - 固定 observed_atomic_route 可用 CB-04 v2.2 檢查，但不得直接決定 Log boundary
  - 固定 finalized LogInstance 必須有 endpoint_evidence、LogCode64 resolution、transition_validation、audit
```

---

## 1. Purpose

SCHEMA-02 定義 `LogInstance` 的最小資料契約。

`LogInstance` 是一次實際發生或被候選化的 Bagua transition occurrence。

它表示：

```text
lower_bagua -> upper_bagua
```

例如：

```text
坎 -> 巽
```

它不只是 `LOG-21`。  
`LOG-21` 是 CB-05 中的 LogCode64 type。  
`LogInstance` 是某一次真實或候選的 occurrence。

---

## 2. Authority and Dependencies

SCHEMA-02 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-INDEX Constitution Registry Manifest v2.1
```

SCHEMA-02 必須引用：

```text
CB-INDEX v2.2
CB-01 External Bagua 8 Codebook v2.0
CB-03 Bagua Position Internal Mode Codebook v2.0
CB-04 Route Candidate / Cycle Path Codebook v2.2
CB-05 LogCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-01 RegimeObservation Schema v1.0
```

SCHEMA-02 不得直接產生：

```text
EpisodeCode64
Pattern
Impression
Learning mutation
Prediction result
```

---

## 3. Core Object

```yaml
LogInstance:
  schema_id: SCHEMA-02
  schema_version: v1.0
  log_instance_id: string
  log_state: enum
  timestamp_start: datetime | null
  timestamp_end: datetime | null
  sequence_index: integer | null
  agent_id: string | null
  source_ref: string | null

  lower_bagua: BaguaEndpoint
  upper_bagua: BaguaEndpoint
  log_code_ref: LogCodeRef
  semantic_hexagram_ref: SemanticHexagramRef | null

  source_observation_refs:
    lower_observation_ref: string | null
    upper_observation_ref: string | null
    intermediate_observation_refs: list[string]

  external_transition: ExternalTransition
  basin_route_evidence: BasinRouteEvidence | null
  observed_atomic_route: ObservedAtomicRoute | null
  endpoint_evidence: EndpointEvidence
  transition_validation: TransitionValidation
  micro_cycle_flags: MicroCycleFlags

  validation:
    lower_bagua_valid_by_CB01: boolean
    upper_bagua_valid_by_CB01: boolean
    log_code_resolved_by_CB05: boolean
    semantic_hexagram_resolved_by_CB07: boolean | null
    external_transition_consistent: boolean
    route_evidence_separated: boolean
    no_episode_fields_present: boolean
    validation_state: enum
    validation_notes: string | null

  audit:
    created_at: datetime
    created_by: string | null
    finalized_at: datetime | null
    finalized_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap
```

---

## 4. Required Fields

每一筆 LogInstance 至少必須有：

```text
schema_id
schema_version
log_instance_id
log_state
lower_bagua
upper_bagua
log_code_ref
source_observation_refs
external_transition
endpoint_evidence
transition_validation
micro_cycle_flags
validation
audit
```

若 `log_state = finalized`，額外必須有：

```text
lower_bagua.confirmed = true
upper_bagua.confirmed = true
log_code_ref.resolved = true
endpoint_evidence.confirmed = true
transition_validation.log_code_resolved = true
transition_validation.endpoint_evidence_confirmed = true
transition_validation.external_transition_consistent = true
transition_validation.route_evidence_is_boundary_decider = false
validation.validation_state = valid
audit.finalized_at
audit.finalized_by or finalized_process
```

若存在 `basin_route_evidence` 或 `observed_atomic_route`，則必須有：

```text
transition_validation.observed_atomic_route_checked_by_CB04
transition_validation.basin_route_evidence_attached
```

---

## 5. Field Definitions

### 5.1 schema_id

固定值：

```text
SCHEMA-02
```

---

### 5.2 schema_version

目前固定值：

```text
v1.0
```

---

### 5.3 log_instance_id

LogInstance occurrence 的唯一 ID。

建議格式：

```text
LOGI-00000001
LOGI-YYYYMMDD-000001
```

不得使用：

```text
LOG-21
EP-17
SEMHEX-21
```

因為：

```text
LOG-xx = LogCode64 type
LOGI-xxxx = LogInstance occurrence
```

---

### 5.4 log_state

合法值：

```text
candidate
pending
finalized
rejected
anomalous
superseded
deprecated
```

語意：

| State | Meaning |
|---|---|
| candidate | 可能存在一段 transition，但證據不足 |
| pending | transition 有初步證據，但 endpoint / validation 尚未完成 |
| finalized | 已通過 CONST-02 v2.2 最低成立檢查，可進入 EpisodeInstance.log_sequence |
| rejected | 候選 transition 不成立 |
| anomalous | 有異常但保留供 audit / debug |
| superseded | 已被後續 LogInstance 取代 |
| deprecated | 不再作為正式來源，但保留歷史追溯 |

---

## 6. Bagua Endpoint

### 6.1 BaguaEndpoint contract

```yaml
BaguaEndpoint:
  bagua_name: enum
  bagua_bits: string
  codebook_ref: CB-01
  codebook_entry_id: string | null
  confirmed: boolean
  source_observation_ref: string | null
  endpoint_role: lower | upper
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

BaguaEndpoint 必須可由 CB-01 查得。

---

### 6.2 lower_bagua

`lower_bagua` 是 LogInstance 的起點 Bagua。

合法來源：

```text
previous finalized LogInstance.upper_bagua
Episode start observation
confirmed RegimeObservation
manual audited annotation
validated upstream encoder output
```

---

### 6.3 upper_bagua

`upper_bagua` 是 LogInstance 的終點 Bagua。

`upper_bagua` 必須有 endpoint evidence。

禁止只靠下列資料決定 upper_bagua：

```text
CB-04 route candidate
SemanticHexagram
PredictionCandidate
Hypothetical rollout
EpisodeCode64
```

---

## 7. LogCodeRef

```yaml
LogCodeRef:
  log_code_id: string
  lower_bagua: enum
  upper_bagua: enum
  six_bit_code: string
  codebook_ref: CB-05
  resolved: boolean
```

例如：

```yaml
log_code_ref:
  log_code_id: LOG-21
  lower_bagua: 坎
  upper_bagua: 巽
  six_bit_code: "010110"
  codebook_ref: CB-05
  resolved: true
```

規則：

```text
log_code_ref 必須由 CB-05 查表取得。
不得手寫、猜測或由 SemanticHexagram 取代。
```

---

## 8. SemanticHexagramRef

```yaml
SemanticHexagramRef:
  semantic_hexagram_id: string
  bagua_pair: string
  codebook_ref: CB-07
  resolved: boolean
  usage: explanation_only
```

例如：

```yaml
semantic_hexagram_ref:
  semantic_hexagram_id: SEMHEX-21
  bagua_pair: 坎巽
  codebook_ref: CB-07
  resolved: true
  usage: explanation_only
```

注意：

```text
SemanticHexagram 只能作為語意說明。
它不能決定 endpoint evidence。
它不能決定 Log boundary。
```

---

## 9. Source Observation Refs

```yaml
source_observation_refs:
  lower_observation_ref: RO-000001 | null
  upper_observation_ref: RO-000002 | null
  intermediate_observation_refs:
    - RO-000001-A
    - RO-000001-B
```

來源必須引用 SCHEMA-01 的 `RegimeObservation`。

一筆 finalized LogInstance 至少應能追溯：

```text
lower observation evidence
upper observation / endpoint evidence
```

---

## 10. ExternalTransition

`external_transition` 是 Log pair 的正式外部狀態轉換。

它回答：

```text
lower_bagua external state 如何變成 upper_bagua external state？
```

### 10.1 Contract

```yaml
ExternalTransition:
  from_bagua: enum
  to_bagua: enum
  from_external_state:
    water: 過水 | 缺水
    fire: 過火 | 缺火
    wood: 過木 | 缺木
  to_external_state:
    water: 過水 | 缺水
    fire: 過火 | 缺火
    wood: 過木 | 缺木
  changed_axes:
    - 水 | 火 | 木
  unchanged_axes:
    - 水 | 火 | 木
  derived_from_CB01: boolean
```

### 10.2 Example: 坎 -> 巽

```yaml
external_transition:
  from_bagua: 坎
  to_bagua: 巽
  from_external_state:
    water: 缺水
    fire: 過火
    wood: 缺木
  to_external_state:
    water: 過水
    fire: 過火
    wood: 缺木
  changed_axes:
    - 水
  unchanged_axes:
    - 火
    - 木
  derived_from_CB01: true
```

這才是：

```text
坎 -> 巽 的 Log pair external_transition
```

不是 CB-04 的 `坎 + 防守 route_path`。

---

## 11. BasinRouteEvidence

`basin_route_evidence` 是 CB-04 v2.2 的 route_path / route candidate reference。

它代表：

```text
某個 Bagua + Internal Mode 的 basin internal route evidence
```

它不代表：

```text
Log pair external_transition
```

### 11.1 Contract

```yaml
BasinRouteEvidence:
  lower_basin: BasinRouteRef | null
  upper_basin: BasinRouteRef | null
  route_evidence_usage: enum
  evidence_is_boundary_decider: false
```

### 11.2 BasinRouteRef

```yaml
BasinRouteRef:
  bagua: enum
  position: lower | upper
  internal_mode: enum
  internal_mode_source: CB-03
  route_id: string | null
  route_source: CB-04
  stability_class: enum | null
  route_path:
    - AtomicFiveElementState
  route_match_state: enum
  route_match_score: float | null
```

合法 `route_match_state`：

```text
not_checked
exact
partial
none
anomalous
not_applicable
```

合法 `route_evidence_usage`：

```text
debug_reference
audit_reference
route_similarity
lower_basin_internal_route_evidence
upper_basin_internal_route_evidence
not_applicable
```

---

### 11.3 Example: 坎 lower basin + 防守 route evidence

```yaml
basin_route_evidence:
  lower_basin:
    bagua: 坎
    position: lower
    internal_mode: 防守
    internal_mode_source: CB-03
    route_id: RT-坎-防守-01
    route_source: CB-04
    stability_class: 穩定
    route_path:
      - 缺水
      - 缺木
      - 過土
      - 缺水
      - 過火
      - 缺金
      - 缺水
    route_match_state: exact
    route_match_score: 1.0
  upper_basin: null
  route_evidence_usage: lower_basin_internal_route_evidence
  evidence_is_boundary_decider: false
```

這表示：

```text
坎這個 lower basin 在防守模式下的內部 route evidence
```

它不表示：

```text
坎 -> 巽 external_transition
```

---

## 12. ObservedAtomicRoute

`observed_atomic_route` 是觀測或除錯中記錄到的 Atomic Five-Element State 序列。

它可以用 CB-04 v2.2 檢查合法性。

### 12.1 Contract

```yaml
ObservedAtomicRoute:
  atomic_states:
    - AtomicFiveElementState
  edge_check_results:
    - AtomicEdgeCheck
  all_edges_legal_by_CB04: boolean | null
  route_candidate_match: enum
  route_candidate_refs:
    - string
  anomaly_notes: string | null
```

### 12.2 AtomicFiveElementState

合法值：

```text
過水
缺水
過火
缺火
過木
缺木
過土
缺土
過金
缺金
```

### 12.3 AtomicEdgeCheck

```yaml
AtomicEdgeCheck:
  from_state: AtomicFiveElementState
  to_state: AtomicFiveElementState
  legal_by_CB04: boolean
  edge_ref: string | null
```

注意：

```text
observed_atomic_route 可以成為 route evidence。
但 observed_atomic_route 不能直接 finalized Log boundary。
```

---

## 13. EndpointEvidence

`endpoint_evidence` 用來證明 lower_bagua 與 upper_bagua 真的成立。

### 13.1 Contract

```yaml
EndpointEvidence:
  confirmed: boolean
  lower_endpoint_evidence:
    evidence_type: enum
    evidence_ref: string | null
    confirmed: boolean
  upper_endpoint_evidence:
    evidence_type: enum
    evidence_ref: string | null
    confirmed: boolean
  endpoint_confirmation_method: string | null
  endpoint_notes: string | null
```

合法 evidence_type：

```text
RegimeObservation
BasinTransitionDetector
validated_endpoint_marker
manual_audited_annotation
sequence_consistency_proof
not_available
```

非法 endpoint evidence：

```text
SemanticHexagram alone
CB-04 route candidate alone
EpisodeCode64 alone
PredictionCandidate alone
Hypothetical rollout alone
```

---

## 14. TransitionValidation

`transition_validation` 是 LogInstance 的檢查結果。

### 14.1 Contract

```yaml
TransitionValidation:
  log_code_resolved: boolean
  endpoint_evidence_confirmed: boolean
  external_transition_consistent: boolean
  observed_atomic_route_checked_by_CB04: boolean | null
  observed_atomic_route_all_edges_legal: boolean | null
  basin_route_evidence_attached: boolean
  basin_route_evidence_valid_by_CB04: boolean | null
  route_evidence_is_boundary_decider: false
  semantic_hexagram_is_boundary_decider: false
  micro_cycle_is_boundary_decider: false
  validation_summary: string | null
```

以下欄位必須固定為 false：

```text
route_evidence_is_boundary_decider
semantic_hexagram_is_boundary_decider
micro_cycle_is_boundary_decider
```

原因：

```text
CB-04 route evidence、CB-07 semantic explanation、micro-cycle 都不能直接決定 Log boundary。
```

---

## 15. MicroCycleFlags

```yaml
MicroCycleFlags:
  intra_path_micro_cycle_detected: boolean
  micro_cycle_states:
    - AtomicFiveElementState
  treated_as_log_boundary: false
  treated_as_self_transition: false
  notes: string | null
```

若 observed_atomic_route 或 basin_route_evidence 中出現小循環，例如：

```text
缺水 -> 過火 -> 過土 -> 缺水
```

只能標記：

```text
intra_path_micro_cycle_detected = true
```

不得直接推出：

```text
坎 -> 坎
```

除非 lower_bagua 與 upper_bagua 都經 endpoint evidence 確認為坎，且 CB-05 resolve 出 self-transition LogCode。

---

## 16. Validation

```yaml
validation:
  lower_bagua_valid_by_CB01: boolean
  upper_bagua_valid_by_CB01: boolean
  log_code_resolved_by_CB05: boolean
  semantic_hexagram_resolved_by_CB07: boolean | null
  external_transition_consistent: boolean
  route_evidence_separated: boolean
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

最低檢查：

```text
lower_bagua exists and valid by CB-01
upper_bagua exists and valid by CB-01
log_code_ref resolved by CB-05
external_transition derived from lower/upper Bagua via CB-01
basin_route_evidence not treated as external_transition
endpoint_evidence checked
no Episode fields present
```

---

## 17. Audit

```yaml
audit:
  created_at: datetime
  created_by: string | null
  finalized_at: datetime | null
  finalized_by: string | null
  superseded_by: string | null
  deprecated_reason: string | null
  codebook_versions:
    CB-INDEX: v2.2
    CB-01: v2.0
    CB-03: v2.0
    CB-04: v2.2
    CB-05: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-01: v1.0
    SCHEMA-02: v1.0
```

若 LogInstance 後續被修正、降級、superseded 或 deprecated，必須新增 audit record，不得無痕修改。

---

## 18. Forbidden Fields

LogInstance 不得包含：

```text
episode_code_ref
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
LogInstance 是 directed transition occurrence。
EpisodeCode / LogSequence 屬於 EpisodeInstance。
Pattern / Impression 屬於高階記憶。
```

---

## 19. Relationship to RegimeObservation

合法流程：

```text
RegimeObservation sequence
  -> Log boundary detector
    -> LogInstance candidate / pending / finalized
```

LogInstance 可以引用：

```text
lower_observation_ref
upper_observation_ref
intermediate_observation_refs
```

但單一 RegimeObservation 不得直接變成 finalized LogInstance。

---

## 20. Relationship to EpisodeInstance

LogInstance 可以進入 EpisodeInstance 的 LogSequence，但條件是：

```text
log_state = finalized
```

EpisodeInstance 必須保留 LogInstance refs。

禁止：

```text
用 LOG-xx 取代 LogInstance
用 EpisodeCode64 反推 LogSequence
```

---

## 21. Example: 坎 -> 巽 LogInstance

```yaml
schema_id: SCHEMA-02
schema_version: v1.0
log_instance_id: LOGI-000001
log_state: finalized
timestamp_start: "2026-07-14T10:30:00+08:00"
timestamp_end: "2026-07-14T10:31:00+08:00"
sequence_index: 1
agent_id: AGENT-001
source_ref: LOG-BUILDER-RUN-000001

lower_bagua:
  bagua_name: 坎
  bagua_bits: "010"
  codebook_ref: CB-01
  codebook_entry_id: BG-03
  confirmed: true
  source_observation_ref: RO-000001
  endpoint_role: lower

upper_bagua:
  bagua_name: 巽
  bagua_bits: "110"
  codebook_ref: CB-01
  codebook_entry_id: BG-05
  confirmed: true
  source_observation_ref: RO-000002
  endpoint_role: upper

log_code_ref:
  log_code_id: LOG-21
  lower_bagua: 坎
  upper_bagua: 巽
  six_bit_code: "010110"
  codebook_ref: CB-05
  resolved: true

semantic_hexagram_ref:
  semantic_hexagram_id: SEMHEX-21
  bagua_pair: 坎巽
  codebook_ref: CB-07
  resolved: true
  usage: explanation_only

source_observation_refs:
  lower_observation_ref: RO-000001
  upper_observation_ref: RO-000002
  intermediate_observation_refs: []

external_transition:
  from_bagua: 坎
  to_bagua: 巽
  from_external_state:
    water: 缺水
    fire: 過火
    wood: 缺木
  to_external_state:
    water: 過水
    fire: 過火
    wood: 缺木
  changed_axes:
    - 水
  unchanged_axes:
    - 火
    - 木
  derived_from_CB01: true

basin_route_evidence:
  lower_basin:
    bagua: 坎
    position: lower
    internal_mode: 防守
    internal_mode_source: CB-03
    route_id: RT-坎-防守-01
    route_source: CB-04
    stability_class: 穩定
    route_path:
      - 缺水
      - 缺木
      - 過土
      - 缺水
      - 過火
      - 缺金
      - 缺水
    route_match_state: exact
    route_match_score: 1.0
  upper_basin:
    bagua: 巽
    position: upper
    internal_mode: 專家
    internal_mode_source: CB-03
    route_id: RT-巽-專家-01
    route_source: CB-04
    stability_class: 不穩定兩次
    route_path:
      - 過水
      - 缺火
      - 過金
      - 缺木
      - 過土
      - 缺水
      - 過火
      - 過土
      - 過金
      - 過水
    route_match_state: partial
    route_match_score: 0.65
  route_evidence_usage: audit_reference
  evidence_is_boundary_decider: false

observed_atomic_route: null

endpoint_evidence:
  confirmed: true
  lower_endpoint_evidence:
    evidence_type: RegimeObservation
    evidence_ref: RO-000001
    confirmed: true
  upper_endpoint_evidence:
    evidence_type: RegimeObservation
    evidence_ref: RO-000002
    confirmed: true
  endpoint_confirmation_method: observation_sequence
  endpoint_notes: null

transition_validation:
  log_code_resolved: true
  endpoint_evidence_confirmed: true
  external_transition_consistent: true
  observed_atomic_route_checked_by_CB04: null
  observed_atomic_route_all_edges_legal: null
  basin_route_evidence_attached: true
  basin_route_evidence_valid_by_CB04: true
  route_evidence_is_boundary_decider: false
  semantic_hexagram_is_boundary_decider: false
  micro_cycle_is_boundary_decider: false
  validation_summary: "LOG-21 坎巽 finalized; route evidence attached as audit reference only."

micro_cycle_flags:
  intra_path_micro_cycle_detected: false
  micro_cycle_states: []
  treated_as_log_boundary: false
  treated_as_self_transition: false
  notes: null

validation:
  lower_bagua_valid_by_CB01: true
  upper_bagua_valid_by_CB01: true
  log_code_resolved_by_CB05: true
  semantic_hexagram_resolved_by_CB07: true
  external_transition_consistent: true
  route_evidence_separated: true
  no_episode_fields_present: true
  validation_state: valid
  validation_notes: null

audit:
  created_at: "2026-07-14T10:31:01+08:00"
  created_by: LogEpisodeBuilder
  finalized_at: "2026-07-14T10:31:02+08:00"
  finalized_by: LogEpisodeBuilder
  superseded_by: null
  deprecated_reason: null
  codebook_versions:
    CB-INDEX: v2.2
    CB-01: v2.0
    CB-03: v2.0
    CB-04: v2.2
    CB-05: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-01: v1.0
    SCHEMA-02: v1.0
```

---

## 22. Minimal JSON-Like Contract

```json
{
  "schema_id": "SCHEMA-02",
  "schema_version": "v1.0",
  "log_instance_id": "LOGI-000001",
  "log_state": "finalized",
  "lower_bagua": {
    "bagua_name": "坎",
    "bagua_bits": "010",
    "codebook_ref": "CB-01",
    "confirmed": true,
    "source_observation_ref": "RO-000001",
    "endpoint_role": "lower"
  },
  "upper_bagua": {
    "bagua_name": "巽",
    "bagua_bits": "110",
    "codebook_ref": "CB-01",
    "confirmed": true,
    "source_observation_ref": "RO-000002",
    "endpoint_role": "upper"
  },
  "log_code_ref": {
    "log_code_id": "LOG-21",
    "lower_bagua": "坎",
    "upper_bagua": "巽",
    "six_bit_code": "010110",
    "codebook_ref": "CB-05",
    "resolved": true
  },
  "external_transition": {
    "from_bagua": "坎",
    "to_bagua": "巽",
    "from_external_state": {
      "water": "缺水",
      "fire": "過火",
      "wood": "缺木"
    },
    "to_external_state": {
      "water": "過水",
      "fire": "過火",
      "wood": "缺木"
    },
    "changed_axes": ["水"],
    "unchanged_axes": ["火", "木"],
    "derived_from_CB01": true
  },
  "basin_route_evidence": {
    "lower_basin": {
      "bagua": "坎",
      "position": "lower",
      "internal_mode": "防守",
      "route_id": "RT-坎-防守-01",
      "route_source": "CB-04",
      "stability_class": "穩定",
      "route_path": ["缺水", "缺木", "過土", "缺水", "過火", "缺金", "缺水"],
      "route_match_state": "exact"
    },
    "upper_basin": null,
    "route_evidence_usage": "audit_reference",
    "evidence_is_boundary_decider": false
  },
  "observed_atomic_route": null,
  "endpoint_evidence": {
    "confirmed": true
  },
  "transition_validation": {
    "log_code_resolved": true,
    "endpoint_evidence_confirmed": true,
    "external_transition_consistent": true,
    "basin_route_evidence_attached": true,
    "route_evidence_is_boundary_decider": false,
    "semantic_hexagram_is_boundary_decider": false,
    "micro_cycle_is_boundary_decider": false
  },
  "validation": {
    "lower_bagua_valid_by_CB01": true,
    "upper_bagua_valid_by_CB01": true,
    "log_code_resolved_by_CB05": true,
    "external_transition_consistent": true,
    "route_evidence_separated": true,
    "no_episode_fields_present": true,
    "validation_state": "valid"
  }
}
```

---

## 23. Validation Checklist

每筆 finalized LogInstance 至少檢查：

```text
1. schema_id == SCHEMA-02
2. log_instance_id exists
3. log_state in allowed enum
4. lower_bagua valid by CB-01
5. upper_bagua valid by CB-01
6. lower_bagua.confirmed == true
7. upper_bagua.confirmed == true
8. log_code_ref resolved by CB-05
9. log_code_ref.lower_bagua == lower_bagua.bagua_name
10. log_code_ref.upper_bagua == upper_bagua.bagua_name
11. external_transition derived from CB-01 lower/upper external states
12. endpoint_evidence.confirmed == true
13. basin_route_evidence is separated from external_transition
14. if observed_atomic_route exists, each atomic edge checked by CB-04 v2.2
15. route_evidence_is_boundary_decider == false
16. semantic_hexagram_is_boundary_decider == false
17. micro_cycle_is_boundary_decider == false
18. no_episode_fields_present == true
19. audit.codebook_versions exists
20. audit.constitution_versions exists
21. audit.schema_versions exists
```

---

## 24. Machine-Readable Schema Summary

```yaml
SCHEMA-02:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  object_type: LogInstance
  authority_level: data_contract

  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-01 v2.0
      - CB-03 v2.0
      - CB-04 v2.2
      - CB-05 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-01 v1.0

  required_fields:
    - schema_id
    - schema_version
    - log_instance_id
    - log_state
    - lower_bagua
    - upper_bagua
    - log_code_ref
    - source_observation_refs
    - external_transition
    - endpoint_evidence
    - transition_validation
    - micro_cycle_flags
    - validation
    - audit

  optional_fields:
    - semantic_hexagram_ref
    - basin_route_evidence
    - observed_atomic_route

  forbidden_fields:
    - episode_code_ref
    - log_sequence
    - episode_start_bagua
    - episode_end_bagua
    - pattern_id
    - impression_id

  immutable_rules:
    - log_instance_is_occurrence_not_logcode_type
    - external_transition_must_be_separated_from_basin_route_evidence
    - cb04_route_path_must_not_be_treated_as_log_pair_external_transition
    - endpoint_evidence_required_for_finalized_log
    - logcode_must_be_resolved_by_CB05
    - semantic_hexagram_is_explanation_only
    - route_evidence_is_not_boundary_decider
    - micro_cycle_is_not_boundary_decider
    - finalized_log_can_enter_episode_logsequence
```

---

## 25. Quick Check

LogInstance 是：

```text
lower_bagua -> upper_bagua 的一次 transition occurrence
```

不是：

```text
LogCode64 type
Episode
Pattern
Impression
```

最重要的欄位分工：

```text
external_transition = 坎 -> 巽 的外部狀態轉換
basin_route_evidence = 坎 + 防守 的 basin 內部 route evidence
observed_atomic_route = 實際觀測到的 atomic route
transition_validation = 檢查結果
```

最重要的禁止規則：

```text
CB-04 route_path 不得被直接視為 Log pair external_transition。
```
