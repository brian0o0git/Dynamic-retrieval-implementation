# CONST-03 Pattern-Impression Constitution

```text
Document Type: Constitution
Constitution ID: CONST-03
Name: Pattern-Impression Constitution
Version: v2.2
Status: Draft for Constitution Regeneration
Supersedes:
  - CONST-03-Pattern-Impression-Constitution-v2_1-0714-MEMORY.md
  - CONST-03-Pattern-Impression-Constitution-v2_0-0714-MEMORY.md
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
  - 定義 Pattern 與 Impression 的成立條件與責任邊界
  - 固定 Pattern 必須由 EpisodeSequence / Episode structure 推出
  - 固定 Impression 必須由 Pattern occurrence / Pattern tree 收斂推出
  - 禁止 Pattern / Impression 直接覆寫原始 Episode 或 Log
  - 固定 Pattern / Impression 必須保留來源追溯
  - 固定 Pattern promotion / Impression update 必須經過 Learning Gate 或人工審核
  - 固定 Pattern 的來源 Episode 必須是 CONST-02 v2.2 定義的 finalized EpisodeInstance
```

---

## 1. Purpose

CONST-03 是 Pattern / Impression 憲法。

它負責細化 CONST-01 中與高階記憶結構有關的規則：

```text
Episode -> Pattern
Pattern -> Impression
Pattern promotion
Pattern confidence
Impression update
Impression frequency
source traceability
memory hierarchy integrity
```

CONST-03 不定義完整欄位。  
完整欄位應放在：

```text
Pattern Schema
Impression Schema
```

CONST-03 不定義具體演算法。  
具體流程應放在：

```text
Pattern-Impression Builder Blueprint
Learning-Mutation Blueprint
Retrieval Blueprint
```

---

## 1.1 Change Log from v2.0 to v2.1

| Change | Description |
|---|---|
| Updated dependency | CONST-03 依賴的 CONST-02 從 v2.0 更新為 v2.1 |
| Clarified source Episode requirement | Pattern 的來源 Episode 必須是 CONST-02 v2.2 定義的 finalized EpisodeInstance |
| Clarified finalized meaning | finalized Episode 可作 PatternCandidate 來源，但 finalized 不代表不可修正 |
| Added revalidation propagation | 若 finalized Episode 後續被 anomaly / deprecated，相關 Pattern / Impression 必須標記 needs_revalidation |

---

## 1.2 Change Log from v2.1 to v2.2

| Change | Description |
|---|---|
| Updated dependency | CONST-03 依賴的 CONST-02 從 v2.1 更新為 v2.2 |
| Added Log evidence preservation | Pattern source Episode 必須保留 LogInstance 的 `external_transition` 與 `basin_route_evidence` 分離語意 |
| Updated terminology | 將 `external_transition / basin_route_evidence` 類用語改為 `external_transition / basin_route_evidence` |
| Updated registry dependency | CB-INDEX 更新為 v2.2 |

---

## 2. Authority and Dependencies

CONST-03 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
```

CONST-03 必須引用下列 Codebook：

```text
CB-05 LogCode64 v2.0
CB-06 EpisodeCode64 v2.0
CB-07 SemanticHexagram64 v2.0
CB-INDEX v2.2
```

其中：

```text
CB-06 = EpisodeCode64 lookup authority
CB-07 = SemanticHexagram64 meaning reference authority
```

---

## 3. Core Definitions

### 3.1 EpisodeInstance

EpisodeInstance 是 Pattern 的唯一合法底層來源。

```text
EpisodeInstance = ordered LogSequence
```

EpisodeInstance 必須符合 CONST-02 的 LogSequence continuity rule。

---

### 3.2 EpisodeCode64

EpisodeCode64 可以作為 Pattern 比對與統計的 key。

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

但 EpisodeCode64 是 lossy summary。

因此：

```text
EpisodeCode 相同 != EpisodeInstance 相同
```

Pattern 不得只依賴 EpisodeCode 而丟棄來源 EpisodeInstance。

---

### 3.3 Pattern

Pattern 是 Episode 層級之上的可辨識結構。

```text
Pattern = EpisodeSequence / EpisodeStructure / repeated traversal motif
```

Pattern 不是單一 EpisodeCode。

Pattern 必須保留來源 Episode references。

---

### 3.4 Impression

Impression 是 Pattern 層級之上的記憶印象或 Pattern tree 收斂結果。

```text
Impression = PatternOccurrence aggregation / PatternTree / high-level memory impression
```

Impression 不得直接由 raw observation 生成。

Impression 必須能追溯來源 Pattern 與 Episode。

---

## 4. Memory Hierarchy Preservation Rule

Memory hierarchy 必須保持：

```text
RegimeObservation
  -> LogInstance
    -> EpisodeInstance
      -> Pattern
        -> Impression
