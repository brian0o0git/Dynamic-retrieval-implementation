# SCHEMA-04 Pattern Schema

```text
Document Type: Schema
Schema ID: SCHEMA-04
Name: Pattern Schema
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Data Contract
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0
  - CONST-03 Pattern-Impression Constitution v2.2

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 定義 Pattern 的資料格式
  - 固定 Pattern 必須由 finalized EpisodeInstance 聚合而成
  - 固定 Pattern 只能保存 recurring structure，不得取代 source Episode
  - 固定 Pattern 必須保留 source_episode_refs 與 source LogSequence 可追溯性
  - 固定 Pattern 不得把 basin_route_evidence 誤當成 external_transition
  - 固定 Pattern 不得直接升級成 Impression，必須通過 promotion rule
```

---

## 1. Purpose

SCHEMA-04 定義 `Pattern` 的最小資料契約。

Pattern 是多個 finalized EpisodeInstance 中反覆出現的結構摘要。

它表示：

```text
多個 EpisodeInstance 之間共同出現的 sequence / transition / semantic / route motif。
```

它不表示：

```text
單一 EpisodeInstance
Impression
RetrievalResult
MutationRecord
PredictionCandidate
```

Pattern 的核心責任是：

```text
保存可重複出現的結構。
保留來源 Episode。
提供 Impression promotion 的候選基礎。
```

---

## 2. Authority and Dependencies

SCHEMA-04 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-INDEX Constitution Registry Manifest v2.1
```

SCHEMA-04 必須引用：

```text
CB-INDEX v2.2
CB-05 LogCode64 Codebook v2.0
CB-06 EpisodeCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-03 EpisodeInstance Schema v1.0
```

SCHEMA-04 不直接依賴：

```text
SCHEMA-01 RegimeObservation Schema
SCHEMA-02 LogInstance Schema
```

但 Pattern 必須可經由 source EpisodeInstance 追溯回 source LogInstance。

---

## 3. Core Object

```yaml
Pattern:
  schema_id: SCHEMA-04
  schema_version: v1.0

  pattern_id: string
  pattern_state: enum
  pattern_kind: enum

  agent_scope:
    agent_id: string | null
    scope_policy: enum

  source_episodes:
    source_episode_refs:
      - SourceEpisodeRef
    source_episode_count: integer
    source_episode_selection_policy: enum
    source_episode_window: SourceEpisodeWindow | null

  pattern_signature:
    signature_id: string
    signature_kind: enum
    episode_code_sequence: list[string]
    log_code_motif_sequence: list[string] | null
    semantic_hexagram_sequence: list[string] | null
    external_transition_summary: list[ExternalTransitionSummary] | null
    basin_route_evidence_summary: list[BasinRouteEvidenceSummary] | null
    context_tags: list[string]

  support_metrics:
    support_count: integer
    occurrence_count: integer
    first_seen_at: datetime | null
    last_seen_at: datetime | null
    confidence: float | null
    confidence_method: string | null

  validation:
    all_source_episodes_exist: boolean
    all_source_episodes_finalized: boolean
    source_logsequence_preserved: boolean
    transition_evidence_boundary_preserved: boolean
    no_direct_impression_write: boolean
    validation_state: enum
    validation_notes: string | null

  promotion:
    impression_candidate_allowed: boolean
    promotion_state: enum
    promotion_reason: string | null
    impression_ref: string | null

  lifecycle:
    created_at: datetime
    updated_at: datetime | null
    deprecated: boolean
    superseded_by: string | null
    needs_revalidation: boolean

  audit:
    created_by: string | null
    updated_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap
    audit_notes: string | null
