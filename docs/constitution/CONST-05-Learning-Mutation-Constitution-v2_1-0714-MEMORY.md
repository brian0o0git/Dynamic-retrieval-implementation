# CONST-05 Learning-Mutation Constitution

```text
Document Type: Constitution
Constitution ID: CONST-05
Name: Learning-Mutation Constitution
Version: v2.1
Status: Draft for Constitution Regeneration
Supersedes:
  - CONST-05-Learning-Mutation-Constitution-v2_0-0714-MEMORY.md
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
  - 定義 Learning / Mutation 的唯一合法寫入入口
  - 固定 Learning Gate 是 Memory mutation 的唯一入口
  - 固定 Retrieval / Prediction 不得直接修改 Memory
  - 固定 Pattern / Impression 的 promotion、merge、update、deprecation 必須留下 audit trail
  - 固定 Codebook / Constitution 在 runtime 中不可自動改寫
  - 固定任何 Memory mutation 必須具備 source evidence、reason、target、audit、rollback path
```

---

## 1. Purpose

CONST-05 是 Learning / Mutation 憲法。

它負責細化 CONST-01、CONST-03、CONST-04 中與「記憶能否被修改」有關的規則。

本憲法的核心原則是：

```text
Learning Gate 是唯一合法 Memory mutation 入口。
```

也就是：

```text
Retrieval 只能提出 LearningCandidate。
Prediction 只能提出 LearningCandidate。
Runtime 不能直接改 Memory。
正式 Memory mutation 必須經 Learning Gate。
```

---

## 1.1 Change Log from v2.0 to v2.1

| Change | Description |
|---|---|
| Updated dependencies | CONST-02 v2.2、CONST-03 v2.2、CONST-04 v2.1、CB-04 v2.2、CB-INDEX v2.2 |
| Added Log evidence mutation target rule | 若 mutation target 是 LogInstance evidence，必須標明修改的是 `external_transition`、`basin_route_evidence`、`observed_atomic_route` 或 `transition_validation` |
| Preserved Learning Gate rule | Learning Gate 仍是唯一正式 Memory mutation 入口 |

---

## 2. Authority and Dependencies

CONST-05 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
```

CONST-05 必須引用：

```text
CB-INDEX v2.2
CB-04 Route Candidate / Cycle Path v2.2
CB-05 LogCode64 v2.0
CB-06 EpisodeCode64 v2.0
CB-07 SemanticHexagram64 v2.0
```

其中：

```text
Codebook = read-only lookup authority
Constitution = rule authority
Learning Gate = only mutation entry
```

---

## 3. Core Definitions

### 3.1 Learning

Learning 是將新證據、檢索結果、人工審核或預測誤差轉換成可審核 Memory update 的流程。

```text
Learning = evidence-reviewed memory update process
```

Learning 不等於 Retrieval。  
Learning 不等於 Prediction。

---

### 3.2 Mutation

Mutation 是對 Memory 狀態造成正式改變的行為。

Mutation 包括：

```text
create
append
update
merge
split
deprecate
supersede
revalidate
rollback
```

Mutation 不包括單純查詢。

---

### 3.3 Learning Gate

Learning Gate 是唯一允許 Memory mutation 的入口。

```text
Learning Gate = only legal write gateway
```

任何正式 Memory 寫入都必須經過 Learning Gate。

---

### 3.4 LearningCandidate

LearningCandidate 是可能需要修改 Memory 的候選。

來源可以是：

```text
Retrieval
PredictionError
human audit
new finalized Episode
PatternCandidate
ImpressionCandidate
anomaly report
debug inspection
```

LearningCandidate 不等於正式 Memory mutation。

---

### 3.5 MutationRecord

MutationRecord 是每次正式 Memory mutation 的 audit record。

每次 mutation 都必須建立 MutationRecord。

---

## 4. Learning Mode Rule

Learning Mode 預設關閉。

```text
learning_mode = OFF by default
```

當 learning_mode = OFF：

```text
系統可以產生 LearningCandidate
系統可以產生 MutationCandidate
系統可以產生 audit report
```

但不得套用正式 mutation。

當 learning_mode = ON：

```text
Learning Gate 可以審核 candidate
通過審核後可以套用 mutation
每次 mutation 必須建立 MutationRecord
```

---

## 5. Memory Mutation Entry Rule

正式 Memory mutation 的唯一入口是：

```text
Learning Gate
```

禁止以下模組直接修改 Memory：

```text
Retrieval
Prediction
Simulation
Dreamer rollout
UI explanation
SemanticHexagram lookup
Route candidate lookup
Runtime debug process
```

這些模組只能提交：

```text
LearningCandidate
MutationCandidate
AuditCandidate
```

---

## 6. Mutation Eligibility Rule

任何 MutationCandidate 至少必須具備：

```text
candidate_id
source_type
source_refs
target_type
target_refs
proposed_action
evidence_summary
reason
confidence_estimate
risk_level
rollback_plan
audit_context
```

缺少上述資訊時，不得套用 mutation。

---

## 7. Source Evidence Rule

任何 Memory mutation 都必須有 source evidence。

合法 source evidence：

```text
finalized EpisodeInstance
approved Pattern
approved Impression
RetrievalTrace
human audit record
PredictionError record
anomaly report
validated external observation
```

非法 source evidence：

```text
SemanticHexagram text alone
route candidate name alone
unverified PredictionCandidate alone
unlabeled Dreamer rollout
untracked UI action
unversioned debug note
```

---

## 8. Mutation Target Rule

Mutation target 必須明確。

合法 target types：

```text
EpisodeInstance
Pattern
PatternVariant
Impression
PatternTree
MemoryIndex
AgentMemoryScope
AuditRecord
```

若 target_type 是 LogInstance evidence，MutationCandidate 必須明確標明 mutation_target_field：

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
endpoint_evidence
```

