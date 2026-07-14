# SCHEMA-08 PredictionCandidate / SimulationTrace / PredictionErrorRecord Schema

```text
Document Type: Schema
Schema ID: SCHEMA-08
Name: PredictionCandidate / SimulationTrace / PredictionErrorRecord Schema
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Data Contract
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0
  - CONST-06 Prediction-Simulation Constitution v2.1

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 定義 PredictionCandidate / SimulationTrace / PredictionErrorRecord 的資料格式
  - 固定 Prediction / Simulation 只能產生 hypothetical data，不得直接寫入 finalized Memory
  - 固定 simulated_external_transition 與 simulated_basin_route_evidence 必須分離
  - 固定 PredictionErrorRecord 只能觸發 LearningCandidate，不得直接產生 MutationRecord
  - 固定 Prediction / Simulation 可讀取 Retrieval / Impression / Pattern 作為 context，但不得修改它們
  - 固定 Prediction / Simulation 結果必須保留 trace 與 validation
```

---

## 1. Purpose

SCHEMA-08 定義 Prediction / Simulation 系統的三個核心資料物件：

```text
PredictionCandidate
SimulationTrace
PredictionErrorRecord
```

它們分別表示：

```text
PredictionCandidate = 對未來或未觀測狀態的候選預測
SimulationTrace = 產生預測的模擬過程紀錄
PredictionErrorRecord = 預測與實際觀測之間的誤差紀錄
```

SCHEMA-08 的核心定位是：

```text
hypothetical reasoning and error capture
```

它不是正式 Memory 寫入格式。

Prediction / Simulation 可以產生：

```text
HypotheticalEpisode
SimulatedLogSequence
PredictionCandidate
PredictionErrorRecord
LearningCandidate
```

但不得直接產生：

```text
finalized LogInstance
finalized EpisodeInstance
approved Pattern
consolidated Impression
MutationRecord
```

---

## 2. Authority and Dependencies

SCHEMA-08 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
CONST-05 Learning-Mutation Constitution v2.1
CONST-06 Prediction-Simulation Constitution v2.1
CONST-INDEX Constitution Registry Manifest v2.1
```

SCHEMA-08 必須引用：

```text
CB-INDEX v2.2
CB-04 Route Candidate / Cycle Path Codebook v2.2
CB-05 LogCode64 Codebook v2.0
CB-06 EpisodeCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-01 RegimeObservation Schema v1.0
SCHEMA-02 LogInstance Schema v1.0
SCHEMA-03 EpisodeInstance Schema v1.0
SCHEMA-04 Pattern Schema v1.0
SCHEMA-05 Impression Schema v1.0
SCHEMA-06 Retrieval Query / Result / Trace Schema v1.0
SCHEMA-07 LearningCandidate / MutationRecord / AuditRecord Schema v1.0
```

SCHEMA-08 不定義正式 mutation。  
正式 mutation 只能由 SCHEMA-07 的 approved LearningCandidate 與 MutationRecord 處理。

---

## 3. Core Objects

SCHEMA-08 包含三個主要 object：

```yaml
PredictionCandidate:
  schema_id: SCHEMA-08
  schema_version: v1.0
  prediction_candidate_id: string
  prediction_state: enum
  prediction_kind: enum

  requester:
    agent_id: string | null
    requester_type: enum | string
    request_context_ref: string | null

  prediction_context:
    context_source_refs: list[ContextSourceRef]
    retrieval_query_ref: string | null
    retrieval_result_ref: string | null
    impression_refs: list[string]
    pattern_refs: list[string]
    episode_refs: list[string]
    log_refs: list[string]

  predicted_structure:
    predicted_episode:
      predicted_episode_id: string | null
      predicted_episode_code_ref: EpisodeCodeRef | null
      predicted_log_sequence: list[PredictedLogItem]
      predicted_semantic_refs: list[string]
    predicted_regime:
      predicted_external_bagua: string | null
      predicted_internal_sixiang: string | null
      predicted_time_horizon: TimeHorizon | null

  simulation_refs:
    simulation_trace_ref: string | null
    simulation_run_id: string | null

  validation:
    hypothetical_flag: true
    not_finalized_memory: true
    no_direct_memory_write: true
    prediction_code_refs_valid: boolean
    simulated_evidence_boundary_preserved: boolean
    validation_state: enum
    validation_notes: string | null

  outcome_tracking:
    actual_observation_ref: string | null
    prediction_error_ref: string | null
    outcome_state: enum

  audit:
    created_at: datetime
    created_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap

SimulationTrace:
  schema_id: SCHEMA-08
  schema_version: v1.0
  simulation_trace_id: string
  simulation_state: enum
  simulation_kind: enum

  input_context:
    prediction_candidate_ref: string | null
    retrieval_result_refs: list[string]
    memory_context_refs: list[string]
    initial_regime_observation_ref: string | null

  simulated_path:
    simulated_log_sequence: list[SimulatedLogItem]
    simulated_episode_code_ref: EpisodeCodeRef | null
    simulated_external_transition_sequence: list[SimulatedExternalTransition]
    simulated_basin_route_evidence_sequence: list[SimulatedBasinRouteEvidence]
    simulated_observed_atomic_route_sequence: list[SimulatedObservedAtomicRoute]

  simulation_validation:
    log_code_refs_valid_by_CB05: boolean
    episode_code_ref_valid_by_CB06: boolean
    route_refs_checked_by_CB04: boolean
    simulated_external_transition_separated_from_basin_route_evidence: boolean
    route_evidence_is_boundary_decider: false
    semantic_hexagram_is_boundary_decider: false
    validation_state: enum
    validation_notes: string | null

  trace_steps:
    steps:
      - SimulationStep

  audit:
    created_at: datetime
    created_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap

PredictionErrorRecord:
  schema_id: SCHEMA-08
  schema_version: v1.0
  prediction_error_id: string
  error_state: enum
  error_kind: enum

  prediction_ref: string
  simulation_trace_ref: string | null
  actual_observation_refs: list[string]

  comparison:
    predicted_episode_code_ref: string | null
    actual_episode_code_ref: string | null
    predicted_log_sequence: list[string]
    actual_log_sequence: list[string]
    predicted_external_transition_summary: list[ExternalTransitionSummary]
    actual_external_transition_summary: list[ExternalTransitionSummary]
    predicted_basin_route_evidence_summary: list[BasinRouteEvidenceSummary]
    actual_basin_route_evidence_summary: list[BasinRouteEvidenceSummary]

  error_metrics:
    episode_code_match: boolean | null
    log_sequence_match_ratio: float | null
    external_transition_match_ratio: float | null
    basin_route_evidence_match_ratio: float | null
    semantic_match_ratio: float | null
    total_error_score: float | null

  learning_output:
    learning_candidate_allowed: boolean
    learning_candidate_ref: string | null
    mutation_record_created: false
    learning_reason: string | null

  validation:
    prediction_ref_exists: boolean
    actual_observation_exists: boolean
    error_comparison_traceable: boolean
    no_direct_memory_write: true
    no_direct_mutation_record: true
    transition_evidence_boundary_preserved: boolean
    validation_state: enum
    validation_notes: string | null

  audit:
    created_at: datetime
    created_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap
```

---

## 4. Required Fields

### 4.1 PredictionCandidate required fields

每一筆 PredictionCandidate 至少必須有：

```text
schema_id
schema_version
prediction_candidate_id
prediction_state
prediction_kind
requester
prediction_context
predicted_structure
validation
outcome_tracking
audit
```

---

### 4.2 SimulationTrace required fields

每一筆 SimulationTrace 至少必須有：

```text
schema_id
schema_version
simulation_trace_id
simulation_state
simulation_kind
input_context
simulated_path
simulation_validation
trace_steps
audit
```

---

### 4.3 PredictionErrorRecord required fields

每一筆 PredictionErrorRecord 至少必須有：

```text
schema_id
schema_version
prediction_error_id
error_state
error_kind
prediction_ref
actual_observation_refs
comparison
error_metrics
learning_output
validation
audit
```

---

## 5. PredictionCandidate

### 5.1 prediction_candidate_id

PredictionCandidate 的唯一 ID。

建議格式：

```text
PC-00000001
PC-YYYYMMDD-000001
```

不得使用：

```text
LOG-xx
EP-xx
PAT-xx
IMP-xx
MUT-xx
```

---

### 5.2 prediction_state

合法值：

```text
created
simulated
awaiting_observation
matched
mismatched
expired
rejected
anomalous
```

---

### 5.3 prediction_kind

合法值：

```text
next_bagua_prediction
next_log_prediction
episode_prediction
log_sequence_prediction
impression_guided_prediction
retrieval_guided_prediction
dreamer_rollout
rssm_rollout
hybrid
```

---

### 5.4 requester

```yaml
requester:
  agent_id: string | null
  requester_type: agent | dreamer | rssm | system | human | debug
  request_context_ref: string | null
