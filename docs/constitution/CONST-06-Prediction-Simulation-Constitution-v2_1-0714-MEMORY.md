# CONST-06 Prediction-Simulation Constitution

```text
Document Type: Constitution
Constitution ID: CONST-06
Name: Prediction-Simulation Constitution
Version: v2.1
Status: Draft for Constitution Regeneration
Supersedes:
  - CONST-06-Prediction-Simulation-Constitution-v2_0-0714-MEMORY.md
Authority Level: Child Constitution
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\constitution

Primary Purpose:
  - 定義 Prediction / Simulation / Dreamer rollout 的資料邊界
  - 固定 hypothetical data 不得被當成真實 Memory
  - 固定 PredictionCandidate 不得直接變成 finalized Log / Episode / Pattern / Impression
  - 固定 PredictionError 可以觸發 LearningCandidate，但不得直接修改 Memory
  - 固定 RSSM / Dreamer / Simulation 輸出若要進入 Memory，必須通過 Memory-Core、Log-Episode、Learning Gate
  - 固定 simulated trajectory 必須保留 hypothetical 標記與來源 trace
```

---

## 1. Purpose

CONST-06 是 Prediction / Simulation 憲法。

它負責細化 CONST-01、CONST-04、CONST-05 中與下列主題有關的規則：

```text
Prediction
Simulation
Dreamer rollout
RSSM rollout
hypothetical data
PredictionCandidate
PredictionError
simulated LogSequence
simulated Episode
LearningCandidate handoff
```

本憲法的核心原則是：

```text
Prediction / Simulation 產生的是 hypothetical data，不是真實 Memory。
```

因此：

```text
Prediction 可以輔助決策。
Prediction 可以輔助 Retrieval。
PredictionError 可以觸發 LearningCandidate。
Prediction 不得直接寫入正式 Memory。
```

---

## 1.1 Change Log from v2.0 to v2.1

| Change | Description |
|---|---|
| Updated dependencies | CONST-02 v2.2、CONST-03 v2.2、CONST-04 v2.1、CONST-05 v2.1、CB-04 v2.2、CB-INDEX v2.2 |
| Fixed example code | 將巽乾範例修正為 LOG-33 |
| Clarified simulated evidence | Simulation 必須區分 `simulated_external_transition` 與 `simulated_basin_route_evidence` |
| Preserved hypothetical rule | Prediction / Simulation 仍不得直接寫入正式 Memory |

---

## 2. Authority and Dependencies

CONST-06 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
CONST-05 Learning-Mutation Constitution v2.1
```

CONST-06 必須引用：

```text
CB-INDEX v2.2
CB-04 Route Candidate / Cycle Path v2.2
CB-05 LogCode64 v2.0
CB-06 EpisodeCode64 v2.0
CB-07 SemanticHexagram64 v2.0
```

其中：

```text
CB-05 = simulated LogCode lookup authority
CB-06 = simulated EpisodeCode lookup authority
CB-07 = simulated semantic explanation authority
CB-04 = simulated observed_atomic_route / basin_route_evidence auxiliary legality / route reference
```

---

## 3. Core Definitions

### 3.1 Prediction

Prediction 是基於目前 Memory、model state 或 observation 對未來狀態的推測。

```text
Prediction = forecast / expectation / future-state hypothesis
```

Prediction 不等於 MemoryFact。

---

### 3.2 Simulation

Simulation 是在非真實執行環境中產生的軌跡。

```text
Simulation = hypothetical trajectory generation
```

Simulation 可以用於探索可能路徑，但不得直接成為 finalized Memory。

---

### 3.3 Dreamer Rollout

Dreamer rollout 是由 Dreamer / world model / imagination model 產生的 hypothetical rollout。

```text
Dreamer rollout = model-generated hypothetical trajectory
```

Dreamer rollout 必須標記：

```text
hypothetical = true
source_type = dreamer_rollout
```

---

### 3.4 RSSM Rollout

RSSM rollout 是由 recurrent state-space model 或 latent dynamics 產生的預測序列。

```text
RSSM rollout = latent-state-based predicted trajectory
```

RSSM rollout 不得直接被當成真實 Episode。

---

### 3.5 PredictionCandidate

PredictionCandidate 是一個可能的未來事件、Pattern、Episode 或 outcome 候選。

它可以包含：

```text
predicted_bagua_sequence
predicted_log_sequence
predicted_episode_code
predicted_pattern
predicted_impression
expected_outcome
confidence_estimate
```

PredictionCandidate 不得直接寫入 Memory。

---

### 3.6 PredictionError

PredictionError 是 prediction 與實際 observation 之間的差距。

```text
PredictionError = observed outcome - predicted outcome
```

PredictionError 可以觸發 LearningCandidate，但不得直接修改 Memory。

---

## 4. Hypothetical Data Rule

所有 Prediction / Simulation / Dreamer / RSSM 產生的資料預設為 hypothetical。

必須標記：

```text
hypothetical = true
```

並且至少保留：

```text
source_model
source_query
rollout_id
generation_time
assumptions
confidence_estimate
```

禁止將 hypothetical data 標記為：

```text
finalized LogInstance
finalized EpisodeInstance
approved Pattern
approved Impression
MemoryFact
```

除非後續真實 observation 出現，並通過 CONST-02 / CONST-05。

---

## 5. Prediction Read-Only Rule

Prediction 可以讀取 Memory，但不得直接修改 Memory。

Prediction 可以讀：

```text
EpisodeInstance
Pattern
Impression
Retrieval result
SemanticHexagram
Route candidate
```

Prediction 可以輸出：

```text
PredictionCandidate
SimulatedLogSequence
HypotheticalEpisode
ExpectedPatternContinuation
ExpectedOutcome
PredictionErrorCandidate
```

Prediction 不得直接：

```text
create finalized Log
create finalized Episode
create approved Pattern
create approved Impression
update count
update confidence
modify MemoryTree
```

---

## 6. Simulated LogSequence Rule

Simulation 可以產生 simulated LogSequence。

例如：

```text
SimulatedLogSequence:
  坎 -> 巽
  巽 -> 乾