禁止把 `basin_route_evidence` 的修正誤寫成 `external_transition` 的修正。

---

禁止 runtime mutation target：

```text
CB-01
CB-02
CB-03
CB-04
CB-05
CB-06
CB-07
CB-INDEX
CONST-01
CONST-02
CONST-03
CONST-04
CONST-05
CONST-06
CONST-INDEX
```

Codebook / Constitution 只能透過人工版本治理修改，不屬於 runtime mutation。

---

## 9. Mutation Action Rule

合法 mutation action 包括：

```text
create Pattern
create Impression
append source reference
increase approved support count
increase approved occurrence count
update confidence
mark needs_revalidation
merge Pattern
split Pattern
create PatternVariant
deprecate Pattern
deprecate Impression
supersede memory object
rollback previous mutation
```

禁止 mutation action：

```text
無 audit trail 地刪除 Memory
覆寫原始 Episode LogSequence
改寫 finalized Log 而不留 supersession
改寫 Codebook
改寫 Constitution
以 Retrieval hit 直接增加 count
以 Prediction result 直接建立正式記憶
```

---

## 10. Audit Trail Rule

任何正式 mutation 必須建立 audit trail。

至少包含：

```text
mutation_id
timestamp
actor or process
source_refs
target_refs
action
before_state_ref
after_state_ref
reason
evidence_summary
codebook_versions
constitution_versions
rollback_plan
```

無 audit trail 的 mutation 視為 constitutional violation。

---

## 11. Rollback Rule

任何 mutation 都必須有 rollback path。

Rollback 不代表刪除歷史，而是建立新的反向或修正 record。

合法 rollback：

```text
restore previous active pointer
mark mutation as reverted
create superseding state
deprecate faulty update
lower confidence with reason
remove approved count increment through correction record
```

禁止：

```text
硬刪除 MutationRecord
無痕回復 Memory
修改歷史 audit log
```

---

## 12. Count Update Rule

Pattern support count 與 Impression occurrence count 只能由 Learning Gate 更新。

Retrieval hit 不得直接更新正式 count。

合法 count update 來源：

```text
approved LearningCandidate
approved new finalized Episode evidence
manual audit confirmation
validated occurrence event
```

禁止：

```text
retrieval_hit_count 直接寫入 official count
debug match 直接寫入 count
hypothetical retrieval 直接寫入 count
PredictionCandidate 直接寫入 count
```

---

## 13. Confidence Update Rule

confidence 是可更新估計值，不是絕對真理。

Confidence update 必須記錄：

```text
previous_confidence
new_confidence
reason
evidence_refs
update_method
audit_id
```

Retrieval ranking score 不得直接變成 Pattern / Impression confidence。

```text
retrieval_score != memory_confidence
```

---

## 14. Pattern Promotion Rule

PatternCandidate promotion 成正式 Pattern 必須經 Learning Gate。

至少檢查：