```

若 requester 是 Dreamer / RSSM，仍然必須遵守：

```text
Prediction / Simulation 不得直接寫入 Memory。
```

---

## 6. Prediction Context

```yaml
prediction_context:
  context_source_refs:
    - object_type: enum
      object_ref: string
      role: enum
  retrieval_query_ref: string | null
  retrieval_result_ref: string | null
  impression_refs: list[string]
  pattern_refs: list[string]
  episode_refs: list[string]
  log_refs: list[string]
```

Prediction 可以讀取 context，但不得修改 context source。

合法 context：

```text
consolidated Impression
approved Pattern
finalized EpisodeInstance
finalized LogInstance evidence
RetrievalResult
RetrievalTrace
```

禁止：

```text
Prediction 修改 Impression / Pattern / Episode / Log
```

---

## 7. Predicted Structure

### 7.1 predicted_episode

```yaml
predicted_episode:
  predicted_episode_id: string | null
  predicted_episode_code_ref: EpisodeCodeRef | null
  predicted_log_sequence: list[PredictedLogItem]
  predicted_semantic_refs: list[string]
```

`predicted_episode_code_ref` 必須引用 CB-06，但它是 hypothetical。

它不得被當成 finalized EpisodeCode。

---

### 7.2 PredictedLogItem

```yaml
PredictedLogItem:
  sequence_no: integer
  predicted_log_code_ref: string
  lower_bagua: string
  upper_bagua: string
  simulated_external_transition: SimulatedExternalTransition
  simulated_basin_route_evidence: SimulatedBasinRouteEvidence | null
  simulated_observed_atomic_route: SimulatedObservedAtomicRoute | null
  semantic_hexagram_ref: string | null
  prediction_confidence: float | null
```

`predicted_log_code_ref` 必須引用 CB-05。

但 PredictedLogItem 不是 finalized LogInstance。

---

### 7.3 simulated_external_transition

```yaml
SimulatedExternalTransition:
  from_bagua: string
  to_bagua: string
  from_external_state: list[string]
  to_external_state: list[string]
  changed_axes: list[string]
  source: simulated
```

用途：

```text
表示模擬中的 Log pair 外部狀態轉換。
```

例如：

```text
坎 -> 巽
缺水過火缺木 -> 過水過火缺木
changed_axes = [水]
```

---

### 7.4 simulated_basin_route_evidence

```yaml
SimulatedBasinRouteEvidence:
  bagua: string
  internal_mode: string | null
  route_source: CB-04
  route_path: list[string]
  usage: auxiliary_evidence
  source: simulated
```

用途：

```text
表示模擬中使用或推估的 CB-04 basin internal route evidence。
```

核心限制：

```text
simulated_basin_route_evidence 不得被當成 simulated_external_transition。
```

也就是：

```text
坎 + 防守 route_path
不等於
坎 -> 巽 external_transition
```

---

### 7.5 simulated_observed_atomic_route

```yaml
SimulatedObservedAtomicRoute:
  route_path: list[string]
  legality_checked_by_CB04: boolean
  anomaly_detected: boolean
  source: simulated
```

這是模擬出的 atomic route，不是真實 observation。

不得作為 finalized Log 的 endpoint evidence。

---

## 8. SimulationTrace

### 8.1 simulation_trace_id

SimulationTrace 的唯一 ID。

建議格式：

```text
ST-00000001
ST-YYYYMMDD-000001
```

---

### 8.2 simulation_state

合法值：

```text
created
running
completed
failed
anomalous
discarded
```

---

### 8.3 simulation_kind

合法值：

```text
dreamer_rollout
rssm_rollout
memory_guided_rollout
retrieval_guided_rollout
manual_debug
hybrid
```

---

### 8.4 simulated_log_sequence

```yaml
simulated_log_sequence:
  - sequence_no: 1
    simulated_log_code_ref: LOG-21
    lower_bagua: 坎
    upper_bagua: 巽
  - sequence_no: 2
    simulated_log_code_ref: LOG-33
    lower_bagua: 巽
    upper_bagua: 乾
```

SimulatedLogSequence 必須檢查 continuity：

```text
log_i.upper_bagua == log_{i+1}.lower_bagua
```

但即使連續，也仍然是 simulated，不是 finalized Episode。

---

### 8.5 simulated_episode_code_ref

例如：

```yaml
simulated_episode_code_ref:
  episode_code_id: EP-17
  start_bagua: 坎
  end_bagua: 乾
  codebook_ref: CB-06