```

---

## 4. Required Fields

每一筆 Pattern 至少必須有：

```text
schema_id
schema_version
pattern_id
pattern_state
pattern_kind
agent_scope
source_episodes
pattern_signature
support_metrics
validation
promotion
lifecycle
audit
```

若 `pattern_state = approved`，則必須有：

```text
source_episodes.source_episode_refs 至少一筆
source_episodes.source_episode_count >= 1
pattern_signature.signature_id
pattern_signature.signature_kind
support_metrics.support_count >= 1
validation.all_source_episodes_exist = true
validation.all_source_episodes_finalized = true
validation.source_logsequence_preserved = true
validation.transition_evidence_boundary_preserved = true
validation.no_direct_impression_write = true
```

---

## 5. Field Definitions

### 5.1 schema_id

固定值：

```text
SCHEMA-04
```

---

### 5.2 schema_version

目前固定值：

```text
v1.0
```

---

### 5.3 pattern_id

Pattern instance 的唯一 ID。

建議格式：

```text
PAT-00000001
PAT-YYYYMMDD-000001
```

不得使用：

```text
EP-xx
LOG-xx
SEMHEX-xx
IMP-xx
```

---

### 5.4 pattern_state

合法值：

```text
candidate
approved
rejected
anomalous
deprecated
superseded
needs_revalidation
```

語意：

| State | Meaning |
|---|---|
| candidate | 可能存在 Pattern，但尚未通過檢查 |
| approved | 已通過 Pattern validation，可供 Retrieval / ImpressionCandidate 使用 |
| rejected | 不成立的 Pattern candidate |
| anomalous | 有異常但保留供 audit / debug |
| deprecated | 不再作為穩定來源，但保留歷史 |
| superseded | 已被另一個 Pattern 取代 |
| needs_revalidation | 來源 Episode 或規則變動後需要重新驗證 |

Pattern 不使用 `finalized`。

`finalized` 是 LogInstance / EpisodeInstance 的語意。Pattern 使用 `approved` 表示已通過 Pattern 層 validation。

---

### 5.5 pattern_kind

合法值：

```text
episode_code_sequence
log_code_motif
semantic_motif
external_transition_motif
basin_route_motif
contextual_pattern
hybrid
```

說明：

| Kind | Meaning |
|---|---|
| episode_code_sequence | 以 EpisodeCode sequence 為主要特徵 |
| log_code_motif | 以 LogCode motif 為主要特徵 |
| semantic_motif | 以 SemanticHexagram sequence 為主要特徵 |
| external_transition_motif | 以 Log pair external_transition 的變化模式為主要特徵 |
| basin_route_motif | 以 CB-04 basin_route_evidence / observed_atomic_route 的相似性為輔助特徵 |
| contextual_pattern | 以情境標籤或 agent scope 為主要特徵 |
| hybrid | 混合多種 signature |

---

## 6. Agent Scope

```yaml
agent_scope:
  agent_id: string | null
  scope_policy: single_agent | cross_agent | global | unknown
```

若 Pattern 來自單一 Agent，建議：

```text
scope_policy = single_agent
agent_id = AGENT-xxx
```

若 Pattern 來自多 Agent 共同統計：

```text
scope_policy = cross_agent
agent_id = null
```

不得在沒有 agent scope policy 的情況下混合不同 Agent 的記憶。

---

## 7. Source Episodes

### 7.1 source_episode_refs

```yaml
SourceEpisodeRef:
  episode_instance_ref: string
  episode_code_ref: string
  episode_state_at_capture: finalized
  source_weight: float | null
  captured_at: datetime
```

`episode_instance_ref` 必須引用 SCHEMA-03 的 EpisodeInstance。

若 Pattern 使用的來源 Episode 後續被標記：

```text
deprecated
superseded
anomalous
needs_revalidation
```

則 Pattern 必須同步標記：

```text
needs_revalidation = true
```

---

### 7.2 source_episode_count

```yaml
source_episode_count: integer
```

必須等於：

```text
len(source_episode_refs)
```

---

### 7.3 source_episode_selection_policy

合法值：

```text
exact_match
similarity_threshold
manual_audited
retrieval_candidate
learning_gate_approved
hybrid
```

Pattern 來源若來自 Retrieval，只能先成為 candidate。

正式 approved 必須經過 Pattern validation 或 Learning Gate。

---

## 8. Pattern Signature

PatternSignature 是 Pattern 的核心摘要。

```yaml
pattern_signature:
  signature_id: string
  signature_kind: enum
  episode_code_sequence: list[string]
  log_code_motif_sequence: list[string] | null
  semantic_hexagram_sequence: list[string] | null
  external_transition_summary: list[ExternalTransitionSummary] | null
  basin_route_evidence_summary: list[BasinRouteEvidenceSummary] | null
  context_tags: list[string]