```

這類資料必須標記：

```text
simulated = true
hypothetical = true
```

Simulated LogSequence 必須區分：

```text
simulated_external_transition
simulated_basin_route_evidence
simulated_observed_atomic_route
simulation_validation
```

其中 `simulated_basin_route_evidence` 不得被當成真實 Log pair 的 `external_transition`。

Simulated LogSequence 可以查 CB-05 取得 LogCode64：

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
```

但此 LogCode 僅作為 simulated type reference，不代表真實 LogInstance 成立。

---

## 7. Simulated Episode Rule

Simulation 可以產生 HypotheticalEpisode。

例如：

```text
HypotheticalEpisode:
  simulated LogSequence:
    坎 -> 巽
    巽 -> 乾
  predicted EpisodeCode:
    坎 -> 乾 = EP-17
```

但：

```text
HypotheticalEpisode != finalized EpisodeInstance
```

HypotheticalEpisode 不得進入正式 Pattern promotion。

若後續 observation 支持它，必須經：

```text
RegimeObservation
  -> Log boundary validation
    -> finalized LogInstance
      -> finalized EpisodeInstance
        -> Learning Gate
```

不能直接把 HypotheticalEpisode 轉正。

---

## 8. PredictionCode Lookup Rule

Prediction / Simulation 可以引用 Codebook 進行解釋與一致性檢查。

合法查表：

```text
CB-04 route candidate / atomic legality reference
CB-05 simulated LogCode64
CB-06 predicted EpisodeCode64
CB-07 SemanticHexagram explanation
```

但查表不等於真實化。

例如：

```text
Predicted EP-17 exists in CB-06
```

只代表：

```text
EP-17 是合法 EpisodeCode type
```

不代表：

```text
EP-17 已真實發生
```

---

## 9. PredictionError Handoff Rule

PredictionError 可以觸發 LearningCandidate。

合法流程：

```text
Prediction
  -> PredictionCandidate
    -> actual observation
      -> PredictionError
        -> LearningCandidate
          -> Learning Gate review
            -> approved MutationRecord
```

非法流程：

```text
PredictionError
  -> direct Memory mutation
```

PredictionError 可以作為 source evidence，但必須與真實 observation / audit record 關聯。

---

## 10. Observation Confirmation Rule

Prediction 若要成為 Memory 的一部分，必須有真實 observation confirmation。

合法確認來源：

```text
RegimeObservation
finalized LogInstance
finalized EpisodeInstance
human audit record
validated external observation
```

非法確認來源：

```text
PredictionCandidate alone
Dreamer rollout alone
SemanticHexagram text alone
route candidate name alone
retrieval explanation alone
```

---

## 11. Retrieval Interaction Rule

Prediction 可以呼叫 Retrieval 進行情境查詢。

若 query 來自 Prediction / Simulation，Retrieval 必須標記：

```text
retrieval_mode = hypothetical
hypothetical = true
```

Hypothetical Retrieval 可以產生：

```text
predicted_match
expected_impression
hypothetical_pattern_match
simulation_explanation
```

但不得修改正式 Memory。

---

## 12. Dreamer Query Rule

Dreamer Query 是來自 Dreamer / Simulation 的查詢。

Dreamer Query 必須標記：

```text
query_source = dreamer
hypothetical = true
agent_scope declared
```

Dreamer Query 不得：

```text
直接建立 Episode
直接提升 Pattern
直接更新 Impression
直接改 MemoryTree
```

Dreamer Query 只能取得 read-only retrieval / explanation / rollout support。