```

它必須由：

```text
first_simulated_log.lower_bagua + last_simulated_log.upper_bagua
```

推出。

不得先決定 EP-code 再倒推 simulated LogSequence。

---

## 9. Simulation Validation

```yaml
simulation_validation:
  log_code_refs_valid_by_CB05: boolean
  episode_code_ref_valid_by_CB06: boolean
  route_refs_checked_by_CB04: boolean
  simulated_external_transition_separated_from_basin_route_evidence: boolean
  route_evidence_is_boundary_decider: false
  semantic_hexagram_is_boundary_decider: false
  validation_state: unchecked | valid | invalid | anomalous
  validation_notes: string | null
```

固定要求：

```text
route_evidence_is_boundary_decider = false
semantic_hexagram_is_boundary_decider = false
simulated_external_transition_separated_from_basin_route_evidence = true
```

---

## 10. SimulationStep

```yaml
SimulationStep:
  step_no: integer
  step_kind: enum
  input_ref: string | null
  output_ref: string | null
  selected_action: string | null
  selected_log_code_ref: string | null
  selected_episode_code_ref: string | null
  confidence: float | null
  notes: string | null
```

合法 step_kind：

```text
context_load
retrieval_call
impression_read
pattern_read
rollout_step
log_prediction
episode_prediction
route_evidence_lookup
semantic_annotation
validation_step
```

---

## 11. PredictionErrorRecord

PredictionErrorRecord 用來比較：

```text
PredictionCandidate / SimulationTrace
vs
Actual Observation / Actual Episode / Actual Log
```

它只能記錄誤差與產生 LearningCandidate。

它不得直接修改 Memory。

---

### 11.1 prediction_error_id

PredictionErrorRecord 的唯一 ID。

建議格式：

```text
PE-00000001
PE-YYYYMMDD-000001
```

---

### 11.2 error_state

合法值：

```text
created
evaluated
learning_candidate_created
ignored
resolved
anomalous
```

---

### 11.3 error_kind

合法值：

```text
episode_code_mismatch
log_sequence_mismatch
external_transition_mismatch
basin_route_evidence_mismatch
semantic_mismatch
timing_mismatch
confidence_miscalibration
hybrid
```

---

## 12. Comparison

```yaml
comparison:
  predicted_episode_code_ref: string | null
  actual_episode_code_ref: string | null
  predicted_log_sequence: list[string]
  actual_log_sequence: list[string]
  predicted_external_transition_summary: list[ExternalTransitionSummary]
  actual_external_transition_summary: list[ExternalTransitionSummary]
  predicted_basin_route_evidence_summary: list[BasinRouteEvidenceSummary]
  actual_basin_route_evidence_summary: list[BasinRouteEvidenceSummary]
```

### 12.1 Comparison boundary rule

PredictionErrorRecord 必須分開比較：

```text
predicted_external_transition_summary
actual_external_transition_summary
```

以及：

```text
predicted_basin_route_evidence_summary
actual_basin_route_evidence_summary
```

禁止把 route mismatch 寫成 transition mismatch。

---

## 13. Error Metrics

```yaml
error_metrics:
  episode_code_match: boolean | null
  log_sequence_match_ratio: float | null
  external_transition_match_ratio: float | null
  basin_route_evidence_match_ratio: float | null
  semantic_match_ratio: float | null
  total_error_score: float | null
```

所有 ratio 建議範圍：

```text
0.0 <= ratio <= 1.0
```

total_error_score 的方向必須在 implementation 中固定：

```text
越高代表越錯
```

或：

```text
越高代表越接近
```

不得混用。

---

## 14. Learning Output

```yaml
learning_output:
  learning_candidate_allowed: boolean
  learning_candidate_ref: string | null
  mutation_record_created: false
  learning_reason: string | null