```

---

### 8.1 episode_code_sequence

```yaml
episode_code_sequence:
  - EP-17
  - EP-21
```

用途：

```text
用 EpisodeCode64 的序列表示 Pattern 的高層輪廓。
```

禁止：

```text
只保存 episode_code_sequence 而丟掉 source_episode_refs。
```

---

### 8.2 log_code_motif_sequence

```yaml
log_code_motif_sequence:
  - LOG-21
  - LOG-33
```

用途：

```text
保存來源 Episode 中常見的 LogCode motif。
```

注意：

```text
LogCode motif 是摘要。
它不能取代 source Episode 的完整 LogSequence。
```

---

### 8.3 semantic_hexagram_sequence

```yaml
semantic_hexagram_sequence:
  - SEMHEX-21
  - SEMHEX-33
```

用途：

```text
提供語意摘要與 human-readable explanation。
```

禁止用途：

```text
用 SemanticHexagram 決定 Pattern 是否成立
用 SemanticHexagram 取代 source_episode_refs
用 SemanticHexagram 取代 EpisodeCode / LogCode
```

---

### 8.4 external_transition_summary

```yaml
ExternalTransitionSummary:
  from_bagua: string
  to_bagua: string
  from_external_state: list[string]
  to_external_state: list[string]
  changed_axes: list[string]
  support_count: integer
```

用途：

```text
摘要來源 LogInstance 的 external_transition。
```

例如：

```yaml
from_bagua: 坎
to_bagua: 巽
from_external_state: [缺水, 過火, 缺木]
to_external_state: [過水, 過火, 缺木]
changed_axes: [水]
support_count: 5
```

---

### 8.5 basin_route_evidence_summary

```yaml
BasinRouteEvidenceSummary:
  bagua: string
  internal_mode: string | null
  route_source: CB-04
  route_motif: list[string]
  support_count: integer
  usage: auxiliary_evidence
```

用途：

```text
摘要來源 LogInstance 的 basin_route_evidence / observed_atomic_route。
```

核心限制：

```text
basin_route_evidence_summary 不得被當成 external_transition_summary。
```

也就是：

```text
坎 + 防守 route_path
不等於
坎 -> 巽 external_transition
```

---

### 8.6 context_tags

```yaml
context_tags:
  - navigation
  - avoidance
  - crowd_flow
```

context_tags 只能作為輔助索引，不得單獨決定 Pattern 成立。

---

## 9. Support Metrics

```yaml
support_metrics:
  support_count: integer
  occurrence_count: integer
  first_seen_at: datetime | null
  last_seen_at: datetime | null
  confidence: float | null
  confidence_method: string | null
```

### 9.1 support_count

表示有多少不同 source Episode 支持這個 Pattern。

必須滿足：

```text
support_count <= source_episode_count
support_count >= 0
```

若 `pattern_state = approved`：

```text
support_count >= 1
```

---

### 9.2 occurrence_count

表示 Pattern 在所有來源中出現的總次數。

`occurrence_count` 可以大於 `support_count`。

---

### 9.3 confidence

Pattern-level confidence。

範圍：

```text
0.0 <= confidence <= 1.0
```

它不等於：

```text
Episode confidence
Impression confidence
Retrieval score
Prediction confidence
```

---

## 10. Validation

```yaml
validation:
  all_source_episodes_exist: boolean
  all_source_episodes_finalized: boolean
  source_logsequence_preserved: boolean
  transition_evidence_boundary_preserved: boolean
  no_direct_impression_write: boolean
  validation_state: unchecked | valid | invalid | anomalous
  validation_notes: string | null