---

## 13. RSSM State to Episode Rule

RSSM state 可以提出 EpisodeCandidate，但不得直接建立 finalized Episode。

合法流程：

```text
RSSM state
  -> EpisodeCandidate
    -> evidence alignment
      -> RegimeObservation confirmation
        -> Log-Episode validation
          -> finalized EpisodeInstance
```

非法流程：

```text
RSSM state
  -> finalized EpisodeInstance
```

RSSM state 若只存在 latent prediction，不可被當成真實 memory evidence。

---

## 14. Decision Support Rule

Prediction 可以支援 Decision / Planning。

合法用途：

```text
risk estimation
possible future route
expected Pattern continuation
expected outcome
decision explanation
policy comparison
```

禁止用途：

```text
以 prediction 取代 observation
以 prediction 取代 retrieval result
以 prediction 直接修改 Memory
以 prediction 當作真實 Episode
```

---

## 15. Semantic Explanation Rule

CB-07 SemanticHexagram 可以協助 Prediction explanation。

合法用途：

```text
predicted transition explanation
simulated Episode summary
human-readable forecast
rollout explanation
```

禁止用途：

```text
用 SemanticHexagram 將 Prediction 標記為真實
用 SemanticHexagram 取代 observation confirmation
用 SemanticHexagram 直接提升 Pattern / Impression
```

---

## 16. Route Simulation Rule

CB-04 Route Candidate 可以協助模擬 route。

合法用途：

```text
simulate observed_atomic_route / basin_route_evidence
check atomic legality
compare route candidates
estimate stability / instability
explain route anomaly
```

禁止用途：

```text
route candidate 直接 finalized Log
route candidate 直接 finalized Episode
route candidate 直接 Memory mutation
```

Route simulation 是 hypothetical route exploration，不是真實 path evidence。

---

## 17. Prediction Confidence Rule

Prediction confidence 是預測可信度，不是 Memory truth confidence。

```text
prediction_confidence != memory_confidence
```

Prediction confidence 可以受下列因素影響：

```text
model confidence
retrieval support
Pattern stability
Impression confidence
route stability
recency
context similarity
prediction error history
```

但不得直接改寫 Pattern / Impression confidence。

若要改寫，必須產生 LearningCandidate 並經 Learning Gate。

---

## 18. Prediction vs Learning Rule

Prediction 不等於 Learning。

Prediction 可以提出：

```text
LearningCandidate
PredictionErrorCandidate
MutationCandidate
```

但不能自行審核或套用。

Learning Gate 才能決定：

```text
approve
reject
defer
needs_more_evidence
```

---

## 19. Hypothetical Memory Isolation Rule

Hypothetical data 必須與 finalized Memory 隔離。

可以存放於：

```text
prediction_cache
simulation_trace
dreamer_rollout_buffer
hypothetical_retrieval_result
```

不得直接存入：

```text
finalized Episode store
approved Pattern store
approved Impression store
official MemoryTree
```

除非通過 Learning Gate 並有真實 evidence 支持。

---

## 20. Simulation Trace Requirement

每次正式 Simulation / Dreamer rollout 必須產生 SimulationTrace。

SimulationTrace 至少包含：

```text
rollout_id
source_model
query_source
initial_state
assumptions
simulated_sequence
predicted_codes
semantic_refs
confidence_estimate
timestamp
codebook_versions
constitution_versions
hypothetical = true
```

SimulationTrace 是 audit / debug / planning 資料，不是 finalized Memory。

---

## 21. PredictionError Record Requirement

若產生 PredictionError，必須記錄：

```text
prediction_ref
actual_observation_ref
error_type
error_magnitude
affected_target
evidence_summary
timestamp
suggested_learning_action
```

PredictionErrorRecord 可以作為 LearningCandidate 的 source evidence，但不得直接 mutation。

---

## 22. Agent Scope Rule

Prediction / Simulation 必須尊重 Agent scope。

預設：

```text
prediction_scope = current_agent
```

跨 Agent prediction 必須標記：

```text
cross_agent_prediction = true
source_agent
target_agent
```

禁止未標記地將其他 Agent 的 simulated result 寫入目前 Agent Memory。

跨 Agent 結果只能提出 Candidate，由 Learning Gate 決定。

---

## 23. Risk Classification Rule

Prediction / Simulation output 必須可以標記 risk level。

例如：

```text
low
medium
high
critical
unknown
```

高風險 prediction 不得自動觸發 mutation。

它只能：

```text
raise alert
create LearningCandidate
create AuditCandidate
request human review
```

---

## 24. No Hallucinated Memory Rule

系統不得將模型生成內容偽裝成歷史記憶。

禁止：

```text
Dreamer rollout 被標記為 finalized Episode
PredictionCandidate 被標記為 approved Pattern
HypotheticalImpression 被標記為正式 Impression
SimulationTrace 被當成 source observation
```

