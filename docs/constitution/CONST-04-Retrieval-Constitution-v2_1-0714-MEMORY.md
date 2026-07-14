# CONST-04 Retrieval Constitution

```text
Document Type: Constitution
Constitution ID: CONST-04
Name: Retrieval Constitution
Version: v2.1
Status: Draft for Constitution Regeneration
Supersedes:
  - CONST-04-Retrieval-Constitution-v2_0-0714-MEMORY.md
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
  - 定義 Retrieval 的 read-only 權限邊界
  - 固定 Retrieval 不得直接修改 Memory
  - 固定 EpisodeCode sequence 作為主要檢索 key
  - 固定 LogSequence / external_transition / basin_route_evidence / SemanticHexagram 作為輔助證據
  - 固定 Retrieval pruning 只能裁切候選集合，不得刪除原始 Memory
  - 固定 Retrieval hit 不等於 Learning / Mutation
  - 固定 Retrieval 若發現新規律，只能提交 Candidate，不能直接寫入
```

---

## 1. Purpose

CONST-04 是 Retrieval 憲法。

它負責細化 CONST-01 中與檢索有關的核心規則：

```text
Retrieval read-only
Retrieval input boundary
Retrieval primary key
Candidate pruning
Pattern matching
Impression convergence
Retrieval trace
LearningCandidate submission
No direct Memory mutation
```

CONST-04 不定義完整檢索演算法。  
具體演算法應放在：

```text
Retrieval Blueprint
Retrieval Implementation Prompt
```

CONST-04 不定義完整資料欄位。  
完整欄位應放在：

```text
Retrieval Query Schema
Retrieval Result Schema
Retrieval Trace Schema
```

---

## 1.1 Change Log from v2.0 to v2.1

| Change | Description |
|---|---|
| Updated dependency | CONST-02 更新為 v2.2，CONST-03 更新為 v2.2 |
| Updated CB dependency | CB-04 更新為 v2.2，CB-INDEX 更新為 v2.2 |
| Clarified retrieval evidence | Retrieval 必須區分 `external_transition similarity` 與 `basin_route_evidence similarity` |
| Preserved read-only rule | Retrieval 仍不得直接修改 Memory、Pattern、Impression 或 count |

--- 

## 2. Authority and Dependencies