```

### 10.1 Required validation

Pattern validation 至少檢查：

```text
1. 所有 source_episode_refs 都存在。
2. 所有 source Episode 都是 finalized EpisodeInstance。
3. source_episode_count == len(source_episode_refs)。
4. source LogSequence 沒有被 Pattern 壓縮掉。
5. external_transition 與 basin_route_evidence 沒有混用。
6. Pattern 沒有直接寫入 Impression。
7. SemanticHexagram 只作為語意參照。
```

---

### 10.2 Transition evidence boundary

Pattern 必須保留 CONST-02 v2.2 的分層語意：

```text
external_transition = Log pair 的外部狀態轉換
basin_route_evidence = CB-04 route_path 的 basin internal route evidence
observed_atomic_route = 實際觀測 / 除錯記錄到的 atomic route
transition_validation = LogInstance validation result
```

Pattern 可以摘要這些資訊，但不得混用。

---

## 11. Promotion

Pattern 可以成為 ImpressionCandidate 的來源，但不能直接變成 Impression。

```yaml
promotion:
  impression_candidate_allowed: boolean
  promotion_state: blocked | candidate_allowed | submitted | approved_as_impression | rejected
  promotion_reason: string | null
  impression_ref: string | null
```

合法流程：

```text
Pattern
  -> ImpressionCandidate
    -> Impression validation / Learning Gate
      -> Impression
```

非法流程：

```text
Pattern
  -> direct Impression
```

---

## 12. Lifecycle

```yaml
lifecycle:
  created_at: datetime
  updated_at: datetime | null
  deprecated: boolean
  superseded_by: string | null
  needs_revalidation: boolean
```

若 source Episode 改變，Pattern 不得無痕修改。

必須採用：

```text
new version
superseded_by
deprecated
needs_revalidation
audit note
```

---

## 13. Audit

```yaml
audit:
  created_by: string | null
  updated_by: string | null
  codebook_versions:
    CB-INDEX: v2.2
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-03: v2.2
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-03: v1.0
    SCHEMA-04: v1.0
  audit_notes: string | null
```

---

## 14. Forbidden Fields / Forbidden Behavior

Pattern 不得包含或直接修改：

```text
raw RegimeObservation values
LogInstance endpoint_evidence
EpisodeInstance source Log refs
Impression occurrence_count as authority
Retrieval ranking score as authority
PredictionCandidate as fact
MutationRecord as automatic result
```

Pattern 禁止：

```text
1. 使用 candidate / pending Episode 作為 approved Pattern 的來源。
2. 只保存 EpisodeCode 而丟棄 source_episode_refs。
3. 只保存 Pattern signature 而丟棄 source trace。
4. 把 basin_route_evidence 當成 external_transition。
5. 用 SemanticHexagram 決定 Pattern 成立。
6. 直接寫入 Impression。
7. 因 Retrieval 命中就自動更新 support_count。
8. 無 audit trail 地修改 source_episode_refs。
```

---

## 15. Relationship to EpisodeInstance

合法路徑：

```text
finalized EpisodeInstance
  -> PatternCandidate
    -> approved Pattern
```

非法路徑：

```text
candidate EpisodeInstance
  -> approved Pattern
```

Pattern 必須保留 source Episode reference。

---

## 16. Relationship to Impression

Pattern 可以提供 ImpressionCandidate 的來源。

但 Impression 必須由 SCHEMA-05 定義。

Pattern 不得自行決定：

```text
Impression identity
Impression memory consolidation
Impression long-term abstraction
```

---

## 17. Relationship to Retrieval

Retrieval 可以讀取 approved Pattern。

Retrieval 可以使用 Pattern 的：

```text
pattern_signature
episode_code_sequence
log_code_motif_sequence
semantic_hexagram_sequence
external_transition_summary
basin_route_evidence_summary
context_tags
```

但 Retrieval 不得直接更新：

```text
support_count
occurrence_count
source_episode_refs
promotion_state
```

若 Retrieval 發現新 evidence，應產生：

```text
LearningCandidate
PatternUpdateCandidate
```

---

## 18. Relationship to Learning / Mutation

Pattern 的正式新增、更新、合併、淘汰，必須經過 Learning Gate 或同等憲法允許的 validation flow。

合法流程：

```text
LearningCandidate
  -> Learning Gate
    -> PatternMutationRecord
      -> Pattern updated / superseded