```

固定規則：

```text
mutation_record_created = false
```

PredictionErrorRecord 可以觸發：

```text
LearningCandidate
```

但不能直接產生：

```text
MutationRecord
```

正式流程：

```text
PredictionErrorRecord
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
```

---

## 15. Validation

### 15.1 PredictionCandidate validation

每筆 PredictionCandidate 至少檢查：

```text
1. hypothetical_flag = true
2. not_finalized_memory = true
3. no_direct_memory_write = true
4. predicted_log_code_ref 若存在，必須可由 CB-05 查得
5. predicted_episode_code_ref 若存在，必須可由 CB-06 查得
6. simulated_external_transition 與 simulated_basin_route_evidence 未混用
7. semantic_hexagram 只作為語意參照
```

---

### 15.2 SimulationTrace validation

每筆 SimulationTrace 至少檢查：

```text
1. simulated_log_sequence 若存在，必須符合 continuity 或標記 gap
2. simulated_episode_code_ref 由 first simulated lower + last simulated upper 推出
3. LOG-21 / LOG-33 等 LogCode 必須可由 CB-05 查得
4. EP-17 等 EpisodeCode 必須可由 CB-06 查得
5. route refs 若存在，必須用 CB-04 v2.2 檢查
6. route_evidence_is_boundary_decider = false
7. semantic_hexagram_is_boundary_decider = false
```

---

### 15.3 PredictionErrorRecord validation

每筆 PredictionErrorRecord 至少檢查：

```text
1. prediction_ref exists
2. actual_observation_refs exists
3. comparison traceable
4. no_direct_memory_write = true
5. no_direct_mutation_record = true
6. transition_evidence_boundary_preserved = true
7. learning_candidate_ref 若存在，必須指向 SCHEMA-07 LearningCandidate
8. mutation_record_created = false
```

---

## 16. Forbidden Fields / Forbidden Behavior

SCHEMA-08 禁止：

```text
1. PredictionCandidate 直接建立 finalized LogInstance。
2. PredictionCandidate 直接建立 finalized EpisodeInstance。
3. SimulationTrace 直接建立 approved Pattern。
4. SimulationTrace 直接建立 consolidated Impression。
5. PredictionErrorRecord 直接建立 MutationRecord。
6. PredictionErrorRecord 直接修改 Memory。
7. simulated_basin_route_evidence 被當成 simulated_external_transition。
8. simulated_observed_atomic_route 被當成真實 observation evidence。
9. 先決定 simulated EpisodeCode，再倒推 simulated LogSequence。
10. 用 SemanticHexagram 決定 boundary。
11. 不保留 SimulationTrace。
12. 不經 Learning Gate 就依 prediction error 修正 Memory。
```

---

## 17. Relationship to Retrieval

Prediction / Simulation 可以呼叫 Retrieval。

合法流程：

```text
Prediction / Simulation
  -> RetrievalQuery
    -> RetrievalResult
      -> PredictionCandidate / SimulationTrace context
```

RetrievalResult 仍然是 read-only。

Prediction / Simulation 不得利用 RetrievalResult 直接寫入 Memory。

---

## 18. Relationship to Learning / Mutation

PredictionErrorRecord 可以產生 LearningCandidate。

合法流程：

```text
PredictionErrorRecord
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
```

非法流程：

```text
PredictionErrorRecord
  -> MutationRecord
```

---

## 19. Relationship to Log / Episode

Prediction / Simulation 可以建立：

```text
PredictedLogItem
SimulatedLogSequence
HypotheticalEpisode
```

但不得建立：

```text
finalized LogInstance
finalized EpisodeInstance
```

若實際觀測後要轉為正式 Log / Episode，必須重新經過：

```text
SCHEMA-01 RegimeObservation
SCHEMA-02 LogInstance
SCHEMA-03 EpisodeInstance
CONST-02 v2.2 validation
```

---

## 20. Example: Simulated 坎 -> 巽 -> 乾 Prediction

```yaml
schema_id: SCHEMA-08
schema_version: v1.0
prediction_candidate_id: PC-000001
prediction_state: simulated
prediction_kind: episode_prediction

requester:
  agent_id: AGENT-001
  requester_type: dreamer
  request_context_ref: DREAMER-QUERY-000001

prediction_context:
  context_source_refs:
    - object_type: impression
      object_ref: IMP-000001
      role: memory_context
    - object_type: retrieval_result
      object_ref: RR-000001
      role: retrieval_context
  retrieval_query_ref: RQ-000001
  retrieval_result_ref: RR-000001
  impression_refs:
    - IMP-000001
  pattern_refs:
    - PAT-000001
  episode_refs:
    - EPI-000001
  log_refs:
    - LOGI-000001
    - LOGI-000002