CONST-04 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
```

CONST-04 必須引用下列 Codebook：

```text
CB-INDEX v2.2
CB-04 Route Candidate / Cycle Path v2.2
CB-05 LogCode64 v2.0
CB-06 EpisodeCode64 v2.0
CB-07 SemanticHexagram64 v2.0
```

其中：

```text
CB-06 = EpisodeCode64 primary retrieval key authority
CB-05 = LogCode64 auxiliary evidence authority
CB-04 = external_transition / basin_route_evidence / route candidate auxiliary evidence authority
CB-07 = semantic explanation authority
```

---

## 3. Core Definitions

### 3.1 Retrieval

Retrieval 是 read-only search operation。

```text
Retrieval = read-only memory search and ranking operation
```

Retrieval 可以讀取 Memory，但不得直接修改 Memory。

---

### 3.2 Retrieval Query

Retrieval Query 是一次檢索請求。

合法來源可以是：

```text
new finalized Episode
new candidate Episode for debug retrieval
EpisodeCode sequence
LogSequence fragment
Pattern query
Impression query
Agent-specific query
Dreamer query marked as hypothetical
```

但查詢來源若不是 finalized memory，必須明確標記狀態。

---

### 3.3 Retrieval Candidate

Retrieval Candidate 是被檢索流程選出的可能相關記憶。

可以是：

```text
EpisodeCandidate
PatternCandidateMatch
ImpressionCandidateMatch
```

Candidate 不等於正式 Memory mutation。

---

### 3.4 Retrieval Result

Retrieval Result 是一次檢索的輸出。

它可以包含：

```text
matched_episodes
matched_patterns
matched_impressions
ranking
scores
explanation
retrieval_trace
learning_candidates
```

Retrieval Result 不得直接成為 Memory 寫入。

---

### 3.5 Retrieval Trace

Retrieval Trace 是檢索過程的 audit record。

它記錄：

```text
query
candidate set
pruning steps
matching evidence
ranking reason
final selected result
rejected candidates
```

Retrieval Trace 是 audit / debug 資料，不是 Memory mutation。

---

## 4. Retrieval Read-Only Rule

Retrieval 必須是 read-only。

Retrieval 可以做：

```text
read MemoryTree
read EpisodeInstance
read Pattern
read Impression
rank candidates
produce explanation
produce RetrievalTrace
submit LearningCandidate
```

Retrieval 不得做：

```text
create finalized Episode
create finalized Pattern
create finalized Impression
modify Pattern confidence
increase Impression count
delete Memory node
rewrite Codebook
rewrite Constitution
rewrite Schema
```

---

## 5. Retrieval Primary Key Rule

Retrieval 的主要 key 是：

```text
EpisodeCode sequence
```

也就是：

```text
EP-xx sequence
```

例如：

```text
EP-17 -> EP-21 -> EP-37
```

EpisodeCode sequence 可以用於：

```text
fast lookup
Tree pruning
Pattern matching
Impression convergence
candidate ranking
```

但 EpisodeCode 是 lossy summary。

因此 Retrieval 不得只依賴 EpisodeCode 斷定完全相同。

---

## 6. Auxiliary Evidence Rule

Retrieval 可以使用下列輔助證據：

```text
LogSequence
LogCode64 sequence
external_transition / basin_route_evidence motif
CB-04 route candidate match
SemanticHexagram sequence
duration
outcome
context tag
agent identity
timestamp / recency
```

輔助證據用途：

```text
tie-breaker
ranking refinement
explanation
debugging
false positive reduction
```

輔助證據不得違反主要層級規則。

Retrieval 必須明確區分：

```text
external_transition similarity = lower_bagua external state -> upper_bagua external state 的相似度
basin_route_evidence similarity = CB-04 route_path / observed_atomic_route 的相似度
```

禁止把 `basin_route_evidence` 直接當成 Log pair 的 `external_transition`。

例如：

```text
SemanticHexagram 不得取代 EpisodeCode sequence
Route candidate 不得取代 endpoint evidence
LogSequence 不得被 EpisodeCode 丟棄
```

---

## 7. Finalized Source Rule

正式 Retrieval 預設只能讀取 finalized Memory。

正式可檢索來源包括：

```text
finalized EpisodeInstance
approved Pattern
approved Impression
```

以下來源只能用於 debug / audit / sandbox retrieval：

```text
candidate Log
pending Log
candidate Episode
anomalous Episode
PredictionCandidate
Hypothetical rollout
```

若 Retrieval 使用非 finalized 來源，輸出必須標記：

```text
retrieval_mode = debug / hypothetical / audit
```

不得將結果當成正式 Memory fact。

---

## 8. Retrieval Seven-Stage Abstract Flow

Retrieval 可被抽象為七個階段：

```text
1. New experience input
2. Bottom-layer activation
3. Pattern comparison
4. Pattern pruning
5. Impression convergence
6. Count / candidate sequence update proposal
7. Retrieval completion
```

注意：

```text
此七階段是抽象流程，不是完整演算法。
```

其中第 6 階段只能產生：

```text
count_update_candidate
learning_candidate
mutation_candidate
```

不得直接更新正式 count 或 Memory。

---

## 9. Bottom-Layer Activation Rule

Bottom-layer activation 是檢索前的候選喚起。

它可以使用：

```text
EpisodeCode sequence
LogCode sequence
SemanticHexagram sequence
basin route motif
agent identity
context tag
```

Bottom-layer activation 不得：

```text
修改 Episode
新增 Episode
修改 Pattern
修改 Impression
```

它只建立 retrieval candidate set。

---

## 10. Tree Pruning Rule

Retrieval pruning 只允許裁切候選集合。

```text
pruning = candidate set reduction
```

Pruning 不得刪除 MemoryTree 中的正式記憶。

禁止：

```text
delete unmatched Episode
delete unmatched Pattern
delete unmatched Impression
mark Memory node deprecated
reduce official occurrence count
```

合法：

```text
remove candidate from current search result
lower ranking score
mark candidate as low relevance
record pruning reason in RetrievalTrace
```

---

## 11. Pattern Matching Rule

Retrieval 可以比對 Pattern。

合法比對依據：

```text
EpisodeCode sequence
LogSequence abstraction
SemanticHexagram sequence
basin basin route motif similarity
temporal / contextual tags
agent identity
```

Retrieval 得到 Pattern match 後，只能產生：

```text
matched_pattern
pattern_score
pattern_explanation
pattern_candidate_for_learning
```

不得直接：

```text
increase Pattern support count
promote PatternCandidate
merge Pattern
deprecate Pattern
```

這些必須交給 Learning Gate。

---

## 12. Impression Convergence Rule

Retrieval 可以將多個 Pattern match 收斂到 Impression。

合法輸出：

```text
matched_impression
impression_score
impression_explanation
impression_candidate
```

Retrieval 不得直接：

```text
increase Impression occurrence count
promote ImpressionCandidate
modify ImpressionTree
deprecate Impression
```

Impression 更新必須交給 Learning Gate 或人工審核。

---

## 13. Retrieval Hit vs Memory Update Rule

Retrieval hit 不等於 Memory update。

例如：

```text
某 Pattern 被檢索命中 1 次
```

不代表：

```text
Pattern.support_count += 1
```

只有當 Retrieval hit 被轉成 LearningCandidate，並通過 Learning Gate 後，才能更新正式統計。

因此：

```text
retrieval_hit_count != official_occurrence_count
```

---

## 14. Count Update Candidate Rule

Retrieval 可以提出 count update candidate。

例如：

```text
candidate_support_increment
candidate_occurrence_increment
candidate_recency_update
```

但這些只能是：

```text
proposed update
```

正式更新必須由 CONST-05 Learning-Mutation Constitution 管理。

---

## 15. Semantic Explanation Rule

CB-07 SemanticHexagram 可以用於 Retrieval explanation。

合法用途：

```text
human-readable explanation
UI display
semantic tie-breaker
summary generation
debug narrative
```

禁止用途：

```text
用 SemanticHexagram 決定 Memory truth
用 SemanticHexagram 覆蓋 EpisodeCode sequence
用 SemanticHexagram 建立 Pattern / Impression
用 SemanticHexagram 直接提高 ranking 而無其他 evidence
```

SemanticHexagram 是 explanation，不是 evidence finalizer。

---

## 16. Route Evidence Rule

CB-04 route candidate 可以用於 Retrieval ranking。

合法用途：

```text
observed_atomic_route / basin_route_evidence similarity
basin route motif matching
stability hint
anomaly diagnosis
```

禁止用途：

```text
用 route candidate 直接決定 Log boundary
用 route candidate 直接 finalized Episode
用 route candidate 直接提升 Pattern
用 route candidate 直接修改 Memory
```

Route evidence 是 auxiliary evidence。

---

## 17. Agent Identity Rule

若系統支援多 Agent 記憶，Retrieval 必須尊重 Agent Identity。

預設：

```text
retrieval_scope = current_agent
```

跨 Agent 檢索必須明確標記：

```text
cross_agent_retrieval = true
```

且不得將其他 Agent 的 Memory 直接寫入目前 Agent 的 Memory。

若產生可轉移候選，只能提交：

```text
cross_agent_learning_candidate
```

是否寫入由 Learning Gate 決定。

---

## 18. Time and Resource Isolation Rule

Retrieval 必須維持時序與資源隔離。

不同查詢來源不得互相污染：

```text
EpisodeInput
MemoryTree
MR Code
Beacon
RSSM State
Prediction Error / CIF
Dreamer Query
Agent Identity
```

每個輸入 port 的資料都必須保留來源標記。

禁止：

```text
未標記來源就混合 query
用 Dreamer Query 結果覆蓋 EpisodeInput
用 Beacon 狀態直接改 MemoryTree
用 Prediction Error 直接寫入 Pattern
```

詳細 port schema 與執行流程由 Retrieval Blueprint / Runtime Schema 定義。

---

## 19. Hypothetical Retrieval Rule

若 Retrieval query 來自 Prediction / Simulation / Dreamer rollout，必須標記：

```text
hypothetical = true
```

Hypothetical retrieval 可以產生：

```text
hypothetical_match
predicted_pattern_match
expected_impression
simulation_explanation
```

但不得產生正式 Memory mutation。

---

## 20. Retrieval Output Classification

Retrieval output 必須分類。

合法類型：

```text
retrieval_match
retrieval_candidate
retrieval_explanation
retrieval_trace
learning_candidate
mutation_candidate
debug_report
```

禁止將 output 直接標記為：

```text
finalized Episode
approved Pattern
approved Impression
Memory mutation
```

---

## 21. LearningCandidate Handoff Rule

Retrieval 若發現新規律，只能輸出 LearningCandidate。

LearningCandidate 必須包含：

```text
source_query_ref
matched_memory_refs
candidate_change
evidence_summary
confidence_estimate
retrieval_trace_ref
```

LearningCandidate 不得自行套用。

正式 mutation 必須由 CONST-05 Learning-Mutation Constitution 決定。

---

## 22. Retrieval Trace Requirement

每次正式 Retrieval 必須能產生 RetrievalTrace。

RetrievalTrace 至少包含：

```text
query_id
query_type
query_source
retrieval_scope
candidate_count_before_pruning
candidate_count_after_pruning
ranking_features
matched_refs
rejected_refs
explanation
timestamp
codebook_versions
constitution_versions
```

RetrievalTrace 可用於：

```text
debug
audit
explanation
learning review
regression test
```

RetrievalTrace 不得被當成正式 Memory 本體。

---

## 23. Failure and No-Match Rule

Retrieval 可以失敗或無匹配。

合法結果：

```text
no_match
low_confidence_match
ambiguous_match
insufficient_evidence
debug_required
```

No-match 不代表 Memory 不存在。

No-match 只能代表：

```text
在目前 query / index / scope / evidence 下沒有足夠匹配
```

禁止因為 no-match 就刪除 Memory。

---

## 24. Ranking and Confidence Rule

Retrieval ranking score 是檢索相似度，不是記憶真實度。

```text
retrieval_score != truth_confidence
```

Ranking 可以受以下因素影響：

```text
EpisodeCode similarity
LogSequence similarity
SemanticHexagram similarity
basin basin route motif similarity
recency
agent identity
context match
Pattern confidence
Impression confidence
```

但 ranking score 不得直接改寫 Pattern / Impression confidence。

---

## 25. Anomaly-Aware Retrieval Rule

Retrieval 可以讀取 anomalous Memory，但必須標記。

若候選包含：

```text
anomalous Episode
anomalous Pattern
needs_revalidation Impression
deprecated item
```

Retrieval result 必須標示：

```text
candidate_status
anomaly_reason
use_limit
```

Anomalous Memory 不得作為穩定結果輸出，除非 retrieval_mode 是 debug / audit。

---

## 26. Version Awareness Rule

Retrieval 必須記錄使用的版本。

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
```