```

禁止：

```text
RetrievalResult -> direct Pattern mutation
PredictionError -> direct Pattern mutation
```

---

## 19. Relationship to Prediction / Simulation

Prediction / Simulation 可以產生：

```text
HypotheticalPattern
PatternPredictionCandidate
```

但不得直接產生：

```text
approved Pattern
```

若 Pattern 來自 simulation，必須標記：

```text
pattern_state = candidate
pattern_kind = hypothetical / simulation-derived
```

---

## 20. Example: Pattern from 坎巽 -> 巽乾 Episodes

```yaml
schema_id: SCHEMA-04
schema_version: v1.0
pattern_id: PAT-000001
pattern_state: approved
pattern_kind: hybrid

agent_scope:
  agent_id: AGENT-001
  scope_policy: single_agent

source_episodes:
  source_episode_refs:
    - episode_instance_ref: EPI-000001
      episode_code_ref: EP-17
      episode_state_at_capture: finalized
      source_weight: 1.0
      captured_at: "2026-07-14T10:35:00+08:00"
    - episode_instance_ref: EPI-000008
      episode_code_ref: EP-17
      episode_state_at_capture: finalized
      source_weight: 1.0
      captured_at: "2026-07-14T10:40:00+08:00"
  source_episode_count: 2
  source_episode_selection_policy: learning_gate_approved
  source_episode_window:
    first_seen_at: "2026-07-14T10:31:00+08:00"
    last_seen_at: "2026-07-14T10:40:00+08:00"

pattern_signature:
  signature_id: PSIG-000001
  signature_kind: hybrid
  episode_code_sequence:
    - EP-17
  log_code_motif_sequence:
    - LOG-21
    - LOG-33
  semantic_hexagram_sequence:
    - SEMHEX-21
    - SEMHEX-33
  external_transition_summary:
    - from_bagua: 坎
      to_bagua: 巽
      from_external_state: [缺水, 過火, 缺木]
      to_external_state: [過水, 過火, 缺木]
      changed_axes: [水]
      support_count: 2
    - from_bagua: 巽
      to_bagua: 乾
      from_external_state: [過水, 過火, 缺木]
      to_external_state: [過水, 過火, 過木]
      changed_axes: [木]
      support_count: 2
  basin_route_evidence_summary:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04
      route_motif: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
      support_count: 2
      usage: auxiliary_evidence
  context_tags:
    - transition_learning
    - route_evidence_available

support_metrics:
  support_count: 2
  occurrence_count: 2
  first_seen_at: "2026-07-14T10:31:00+08:00"
  last_seen_at: "2026-07-14T10:40:00+08:00"
  confidence: 0.86
  confidence_method: finalized_episode_recurrence

validation:
  all_source_episodes_exist: true
  all_source_episodes_finalized: true
  source_logsequence_preserved: true
  transition_evidence_boundary_preserved: true
  no_direct_impression_write: true
  validation_state: valid
  validation_notes: null

promotion:
  impression_candidate_allowed: true
  promotion_state: candidate_allowed
  promotion_reason: support_count_threshold_met
  impression_ref: null

lifecycle:
  created_at: "2026-07-14T10:41:00+08:00"
  updated_at: null
  deprecated: false
  superseded_by: null
  needs_revalidation: false

audit:
  created_by: PatternBuilder
  updated_by: null
  codebook_versions:
    CB-INDEX: v2.2
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-03: v2.2
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-03: v1.0
    SCHEMA-04: v1.0
  audit_notes: null