predicted_structure:
  predicted_episode:
    predicted_episode_id: HYP-EPI-000001
    predicted_episode_code_ref:
      episode_code_id: EP-17
      start_bagua: 坎
      end_bagua: 乾
      codebook_ref: CB-06
    predicted_log_sequence:
      - sequence_no: 1
        predicted_log_code_ref: LOG-21
        lower_bagua: 坎
        upper_bagua: 巽
        simulated_external_transition:
          from_bagua: 坎
          to_bagua: 巽
          from_external_state: [缺水, 過火, 缺木]
          to_external_state: [過水, 過火, 缺木]
          changed_axes: [水]
          source: simulated
        simulated_basin_route_evidence:
          bagua: 坎
          internal_mode: 防守
          route_source: CB-04
          route_path: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
          usage: auxiliary_evidence
          source: simulated
        simulated_observed_atomic_route: null
        semantic_hexagram_ref: SEMHEX-21
        prediction_confidence: 0.78

      - sequence_no: 2
        predicted_log_code_ref: LOG-33
        lower_bagua: 巽
        upper_bagua: 乾
        simulated_external_transition:
          from_bagua: 巽
          to_bagua: 乾
          from_external_state: [過水, 過火, 缺木]
          to_external_state: [過水, 過火, 過木]
          changed_axes: [木]
          source: simulated
        simulated_basin_route_evidence: null
        simulated_observed_atomic_route: null
        semantic_hexagram_ref: SEMHEX-33
        prediction_confidence: 0.74
    predicted_semantic_refs:
      - SEMHEX-21
      - SEMHEX-33

  predicted_regime:
    predicted_external_bagua: 乾
    predicted_internal_sixiang: 專家
    predicted_time_horizon:
      horizon_kind: next_episode
      horizon_value: 1
      horizon_unit: episode

simulation_refs:
  simulation_trace_ref: ST-000001
  simulation_run_id: SIMRUN-000001

validation:
  hypothetical_flag: true
  not_finalized_memory: true
  no_direct_memory_write: true
  prediction_code_refs_valid: true
  simulated_evidence_boundary_preserved: true
  validation_state: valid
  validation_notes: "simulated_external_transition and simulated_basin_route_evidence separated"

outcome_tracking:
  actual_observation_ref: null
  prediction_error_ref: null
  outcome_state: awaiting_observation

audit:
  created_at: "2026-07-14T11:30:00+08:00"
  created_by: DreamerRollout
  codebook_versions:
    CB-INDEX: v2.2
    CB-04: v2.2
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-03: v2.2
    CONST-04: v2.1
    CONST-05: v2.1
    CONST-06: v2.1
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-05: v1.0
    SCHEMA-06: v1.0
    SCHEMA-08: v1.0
```

---

## 21. Example: SimulationTrace

```yaml
schema_id: SCHEMA-08
schema_version: v1.0
simulation_trace_id: ST-000001
simulation_state: completed
simulation_kind: memory_guided_rollout

input_context:
  prediction_candidate_ref: PC-000001
  retrieval_result_refs:
    - RR-000001
  memory_context_refs:
    - IMP-000001
    - PAT-000001
  initial_regime_observation_ref: RO-000001

simulated_path:
  simulated_log_sequence:
    - sequence_no: 1
      simulated_log_code_ref: LOG-21
      lower_bagua: 坎
      upper_bagua: 巽
    - sequence_no: 2
      simulated_log_code_ref: LOG-33
      lower_bagua: 巽
      upper_bagua: 乾
  simulated_episode_code_ref:
    episode_code_id: EP-17
    start_bagua: 坎
    end_bagua: 乾
    codebook_ref: CB-06
  simulated_external_transition_sequence:
    - from_bagua: 坎
      to_bagua: 巽
      changed_axes: [水]
    - from_bagua: 巽
      to_bagua: 乾
      changed_axes: [木]
  simulated_basin_route_evidence_sequence:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04
      route_path: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
      usage: auxiliary_evidence
  simulated_observed_atomic_route_sequence: []

simulation_validation:
  log_code_refs_valid_by_CB05: true
  episode_code_ref_valid_by_CB06: true
  route_refs_checked_by_CB04: true
  simulated_external_transition_separated_from_basin_route_evidence: true
  route_evidence_is_boundary_decider: false
  semantic_hexagram_is_boundary_decider: false
  validation_state: valid
  validation_notes: null