```text
source Episodes are finalized
source_episode_refs preserved
pattern_signature exists
support evidence valid
duplicate check completed
risk level acceptable
audit record created
```

禁止 Retrieval 直接 promotion Pattern。

禁止 Prediction 直接 promotion Pattern。

---

## 15. Impression Promotion Rule

ImpressionCandidate promotion 成正式 Impression 必須經 Learning Gate。

至少檢查：

```text
source Patterns are approved
source_pattern_refs preserved
source_episode_traceability exists
impression_signature exists
cluster consistency checked
audit record created
```

禁止由 raw observation 直接 promotion Impression。

禁止由 PredictionCandidate 直接 promotion Impression。

---

## 16. Pattern Merge Rule

Pattern merge 必須經 Learning Gate。

merge 前必須確認：

```text
candidate patterns are compatible
source_episode_refs preserved
variant difference reviewed
conflict checked
replacement / parent relation defined
audit record created
```

Merge 不得刪除來源 Pattern。

合法做法：

```text
mark old Pattern as merged_into target
preserve original Pattern refs
create merged Pattern or parent Pattern
record merge reason
```

---

## 17. Pattern Split Rule

Pattern split 必須經 Learning Gate。

split 前必須確認：

```text
source Pattern contains distinguishable variants
variant signatures exist
source_episode_refs can be partitioned or shared
audit record created
```

Split 不得改寫來源 Episode。

---

## 18. Deprecation Rule

Pattern / Impression 可以 deprecated，但不得硬刪除。

Deprecation 必須記錄：

```text
target_ref
reason
replacement_ref if any
affected_source_refs
audit_id
timestamp
```

Deprecated object 仍可被 audit / historical retrieval 讀取，但不得作為新 Pattern promotion 的穩定來源。

---

## 19. Revalidation Rule

若來源 Episode / Pattern / Impression 被標記 anomaly，相關高階記憶必須標記：

```text
needs_revalidation
```

Revalidation 可以導致：

```text
confidence update
count correction
deprecation
supersession
rollback
no change with audit note
```

Revalidation 不得無痕修改來源。

---

## 20. Anomaly Handling Rule

Anomaly 不等於刪除。

Anomaly 是一種需要審核的狀態。

合法處理：

```text
mark needs_revalidation
create AnomalyReport
submit LearningCandidate
lower confidence after approval
deprecate after approval
supersede after approval
```

禁止：

```text
直接刪除 anomalous memory
直接忽略 anomaly
直接用 anomaly 覆寫原始資料
```

---

## 21. Prediction Error Handoff Rule

PredictionError 可以觸發 LearningCandidate。

但 PredictionError 不得直接修改 Memory。

合法流程：

```text
PredictionError
  -> LearningCandidate
    -> Learning Gate review
      -> approved MutationRecord
```

非法流程：

```text
PredictionError
  -> direct Memory mutation
```

---

## 22. Retrieval Handoff Rule

Retrieval 可以提交 LearningCandidate。

合法來源：

```text
new repeated match
new PatternCandidate
new ImpressionCandidate
count_update_candidate
anomaly_candidate
merge_candidate
deprecation_candidate
```

但 Retrieval 不得自行套用。

```text
RetrievalResult != MutationRecord
```

---

## 23. Human Audit Rule

人工審核可以批准、拒絕或修改 MutationCandidate。

Human audit 必須留下：

```text
auditor
decision
reason
timestamp
affected_refs
```

人工審核不得直接改寫 Codebook / Constitution runtime 狀態。

Codebook / Constitution 修改仍應走文件版本治理。

---

## 24. Codebook / Constitution Immutability Rule

Runtime Learning 不得修改 Codebook 或 Constitution。

禁止 runtime 修改：

```text
CB-01 ~ CB-07
CB-INDEX
CONST-01 ~ CONST-06
CONST-INDEX
```

若發現 Codebook 或 Constitution 需要修正，Learning 只能產生：

```text
DocumentRevisionCandidate
```

是否正式修改由人工文件治理決定。

---

## 25. Agent Scope Mutation Rule

若系統支援多 Agent 記憶，mutation 必須遵守 Agent scope。

預設：

```text
mutation_scope = current_agent
```

跨 Agent mutation 必須明確標記並經審核：

```text
cross_agent_mutation = true
```

禁止：

```text
將 Agent A 的 Memory 直接寫入 Agent B
未標記來源地合併跨 Agent Pattern
未經審核共享 Impression
```