```

---

## 21. Minimal JSON-Like Contract

```json
{
  "schema_id": "SCHEMA-04",
  "schema_version": "v1.0",
  "pattern_id": "PAT-000001",
  "pattern_state": "approved",
  "pattern_kind": "hybrid",
  "agent_scope": {
    "agent_id": "AGENT-001",
    "scope_policy": "single_agent"
  },
  "source_episodes": {
    "source_episode_refs": [
      {
        "episode_instance_ref": "EPI-000001",
        "episode_code_ref": "EP-17",
        "episode_state_at_capture": "finalized",
        "source_weight": 1.0,
        "captured_at": "2026-07-14T10:35:00+08:00"
      }
    ],
    "source_episode_count": 1,
    "source_episode_selection_policy": "learning_gate_approved"
  },
  "pattern_signature": {
    "signature_id": "PSIG-000001",
    "signature_kind": "hybrid",
    "episode_code_sequence": ["EP-17"],
    "log_code_motif_sequence": ["LOG-21", "LOG-33"],
    "semantic_hexagram_sequence": ["SEMHEX-21", "SEMHEX-33"],
    "context_tags": ["transition_learning"]
  },
  "support_metrics": {
    "support_count": 1,
    "occurrence_count": 1,
    "confidence": 0.86,
    "confidence_method": "finalized_episode_recurrence"
  },
  "validation": {
    "all_source_episodes_exist": true,
    "all_source_episodes_finalized": true,
    "source_logsequence_preserved": true,
    "transition_evidence_boundary_preserved": true,
    "no_direct_impression_write": true,
    "validation_state": "valid",
    "validation_notes": null
  },
  "promotion": {
    "impression_candidate_allowed": true,
    "promotion_state": "candidate_allowed",
    "promotion_reason": "support_count_threshold_met",
    "impression_ref": null
  }
}
```

---

## 22. Validation Checklist

每筆 approved Pattern 至少檢查：

```text
1. schema_id == SCHEMA-04
2. pattern_id exists
3. pattern_state in allowed enum
4. source_episode_refs 至少一筆
5. source_episode_count == len(source_episode_refs)
6. 所有 source EpisodeInstance 存在
7. 所有 source EpisodeInstance 為 finalized
8. source LogSequence preserved
9. Pattern signature 不取代 source_episode_refs
10. external_transition_summary 與 basin_route_evidence_summary 未混用
11. SemanticHexagram 只作語意參照
12. support_count >= 1
13. occurrence_count >= support_count
14. no_direct_impression_write = true
15. audit.codebook_versions exists
16. audit.constitution_versions exists
17. audit.schema_versions exists
```

---

## 23. Machine-Readable Schema Summary

```yaml
SCHEMA-04:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  object_type: Pattern
  authority_level: data_contract

  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-03 v2.2
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-03 v1.0

  required_fields:
    - schema_id
    - schema_version
    - pattern_id
    - pattern_state
    - pattern_kind
    - agent_scope
    - source_episodes
    - pattern_signature
    - support_metrics
    - validation
    - promotion
    - lifecycle
    - audit

  immutable_rules:
    - pattern_requires_source_episode_refs
    - approved_pattern_requires_finalized_episode_sources
    - pattern_signature_must_not_replace_source_trace
    - episode_code_sequence_is_summary_not_source
    - semantic_hexagram_is_meaning_reference_only
    - external_transition_summary_must_be_separated_from_basin_route_evidence_summary
    - basin_route_evidence_must_not_be_treated_as_external_transition
    - pattern_must_not_directly_write_impression
    - retrieval_must_not_directly_update_pattern_support

  downstream_allowed_use:
    - retrieval_source
    - impression_candidate_source
    - learning_candidate_source
    - audit_debug_source

  downstream_forbidden_use:
    - direct_impression_without_promotion
    - direct_memory_mutation
    - direct_support_count_update_by_retrieval
    - direct_prediction_fact
```

---

## 24. Quick Check

Pattern 是：

```text
多個 finalized EpisodeInstance 的 recurring structure
```

不是：

```text
EpisodeInstance
Impression
RetrievalResult
```

Pattern 可以摘要：

```text
EpisodeCode sequence
LogCode motif
SemanticHexagram motif
external_transition summary
basin_route_evidence summary
```

但不能丟掉：

```text
source_episode_refs
source LogSequence trace
transition evidence boundary
```

核心規則：

```text
Pattern signature 是摘要。
source_episode_refs 才是來源證據。
```