若 Codebook 或 Constitution 更新，舊 RetrievalTrace 不得被無條件視為新版本結果。

---

## 27. Forbidden Operations

以下操作禁止：

```text
1. Retrieval 直接新增 finalized Episode。
2. Retrieval 直接新增 approved Pattern。
3. Retrieval 直接新增 approved Impression。
4. Retrieval 直接修改 Pattern support count。
5. Retrieval 直接修改 Impression occurrence count。
6. Retrieval pruning 刪除 MemoryTree 原始節點。
7. Retrieval hit 直接等於 official occurrence count update。
8. SemanticHexagram 取代 EpisodeCode sequence。
9. Route candidate 直接決定 Log / Episode boundary。
10. Hypothetical retrieval 寫入正式 Memory。
11. Cross-agent retrieval 直接把他者記憶寫入目前 Agent。
12. No-match 直接刪除或 deprecated Memory。
```

---

## 28. Minimal Validation Requirements

每次正式 Retrieval 至少必須檢查：

```text
query_type declared
query_source declared
retrieval_scope declared
finalized / candidate / hypothetical status declared
primary key resolved if available
EpisodeCode sequence checked by CB-06 if used
LogCode sequence checked by CB-05 if used
SemanticHexagram refs checked by CB-07 if used
route evidence checked by CB-04 if used
candidate pruning recorded
ranking evidence recorded
output classification declared
RetrievalTrace generated
no direct Memory mutation performed
```