所有模型生成資料必須明確標記 hypothetical / simulated / predicted。

---

## 25. Version Awareness Rule

Prediction / Simulation 必須記錄版本。

至少包括：

```text
CB-INDEX version
CB-04 version
CB-05 version
CB-06 version
CB-07 version
CONST-01 version
CONST-02 version
CONST-03 version
CONST-04 version
CONST-05 version
CONST-06 version
model version if available
```

若 Codebook / Constitution 更新，舊 Prediction / SimulationTrace 不得被無條件視為新版本下仍有效。

---

## 26. Forbidden Operations

以下操作禁止：

```text
1. PredictionCandidate 直接建立 finalized Log。
2. PredictionCandidate 直接建立 finalized Episode。
3. PredictedPattern 直接建立 approved Pattern。
4. HypotheticalImpression 直接建立 approved Impression。
5. Dreamer rollout 直接寫入 official MemoryTree。
6. RSSM latent state 直接形成 finalized Episode。
7. SimulationTrace 被當成真實 observation。
8. Prediction confidence 直接改寫 Memory confidence。
9. PredictionError 直接修改 Memory。
10. Route simulation 直接決定 Log boundary。
11. Semantic explanation 直接真實化 Prediction。
12. Hypothetical retrieval 直接更新 Pattern / Impression count。
13. 未標記 hypothetical 的 simulated result 進入下游。
14. 跨 Agent prediction 未標記 scope 就寫入 Memory。
```

---

## 27. Minimal Validation Requirements

每次正式 Prediction / Simulation 至少必須檢查：

```text
source_model declared
query_source declared
agent_scope declared
hypothetical flag present
simulation / prediction trace generated
predicted codes resolved through Codebook if used
semantic refs resolved through CB-07 if used
route refs resolved through CB-04 if used
output classification declared
no direct Memory mutation performed
LearningCandidate handoff used if mutation proposed
version context recorded
```

---

## 28. Out of Scope

CONST-06 不處理：

```text
具體 prediction model architecture
具體 Dreamer algorithm
具體 RSSM implementation
具體 rollout scoring formula
完整 PredictionCandidate Schema
完整 SimulationTrace Schema
完整 PredictionError Schema
Learning Gate detailed workflow
Retrieval ranking algorithm
Python class implementation
UI layout
Codex prompt
```

這些由 Schema / Blueprint / Prompt 處理。

---

## 29. Machine-Readable Constitution Summary

```yaml
CONST-06:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\constitution"
  version: v2.1
  parent_constitution:
    - CONST-01 VET-C Memory Core Constitution v2.0

  depends_on:
    - CONST-01 v2.0
    - CONST-02 v2.2
    - CONST-03 v2.2
    - CONST-04 v2.1
    - CONST-05 v2.1
    - CB-INDEX v2.2
    - CB-04 v2.2
    - CB-05 v2.0
    - CB-06 v2.0
    - CB-07 v2.0

  prediction_authority:
    default_data_state: hypothetical
    direct_memory_mutation: forbidden
    direct_finalization: forbidden
    learning_handoff_required: true

  allowed_outputs:
    - PredictionCandidate
    - HypotheticalEpisode
    - SimulatedLogSequence
    - PredictedPattern
    - HypotheticalImpression
    - ExpectedOutcome
    - PredictionError
    - SimulationTrace
    - LearningCandidate

  immutable_rules:
    - prediction_is_hypothetical_until_confirmed
    - simulation_is_not_memory_fact
    - dreamer_rollout_must_be_marked_hypothetical
    - rssm_state_must_not_directly_create_finalized_episode
    - predicted_codes_are_type_refs_not_occurrence_evidence
    - prediction_error_may_trigger_learning_candidate_only
    - route_simulation_is_auxiliary_not_boundary_evidence
    - simulated_basin_route_evidence_must_not_be_treated_as_true_external_transition
    - semantic_explanation_does_not_true_prediction
    - prediction_confidence_is_not_memory_confidence
    - hypothetical_data_must_be_isolated
    - learning_gate_required_for_any_memory_write
    - cross_agent_prediction_requires_scope_marker

  required_records:
    - SimulationTrace
    - PredictionErrorRecord
    - LearningCandidate if mutation proposed
```

---

## 30. Quick Check

核心判斷：

```text
HypotheticalEpisode != finalized EpisodeInstance
```

例如：

```text
Dreamer rollout 預測：
  坎 -> 巽
  巽 -> 乾
```

只能是：

```text
HypotheticalEpisode / SimulatedLogSequence
```

不是正式 Episode。

另一個核心判斷：

```text
PredictionError 可以觸發 LearningCandidate
```

但不能直接改 Memory。

最後：

```text
Prediction confidence != Memory confidence
```