---

## 26. Version Awareness Rule

每次 MutationRecord 必須記錄版本。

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
```

若 Codebook / Constitution 更新，舊 MutationRecord 不得被無條件視為新版本下仍完全有效。

必要時應觸發：

```text
needs_revalidation
```

---

## 27. Learning Candidate Decision States

LearningCandidate 可以有以下 decision state：

```text
submitted
under_review
approved
rejected
deferred
needs_more_evidence
superseded
```

只有：

```text
approved
```

可以進入正式 mutation application。

---

## 28. Mutation Application States

Mutation application 可以有以下 state：

```text
planned
applied
failed
rolled_back
superseded
deprecated
```

失敗或 rollback 都必須留下記錄。

---

## 29. Forbidden Operations

以下操作禁止：

```text
1. Retrieval 直接修改 Memory。
2. Prediction 直接修改 Memory。
3. Dreamer rollout 直接寫入正式 Episode / Pattern / Impression。
4. Retrieval hit 直接增加 official count。
5. Ranking score 直接改寫 confidence。
6. 無 audit trail 的 Pattern promotion。
7. 無 audit trail 的 Impression promotion。
8. Merge Pattern 時刪除來源 Pattern。
9. Split Pattern 時改寫來源 Episode。
10. Deprecated object 被硬刪除。
11. Runtime 自動改寫 Codebook。
12. Runtime 自動改寫 Constitution。
13. 沒有 rollback path 的正式 mutation。
14. 沒有 source evidence 的正式 mutation。
15. 跨 Agent mutation 未標記來源與 scope。
```

---

## 30. Minimal Validation Requirements

每次正式 mutation 至少必須檢查：

```text
LearningCandidate exists
LearningCandidate approved
source_refs exist
target_refs exist
proposed_action valid
source evidence valid
risk level assessed
audit record prepared
rollback plan exists
version context recorded
Agent scope declared
no Codebook mutation
no Constitution mutation
mutation result recorded
```

---

## 31. Out of Scope

CONST-05 不處理：

```text
具體 Learning algorithm
具體 confidence formula
具體 mutation storage schema
完整 AuditRecord Schema
完整 MutationRecord Schema
完整 LearningCandidate Schema
Prediction / Dreamer rollout algorithm
Retrieval ranking algorithm
Python class implementation
UI layout
Codex prompt
```

這些由 Schema / Blueprint / Prompt 處理。

---

## 32. Machine-Readable Constitution Summary

```yaml
CONST-05:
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
    - CB-INDEX v2.2
    - CB-04 v2.2
    - CB-05 v2.0
    - CB-06 v2.0
    - CB-07 v2.0

  learning_authority:
    default_learning_mode: OFF
    only_mutation_entry: Learning Gate
    runtime_codebook_mutation: forbidden
    runtime_constitution_mutation: forbidden

  candidate_states:
    - submitted
    - under_review
    - approved
    - rejected
    - deferred
    - needs_more_evidence
    - superseded

  mutation_actions:
    - create
    - append
    - update
    - merge
    - split
    - deprecate
    - supersede
    - revalidate
    - rollback

  immutable_rules:
    - learning_gate_is_only_memory_mutation_entry
    - retrieval_must_not_directly_mutate_memory
    - prediction_must_not_directly_mutate_memory
    - log_evidence_mutation_must_identify_target_field
    - mutation_requires_source_evidence
    - mutation_requires_audit_trail
    - mutation_requires_rollback_path
    - retrieval_hit_is_not_official_count_update
    - ranking_score_is_not_memory_confidence
    - pattern_promotion_requires_learning_gate
    - impression_promotion_requires_learning_gate
    - pattern_merge_must_preserve_sources
    - deprecation_must_not_hard_delete
    - anomaly_requires_revalidation_not_deletion
    - codebooks_are_runtime_read_only
    - constitutions_are_runtime_read_only
    - cross_agent_mutation_requires_scope_marker

  required_records:
    - LearningCandidate
    - MutationRecord
    - AuditRecord
```

---

## 33. Quick Check

核心判斷：

```text
Retrieval hit
```

只能變成：

```text
LearningCandidate
```

不能直接變成：

```text
Memory mutation
```

另一個核心判斷：

```text
PredictionError
```

可以觸發學習審核，但不能直接改記憶。

最後：

```text
Learning Gate = 唯一正式寫入入口
```