```

禁止：

```text
RegimeObservation -> Pattern
RegimeObservation -> Impression
LogInstance -> Pattern
LogInstance -> Impression
EpisodeCode -> Impression
SemanticHexagram -> Impression
```

高階記憶必須由低階記憶逐層形成。

---

## 4.1 Finalized Episode Source Rule

Pattern 的合法來源 Episode 必須是 CONST-02 v2.2 定義的 finalized EpisodeInstance。

```text
finalized EpisodeInstance = accepted for downstream memory use under current evidence
```

這代表該 Episode 已通過：

```text
all logs finalized
LogSequence continuity checked
EpisodeCode64 resolved by CB-06
full LogSequence preserved
audit state recorded
```

但 finalized Episode 不代表：

```text
絕對真理
永遠不可修正
永遠不可 deprecated
```

因此 Pattern 可以使用 finalized Episode 作為來源，但必須保留：

```text
source_episode_refs
source_episode_versions
source_episode_audit_refs
```

若來源 Episode 後續被標記：

```text
anomalous
needs_revalidation
deprecated
superseded
```

相關 Pattern / Impression 必須被標記：

```text
needs_revalidation
```

不得默默維持為完全穩定狀態。

---

## 4.2 Log Evidence Preservation Rule

Pattern 的 source_episode_refs 必須保留 EpisodeInstance 的完整 LogSequence。

LogSequence 中每個 LogInstance 必須保留：

```text
external_transition
basin_route_evidence when available
observed_atomic_route when available
transition_validation
```

Pattern signature 可以摘要這些資訊，但不得把 `basin_route_evidence` 誤當成 Log pair 的 `external_transition`。

---

## 5. Pattern Formation Rule

Pattern 只能由 EpisodeInstance 或 EpisodeSequence 形成。

合法來源：

```text
finalized EpisodeInstance as defined by CONST-02 v2.2
validated EpisodeSequence composed of finalized EpisodeInstances
audited historical Episode set
LearningCandidate approved by Learning Gate
```

非法來源：

```text
raw RegimeObservation
single unresolved LogInstance
pending Episode
PredictionCandidate
Hypothetical rollout
SemanticHexagram alone
```

---

## 6. Pattern Candidate Rule

新發現的結構一開始只能是：

```text
PatternCandidate
```

PatternCandidate 不等於正式 Pattern。

PatternCandidate 必須經過：

```text
source episode validation
minimum support check
consistency check
non-duplication check
Learning Gate approval
```

才可 promotion 成正式 Pattern。

---

## 7. Pattern Promotion Rule

Pattern promotion 是從 PatternCandidate 變成正式 Pattern 的行為。

Pattern promotion 必須至少滿足：

```text
source Episodes finalized
Episode references preserved
pattern signature resolved
support count above threshold or manually approved
confidence initialized
audit record created
Learning Gate approved
```

禁止無 audit trail 的 Pattern promotion。

禁止 Retrieval 直接 promotion Pattern。

禁止 Prediction 直接 promotion Pattern。

---

## 8. Pattern Identity Rule

Pattern identity 不得只由自然語言描述決定。

Pattern identity 至少應包含：

```text
pattern_id
pattern_signature
episode_code_sequence signature
source_episode_refs
version
```

Pattern identity 可以使用下列資訊輔助：

```text
EpisodeCode64 sequence
LogCode64 sequence summary
SemanticHexagram sequence
external_transition / basin_route_evidence motif summary
temporal order
frequency / support count
```

但不得只使用：

```text
SemanticHexagram text
UI label
human-readable name
```

---

## 9. Pattern Signature Rule

Pattern signature 是 Pattern 的可比對表示。

Pattern signature 可以包含：

```text
EpisodeCode sequence
LogCode sequence abstraction
SemanticHexagram sequence
route motif sequence
duration bin
outcome class
context tag
```

但 Pattern signature 不得刪除來源 Episode reference。

因此：

```text
Pattern signature = retrieval / matching key
source_episode_refs = traceability evidence
```

兩者不可互相取代。

---

## 10. Pattern Traceability Rule

每個正式 Pattern 必須可追溯到來源 Episode。

至少必須保留：

```text
source_episode_refs
source_episode_codes
source_time_range or occurrence range
promotion_reason
promotion_audit_id
```

禁止生成無來源 Episode 的 Pattern。

若來源 Episode 後續被標記 anomaly，Pattern 必須被標記：

```text
needs_revalidation
```

---

## 11. Pattern Confidence Rule

Pattern confidence 是 Pattern 穩定性的估計，不是事實真值。

Pattern confidence 可以受下列因素影響：

```text
support count
episode consistency
route consistency
semantic consistency
recency
contradiction count
manual audit
```

Pattern confidence 不得單獨作為 Memory mutation 權限。

提高或降低 confidence 必須留下 audit trace。

---

## 12. Pattern Update Rule

Pattern 可以更新，但不得覆寫來源 Episode。

合法 Pattern update：

```text
increase support count
append new source_episode_ref
update confidence
add semantic explanation
add route motif summary
mark needs_revalidation
deprecate duplicate Pattern
```

禁止 Pattern update：

```text
改寫來源 Episode content
刪除原始 LogSequence
改寫 Codebook
改寫 Constitution
無 audit trail 地替換 Pattern signature
```

---

## 13. Pattern Deduplication Rule

若新 PatternCandidate 與既有 Pattern 高度相似，不得直接重複建立正式 Pattern。

必須執行：

```text
similarity check
existing Pattern comparison
merge candidate review
audit decision
```

可行結果：

```text
merge into existing Pattern
create new Pattern
mark as variant
reject as duplicate
keep as candidate
```

Deduplication 不得刪除原始 Episode。

---

## 14. Pattern Variant Rule

Pattern 可以有 variant。

variant 是同一高階結構下的可辨識分支。

例如：

```text
same EpisodeCode boundary
different LogSequence
same semantic summary
different external_transition / basin_route_evidence motif
```

Pattern variant 必須保留：

```text
variant_id
parent_pattern_id
variant_signature
source_episode_refs
difference_summary
```

禁止把 variant 直接覆蓋成 parent Pattern。

---

## 15. Impression Formation Rule

Impression 只能由 Pattern 或 PatternOccurrence 形成。

合法來源：

```text
approved Pattern
Pattern occurrence sequence
Pattern tree aggregation
audited Pattern cluster
Learning Gate approved aggregation
```

非法來源：

```text
single raw observation
single unresolved Log
pending Episode
unapproved PatternCandidate
PredictionCandidate
SemanticHexagram alone
```

---

## 16. Impression Candidate Rule

新形成的高階印象一開始只能是：

```text
ImpressionCandidate
```

ImpressionCandidate 不等於正式 Impression。

ImpressionCandidate 必須經過：

```text
source Pattern validation
minimum support check
cluster consistency check
Learning Gate approval
audit record creation
```

才可 promotion 成正式 Impression。

---

## 17. Impression Identity Rule

Impression identity 不得只由自然語言名稱決定。

Impression identity 至少應包含：

```text
impression_id
impression_signature
source_pattern_refs
source_episode_refs indirect or direct
version
```

Impression 可以有 human-readable name，但名稱不是 identity 的唯一依據。

---

## 18. Impression Traceability Rule

每個正式 Impression 必須能追溯：

```text
source_pattern_refs
source_episode_refs
source_episode_codes
formation_reason
formation_audit_id
```

Impression 不得成為無來源的抽象標籤。

若來源 Pattern 被 deprecate / anomaly / revalidation，Impression 必須被標記：

```text
needs_revalidation
```

---

## 19. Impression Update Rule

Impression 可以更新，但不得修改來源 Pattern 或 Episode 的原始內容。

合法 Impression update：

```text
increase occurrence count
append source_pattern_ref
update confidence
update recency
add explanation
mark stable / unstable / deprecated
mark needs_revalidation
```

禁止 Impression update：

```text
刪除來源 Pattern
改寫來源 Episode
改寫來源 LogSequence
直接修改 Codebook
直接修改 Constitution
無 audit trail 地改變 identity
```

---

## 20. PatternTree Rule

Impression 可以使用 PatternTree 表示。

PatternTree 是 Pattern 之間的聚合結構。

PatternTree 節點可以是：

```text
Pattern
PatternVariant
PatternCluster
ImpressionNode
```

PatternTree 不得直接包含 raw RegimeObservation 作為正式高階節點。

PatternTree 的每個正式節點都必須可追溯到來源 Pattern / Episode。

---

## 21. Frequency and Count Rule

Pattern / Impression 可以記錄 frequency / occurrence count。

但 count 不得代表絕對真理。

Count 只能代表：

```text
observed support
retrieved match count
approved occurrence count
```

Count update 必須區分：

```text
retrieval hit
new evidence
approved learning update
manual audit update
```

Retrieval hit 不得直接增加正式 occurrence count，除非通過 Learning Gate。

---

## 22. Retrieval Interaction Rule

Retrieval 可以讀取 Pattern / Impression。

Retrieval 可以產生：

```text
matched_pattern
matched_impression
candidate_rank
explanation
retrieval_trace
```

Retrieval 不得直接：

```text
新增 Pattern
新增 Impression
提升 Pattern confidence
提升 Impression count
修改 PatternTree
```

Retrieval 若發現新規律，只能提交：

```text
PatternCandidate
ImpressionCandidate
LearningCandidate
```

是否寫入由 CONST-05 Learning-Mutation Constitution 決定。

---

## 23. Prediction Interaction Rule

Prediction / Simulation / Dreamer rollout 產生的是 hypothetical data。

Prediction 可以提出：

```text
PredictedPattern
HypotheticalImpression
ExpectedPatternContinuation
PredictionError
```

但不得直接建立正式 Pattern / Impression。

Prediction result 若要進入 Memory，必須先轉成 LearningCandidate，並通過 Learning Gate。

---

## 24. SemanticHexagram Interaction Rule

SemanticHexagram 可以協助 Pattern / Impression 解釋。

合法用途：

```text
semantic label
human-readable explanation
UI display
retrieval explanation
cluster explanation
```

非法用途：

```text
用 SEMHEX 直接建立 Pattern
用 SEMHEX 直接建立 Impression
用 SEMHEX 覆蓋 EpisodeCode sequence
用 SEMHEX 取代 source_episode_refs
```

---

## 25. Anomaly Propagation Rule

若來源 Episode 或 Pattern 被標記 anomaly，相關高階結構必須被標記：

```text
needs_revalidation
```

可能影響：

```text
Pattern confidence
Pattern support count
Impression confidence
Impression occurrence count
PatternTree stability
```

但 anomaly propagation 不得自動刪除 Pattern / Impression。

刪除或 deprecate 必須經過 Learning Gate 或人工審核。

---

## 26. Deprecation Rule

Pattern / Impression 可以被 deprecate，但不得硬刪除來源。

Deprecation 必須記錄：

```text
deprecated_target
reason
replacement_ref if any
affected_source_refs
audit_id
timestamp
```

Deprecated Pattern / Impression 可以被 retrieval 讀取，但必須標記狀態。

---

## 27. Forbidden Operations

以下操作禁止：

```text
1. 由 raw RegimeObservation 直接建立 Pattern。
2. 由 raw RegimeObservation 直接建立 Impression。
3. 由 single LogInstance 直接建立 Impression。
4. 由 pending Episode 建立正式 Pattern。
5. 由 PatternCandidate 直接建立正式 Impression。
6. 用 EpisodeCode 取代來源 EpisodeInstance。
7. 用 SemanticHexagram 取代 Pattern identity。
8. 用 Retrieval hit 直接增加正式 occurrence count。
9. 用 Prediction result 直接建立正式 Pattern / Impression。
10. 更新 Pattern / Impression 時刪除來源 Episode / Pattern。
11. 無 audit trail 地 promotion / merge / deprecate。
```

---

## 28. Minimal Validation Requirements

### 28.1 Pattern validation

每個正式 Pattern 至少必須通過：

```text
source Episodes finalized
source_episode_refs exists
EpisodeCode sequence exists
Pattern signature exists
Pattern identity exists
support count valid
confidence initialized
promotion audit exists
not directly generated from raw observation
```

---

### 28.2 Impression validation

每個正式 Impression 至少必須通過：

```text
source Pattern refs exists
source Episode traceability exists
Impression signature exists
Impression identity exists
occurrence count valid
confidence initialized
formation audit exists
not directly generated from raw observation
not directly generated from PredictionCandidate
```

---

## 29. Out of Scope

CONST-03 不處理：

```text
Log boundary rule
Episode boundary rule
external_transition / basin_route_evidence atomic legality
Retrieval ranking algorithm
Learning mutation detailed workflow
Prediction / Dreamer rollout workflow
完整 Pattern Schema 欄位
完整 Impression Schema 欄位
Python class implementation
UI layout
Codex prompt
```

這些由其他 Constitution / Schema / Blueprint 負責。

---

## 30. Machine-Readable Constitution Summary

```yaml
CONST-03:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\constitution"
  version: v2.2
  parent_constitution:
    - CONST-01 VET-C Memory Core Constitution v2.0

  depends_on:
    - CONST-01 v2.0
    - CONST-02 v2.2
    - CB-INDEX v2.2
    - CB-05 v2.0
    - CB-06 v2.0
    - CB-07 v2.0

  core_hierarchy:
    - EpisodeInstance
    - Pattern
    - Impression

  immutable_rules:
    - pattern_source_episode_must_be_finalized_episode_instance_as_defined_by_CONST02_v2_2
    - pattern_source_logsequence_must_preserve_external_transition_and_basin_route_evidence
    - finalized_episode_is_downstream_eligible_not_absolute_truth
    - pattern_must_derive_from_episode_instance_or_episode_sequence
    - pattern_candidate_is_not_formal_pattern
    - pattern_promotion_requires_learning_gate_or_audit
    - pattern_must_preserve_source_episode_refs
    - pattern_signature_must_not_replace_source_refs
    - impression_must_derive_from_pattern_or_pattern_occurrence
    - impression_candidate_is_not_formal_impression
    - impression_promotion_requires_learning_gate_or_audit
    - impression_must_preserve_source_pattern_refs
    - impression_must_trace_to_source_episodes
    - retrieval_must_not_directly_update_pattern_or_impression
    - prediction_must_not_directly_create_pattern_or_impression
    - semantic_hexagram_is_explanation_not_identity
    - anomaly_must_propagate_as_needs_revalidation
    - deprecation_must_preserve_source_refs

  required_validations:
    pattern:
      - source_episodes_finalized
      - source_episode_refs_exist
      - pattern_signature_exists
      - support_count_valid
      - confidence_initialized
      - promotion_audit_exists
    impression:
      - source_pattern_refs_exist
      - source_episode_traceability_exists
      - impression_signature_exists
      - occurrence_count_valid
      - confidence_initialized
      - formation_audit_exists
```

---

## 31. Quick Check

核心判斷：

```text
Episode -> Pattern -> Impression
```

不可跳成：

```text
Observation -> Impression
```

另一個核心判斷：

```text
EpisodeCode sequence 可以幫助 Pattern matching
```

但不得取代：

```text
source_episode_refs
```

最後：

```text
Retrieval hit 不等於正式 occurrence count update
Prediction result 不等於正式 Pattern / Impression
```