trace_steps:
  steps:
    - step_no: 1
      step_kind: context_load
      input_ref: RR-000001
      output_ref: IMP-000001
      selected_action: load_memory_context
      selected_log_code_ref: null
      selected_episode_code_ref: null
      confidence: null
      notes: "Loaded retrieval context"
    - step_no: 2
      step_kind: log_prediction
      input_ref: IMP-000001
      output_ref: LOG-21
      selected_action: predict_next_log
      selected_log_code_ref: LOG-21
      selected_episode_code_ref: null
      confidence: 0.78
      notes: "Predicted 坎 -> 巽"
    - step_no: 3
      step_kind: episode_prediction
      input_ref: LOG-21,LOG-33
      output_ref: EP-17
      selected_action: derive_episode_code
      selected_log_code_ref: null
      selected_episode_code_ref: EP-17
      confidence: 0.74
      notes: "Derived simulated EP-17 from first lower and last upper"

audit:
  created_at: "2026-07-14T11:30:01+08:00"
  created_by: SimulationEngine
  codebook_versions:
    CB-INDEX: v2.2
    CB-04: v2.2
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-06: v2.1
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-06: v1.0
    SCHEMA-08: v1.0
```

---

## 22. Example: PredictionErrorRecord

```yaml
schema_id: SCHEMA-08
schema_version: v1.0
prediction_error_id: PE-000001
error_state: learning_candidate_created
error_kind: external_transition_mismatch

prediction_ref: PC-000001
simulation_trace_ref: ST-000001
actual_observation_refs:
  - EPI-000010
  - LOGI-000020
  - LOGI-000021

comparison:
  predicted_episode_code_ref: EP-17
  actual_episode_code_ref: EP-18
  predicted_log_sequence:
    - LOG-21
    - LOG-33
  actual_log_sequence:
    - LOG-21
    - LOG-34
  predicted_external_transition_summary:
    - from_bagua: 坎
      to_bagua: 巽
      changed_axes: [水]
    - from_bagua: 巽
      to_bagua: 乾
      changed_axes: [木]
  actual_external_transition_summary:
    - from_bagua: 坎
      to_bagua: 巽
      changed_axes: [水]
    - from_bagua: 巽
      to_bagua: 離
      changed_axes: [火, 木]
  predicted_basin_route_evidence_summary:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04
  actual_basin_route_evidence_summary:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04

error_metrics:
  episode_code_match: false
  log_sequence_match_ratio: 0.5
  external_transition_match_ratio: 0.5
  basin_route_evidence_match_ratio: 1.0
  semantic_match_ratio: 0.5
  total_error_score: 0.50

learning_output:
  learning_candidate_allowed: true
  learning_candidate_ref: LC-000010
  mutation_record_created: false
  learning_reason: "Prediction mismatch may indicate updated transition pattern."

validation:
  prediction_ref_exists: true
  actual_observation_exists: true
  error_comparison_traceable: true
  no_direct_memory_write: true
  no_direct_mutation_record: true
  transition_evidence_boundary_preserved: true
  validation_state: valid
  validation_notes: "external_transition mismatch and basin route match are recorded separately"

audit:
  created_at: "2026-07-14T11:40:00+08:00"
  created_by: PredictionEvaluator
  codebook_versions:
    CB-INDEX: v2.2
    CB-04: v2.2
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-05: v2.1
    CONST-06: v2.1
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-07: v1.0
    SCHEMA-08: v1.0