---

## 29. Out of Scope

CONST-04 不處理：

```text
具體 retrieval ranking formula
具體 indexing data structure
具體 MemoryTree implementation
完整 Retrieval Query Schema
完整 Retrieval Result Schema
完整 Retrieval Trace Schema
Learning mutation approval workflow
Prediction / Dreamer rollout algorithm
Python class implementation
UI layout
Codex prompt
```

這些由 Schema / Blueprint / Prompt 處理。

---

## 30. Machine-Readable Constitution Summary

```yaml
CONST-04:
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
    - CB-INDEX v2.2
    - CB-04 v2.2
    - CB-05 v2.0
    - CB-06 v2.0
    - CB-07 v2.0

  retrieval_authority:
    mode: read_only
    primary_key: EpisodeCode sequence
    auxiliary_evidence:
      - LogCode sequence
      - LogSequence
      - external_transition / basin_route_evidence motif
      - route candidate match
      - SemanticHexagram sequence
      - duration
      - context tag
      - agent identity

  immutable_rules:
    - retrieval_is_read_only
    - retrieval_must_not_directly_modify_memory
    - episodecode_sequence_is_primary_key
    - episodecode_is_lossy_and_must_not_replace_logsequence
    - pruning_reduces_candidate_set_not_memory_tree
    - retrieval_hit_is_not_official_count_update
    - pattern_match_does_not_update_pattern
    - impression_match_does_not_update_impression
    - semantic_hexagram_is_explanation_not_truth_finalizer
    - route_candidate_is_auxiliary_evidence_not_boundary_rule
    - basin_route_evidence_must_not_be_treated_as_log_pair_external_transition
    - hypothetical_retrieval_must_remain_hypothetical
    - cross_agent_retrieval_requires_scope_marker
    - learning_candidate_handoff_required_for_mutation

  required_outputs:
    - retrieval_result
    - retrieval_trace
    - output_classification

  forbidden_operations:
    - direct_episode_creation
    - direct_pattern_creation
    - direct_impression_creation
    - direct_support_count_update
    - direct_occurrence_count_update
    - memorytree_deletion_by_pruning
    - no_match_deletion
```

---

## 31. Quick Check

核心判斷：

```text
Retrieval hit != Memory update
```

例如：

```text
某 Impression 被命中 1 次
```

不代表：

```text
Impression.occurrence_count += 1
```

只能產生：

```text
count_update_candidate
```

是否正式更新，交給 Learning Gate。

另一個核心判斷：

```text
Pruning = 刪掉本次候選
```

不是：

```text
刪掉 MemoryTree 裡的記憶
```

最後：

```text
SemanticHexagram 可以解釋 Retrieval
但不能決定 Memory truth
```