```

---

## 23. Minimal JSON-Like Contract

```json
{
  "schema_id": "SCHEMA-08",
  "schema_version": "v1.0",
  "prediction_candidate_id": "PC-000001",
  "prediction_state": "simulated",
  "prediction_kind": "episode_prediction",
  "prediction_context": {
    "retrieval_result_ref": "RR-000001",
    "impression_refs": ["IMP-000001"],
    "pattern_refs": ["PAT-000001"],
    "episode_refs": ["EPI-000001"],
    "log_refs": ["LOGI-000001", "LOGI-000002"]
  },
  "predicted_structure": {
    "predicted_episode": {
      "predicted_episode_id": "HYP-EPI-000001",
      "predicted_episode_code_ref": {
        "episode_code_id": "EP-17",
        "start_bagua": "坎",
        "end_bagua": "乾",
        "codebook_ref": "CB-06"
      },
      "predicted_log_sequence": [
        {
          "sequence_no": 1,
          "predicted_log_code_ref": "LOG-21",
          "lower_bagua": "坎",
          "upper_bagua": "巽"
        },
        {
          "sequence_no": 2,
          "predicted_log_code_ref": "LOG-33",
          "lower_bagua": "巽",
          "upper_bagua": "乾"
        }
      ]
    }
  },
  "validation": {
    "hypothetical_flag": true,
    "not_finalized_memory": true,
    "no_direct_memory_write": true,
    "prediction_code_refs_valid": true,
    "simulated_evidence_boundary_preserved": true,
    "validation_state": "valid"
  },
  "outcome_tracking": {
    "actual_observation_ref": null,
    "prediction_error_ref": null,
    "outcome_state": "awaiting_observation"
  }
}
```

---

## 24. Validation Checklist

每筆 PredictionCandidate 至少檢查：

```text
1. schema_id == SCHEMA-08
2. prediction_candidate_id exists
3. prediction_state in allowed enum
4. prediction_kind in allowed enum
5. hypothetical_flag = true
6. not_finalized_memory = true
7. no_direct_memory_write = true
8. predicted LogCode refs 可由 CB-05 查得
9. predicted EpisodeCode refs 可由 CB-06 查得
10. simulated_external_transition 與 simulated_basin_route_evidence 未混用
11. semantic_hexagram 只作語意參照
12. audit.codebook_versions exists
13. audit.constitution_versions exists
14. audit.schema_versions exists
```

每筆 SimulationTrace 至少檢查：

```text
1. simulation_trace_id exists
2. simulation_state in allowed enum
3. simulated_log_sequence continuity checked
4. simulated_episode_code_ref 由 first lower + last upper 推出
5. route refs checked by CB-04 v2.2
6. route_evidence_is_boundary_decider = false
7. semantic_hexagram_is_boundary_decider = false
8. trace_steps exists
```

每筆 PredictionErrorRecord 至少檢查：

```text
1. prediction_error_id exists
2. prediction_ref exists
3. actual_observation_refs exists
4. comparison traceable
5. no_direct_memory_write = true
6. no_direct_mutation_record = true
7. mutation_record_created = false
8. learning_candidate_ref 若存在，必須指向 SCHEMA-07 LearningCandidate
```

---

## 25. Machine-Readable Schema Summary

```yaml
SCHEMA-08:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  object_types:
    - PredictionCandidate
    - SimulationTrace
    - PredictionErrorRecord

  authority_level: data_contract

  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-03 v2.2
      - CONST-04 v2.1
      - CONST-05 v2.1
      - CONST-06 v2.1
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-04 v2.2
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-01 v1.0
      - SCHEMA-02 v1.0
      - SCHEMA-03 v1.0
      - SCHEMA-04 v1.0
      - SCHEMA-05 v1.0
      - SCHEMA-06 v1.0
      - SCHEMA-07 v1.0

  immutable_rules:
    - prediction_candidate_is_hypothetical
    - simulation_trace_is_hypothetical
    - prediction_must_not_finalize_log
    - prediction_must_not_finalize_episode
    - simulation_must_not_approve_pattern
    - simulation_must_not_consolidate_impression
    - prediction_error_must_not_create_mutation_record
    - prediction_error_may_create_learning_candidate_only
    - simulated_external_transition_must_be_separated_from_simulated_basin_route_evidence
    - simulated_basin_route_evidence_must_not_be_treated_as_external_transition
    - simulated_observed_atomic_route_is_not_real_observation_evidence
    - semantic_hexagram_is_meaning_reference_only
    - simulation_trace_required_for_rollout

  downstream_allowed_use:
    - planning_context
    - dreamer_rollout
    - rssm_rollout
    - prediction_error_capture
    - learning_candidate_source
    - audit_debug_source

  downstream_forbidden_use:
    - direct_memory_mutation
    - direct_mutation_record
    - direct_finalized_log
    - direct_finalized_episode
    - direct_approved_pattern
    - direct_consolidated_impression
```

---

## 26. Quick Check

PredictionCandidate 是：

```text
預測候選
```

SimulationTrace 是：

```text
模擬過程
```

PredictionErrorRecord 是：

```text
預測與實際觀測的誤差紀錄
```

它們都不是：

```text
finalized Memory
MutationRecord
approved Pattern
consolidated Impression
```

核心流程：

```text
Prediction / Simulation
  -> PredictionCandidate / SimulationTrace
    -> actual observation
      -> PredictionErrorRecord
        -> LearningCandidate
          -> Learning Gate
            -> MutationRecord
```

最重要的邊界：

```text
simulated_external_transition
不等於
simulated_basin_route_evidence
```

以及：

```text
PredictionErrorRecord 只能觸發 LearningCandidate，
不能直接修改 Memory。
```
