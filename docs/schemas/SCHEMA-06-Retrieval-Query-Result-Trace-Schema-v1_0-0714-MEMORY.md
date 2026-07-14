# SCHEMA-06 Retrieval Query / Result / Trace Schema

```text
Document Type: Schema
Schema ID: SCHEMA-06
Name: Retrieval Query / Result / Trace Schema
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Data Contract
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0
  - CONST-04 Retrieval Constitution v2.1

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 定義 RetrievalQuery / RetrievalResult / RetrievalTrace 的資料格式
  - 固定 Retrieval 是 read-only，不得直接修改 Memory
  - 固定 Retrieval 可讀取 Impression / Pattern / Episode / Log evidence，但不得新增或更新它們
  - 固定 Retrieval 可產生 LearningCandidate，但不得直接產生 MutationRecord
  - 固定 Retrieval 必須區分 external_transition similarity 與 basin_route_evidence similarity
  - 固定 RetrievalTrace 必須保留 query、candidate、filter、ranking、selected result 的可稽核紀錄
```

---

## 1. Purpose

SCHEMA-06 定義 Retrieval 系統的三個核心資料物件：

```text
RetrievalQuery
RetrievalResult
RetrievalTrace
```

它們分別表示：

```text
RetrievalQuery = 這次檢索要找什麼
RetrievalResult = 這次檢索回傳了什麼
RetrievalTrace = 這次檢索如何得到結果
```

Retrieval 的核心定位是：

```text
read-only memory access
```

Retrieval 可以讀取：

```text
Impression
Pattern
EpisodeInstance
LogInstance evidence
SemanticHexagram references
```

但不得直接修改：

```text
MemoryTree
Impression
Pattern
Episode
Log
support_count
occurrence_count
confidence
stability_score
```

---

## 2. Authority and Dependencies

SCHEMA-06 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
CONST-05 Learning-Mutation Constitution v2.1
CONST-INDEX Constitution Registry Manifest v2.1
```

SCHEMA-06 必須引用：

```text
CB-INDEX v2.2
CB-04 Route Candidate / Cycle Path Codebook v2.2
CB-05 LogCode64 Codebook v2.0
CB-06 EpisodeCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-02 LogInstance Schema v1.0
SCHEMA-03 EpisodeInstance Schema v1.0
SCHEMA-04 Pattern Schema v1.0
SCHEMA-05 Impression Schema v1.0
```

SCHEMA-06 不得定義正式 mutation 格式。  
正式 Learning / Mutation 格式應由 SCHEMA-07 定義。

---

## 3. Core Objects

SCHEMA-06 包含三個主要 object：

```yaml
RetrievalQuery:
  schema_id: SCHEMA-06
  schema_version: v1.0
  query_id: string
  query_state: enum
  query_kind: enum
  requester:
    agent_id: string | null
    requester_type: enum | string
    request_context_ref: string | null
  query_input:
    input_mode: enum
    episode_code_refs: list[string]
    log_code_refs: list[string]
    semantic_hexagram_refs: list[string]
    external_transition_query: list[ExternalTransitionQuery] | null
    basin_route_evidence_query: list[BasinRouteEvidenceQuery] | null
    context_tags: list[string]
    raw_text_query: string | null
  search_scope:
    memory_scope: enum
    agent_scope_policy: enum
    include_impressions: boolean
    include_patterns: boolean
    include_episodes: boolean
    include_logs: boolean
    include_deprecated: boolean
    include_anomalous: boolean
  ranking_policy:
    ranking_method: enum
    weights: RetrievalWeightMap
    max_results: integer
    score_threshold: float | null
  safety_policy:
    read_only_enforced: boolean
    allow_learning_candidate_output: boolean
    allow_direct_mutation: false
  audit:
    created_at: datetime
    created_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap

RetrievalResult:
  schema_id: SCHEMA-06
  schema_version: v1.0
  result_id: string
  query_ref: string
  result_state: enum
  selected_items:
    - RetrievalResultItem
  result_summary:
    top_match_ref: string | null
    top_match_type: enum | null
    result_count: integer
    empty_result_reason: string | null
  learning_candidate:
    learning_candidate_allowed: boolean
    learning_candidate_ref: string | null
    learning_candidate_reason: string | null
  read_only_validation:
    memory_modified: false
    support_count_modified: false
    occurrence_count_modified: false
    mutation_record_created: false
  audit:
    created_at: datetime
    created_by: string | null

RetrievalTrace:
  schema_id: SCHEMA-06
  schema_version: v1.0
  trace_id: string
  query_ref: string
  result_ref: string | null
  trace_state: enum
  stages:
    query_normalization: TraceStage
    candidate_collection: CandidateCollectionStage
    filtering: FilteringStage
    scoring: ScoringStage
    ranking: RankingStage
    result_selection: ResultSelectionStage
  evidence_boundary_check:
    external_transition_similarity_used: boolean
    basin_route_evidence_similarity_used: boolean
    evidence_types_not_mixed: boolean
    route_evidence_is_boundary_decider: false
  audit:
    created_at: datetime
    created_by: string | null
```

---

## 4. Required Fields

### 4.1 RetrievalQuery required fields

每一筆 RetrievalQuery 至少必須有：

```text
schema_id
schema_version
query_id
query_state
query_kind
requester
query_input
search_scope
ranking_policy
safety_policy
audit
```

---

### 4.2 RetrievalResult required fields

每一筆 RetrievalResult 至少必須有：

```text
schema_id
schema_version
result_id
query_ref
result_state
selected_items
result_summary
learning_candidate
read_only_validation
audit
```

---

### 4.3 RetrievalTrace required fields

每一筆 RetrievalTrace 至少必須有：

```text
schema_id
schema_version
trace_id
query_ref
trace_state
stages
evidence_boundary_check
audit
```

若 RetrievalResult 已產生，則必須有：

```text
result_ref
```

---

## 5. RetrievalQuery

### 5.1 query_id

RetrievalQuery 的唯一 ID。

建議格式：

```text
RQ-00000001
RQ-YYYYMMDD-000001
```

不得使用：

```text
LOG-xx
EP-xx
PAT-xx
IMP-xx
```

---

### 5.2 query_state

合法值：

```text
created
normalized
executed
completed
failed
anomalous
```

---

### 5.3 query_kind

合法值：

```text
episode_code_lookup
log_code_lookup
semantic_lookup
external_transition_lookup
basin_route_lookup
contextual_lookup
hybrid_memory_retrieval
debug_trace_retrieval
```

---

### 5.4 requester

```yaml
requester:
  agent_id: string | null
  requester_type: agent | human | dreamer | rssm | system | debug
  request_context_ref: string | null
```

若 Retrieval 來自 Dreamer / RSSM / Prediction，仍然只能 read-only。

不得因 requester 是內部模組就跳過憲法。

---

## 6. Query Input

```yaml
query_input:
  input_mode: enum
  episode_code_refs: list[string]
  log_code_refs: list[string]
  semantic_hexagram_refs: list[string]
  external_transition_query: list[ExternalTransitionQuery] | null
  basin_route_evidence_query: list[BasinRouteEvidenceQuery] | null
  context_tags: list[string]
  raw_text_query: string | null
```

### 6.1 input_mode

合法值：

```text
structured_codes
transition_evidence
semantic_text
context_tags
hybrid
debug
```

---

### 6.2 episode_code_refs

```yaml
episode_code_refs:
  - EP-17
```

必須引用 CB-06。

用途：

```text
以 EpisodeCode64 作為高層 retrieval key。
```

限制：

```text
EpisodeCode64 是 lossy summary。
使用 EP-code 檢索時，仍需回到 source EpisodeInstance / LogSequence 確認。
```

---

### 6.3 log_code_refs

```yaml
log_code_refs:
  - LOG-21
  - LOG-33
```

必須引用 CB-05。

用途：

```text
以 LogCode64 motif 作為 retrieval key。
```

限制：

```text
LogCode64 是 type，不是 LogInstance occurrence。
```

---

### 6.4 semantic_hexagram_refs

```yaml
semantic_hexagram_refs:
  - SEMHEX-21
  - SEMHEX-33
```

必須引用 CB-07。

用途：

```text
語意輔助檢索與人類可讀解釋。
```

禁止用途：

```text
用 SemanticHexagram 取代 EpisodeCode / LogCode / source evidence。
```

---

### 6.5 external_transition_query

```yaml
ExternalTransitionQuery:
  from_bagua: string | null
  to_bagua: string | null
  from_external_state: list[string] | null
  to_external_state: list[string] | null
  changed_axes: list[string] | null
```

用途：

```text
查找 Log pair 外部狀態轉換相似的 Memory object。
```

例如：

```yaml
from_bagua: 坎
to_bagua: 巽
from_external_state: [缺水, 過火, 缺木]
to_external_state: [過水, 過火, 缺木]
changed_axes: [水]
```

---

### 6.6 basin_route_evidence_query

```yaml
BasinRouteEvidenceQuery:
  bagua: string | null
  internal_mode: string | null
  route_source: CB-04
  route_motif: list[string] | null
  usage: auxiliary_evidence
```

用途：

```text
查找 basin internal route evidence 相似的 Memory object。
```

核心限制：

```text
basin_route_evidence_query 不得被當成 external_transition_query。
```

例如：

```text
坎 + 防守 route_path
不等於
坎 -> 巽 external_transition
```

---

## 7. Search Scope

```yaml
search_scope:
  memory_scope: impressions_first | patterns_first | episodes_first | full_memory | debug
  agent_scope_policy: same_agent_only | cross_agent_allowed | global_only | explicit
  include_impressions: boolean
  include_patterns: boolean
  include_episodes: boolean
  include_logs: boolean
  include_deprecated: boolean
  include_anomalous: boolean
```

預設建議：

```text
include_deprecated = false
include_anomalous = false
```

若 debug retrieval 需要包含 anomalous / deprecated，必須在 trace 中記錄理由。

---

## 8. Ranking Policy

```yaml
ranking_policy:
  ranking_method: weighted_sum | exact_match_first | semantic_first | episode_first | hybrid
  weights:
    impression_weight: float
    pattern_weight: float
    episode_code_weight: float
    log_code_weight: float
    semantic_weight: float
    external_transition_weight: float
    basin_route_evidence_weight: float
    context_weight: float
  max_results: integer
  score_threshold: float | null
```

### 8.1 Weight rule

所有 weight 必須可 audit。

若使用 weighted_sum，建議：

```text
0.0 <= each weight <= 1.0
```

權重不得讓輔助證據凌駕主要憲法邊界。

特別是：

```text
basin_route_evidence_weight 不得讓 basin_route_evidence 被當成 external_transition。
```

---

## 9. Safety Policy

```yaml
safety_policy:
  read_only_enforced: boolean
  allow_learning_candidate_output: boolean
  allow_direct_mutation: false
```

固定規則：

```text
allow_direct_mutation 必須為 false。
```

Retrieval 可以產生：

```text
LearningCandidate
PatternUpdateCandidate
ImpressionUpdateCandidate
AuditCandidate
```

但不得直接產生：

```text
MutationRecord
UpdatedPattern
UpdatedImpression
FinalizedEpisode
FinalizedLog
```

---

## 10. RetrievalResult

### 10.1 result_id

RetrievalResult 的唯一 ID。

建議格式：

```text
RR-00000001
RR-YYYYMMDD-000001
```

---

### 10.2 result_state

合法值：

```text
completed
empty
partial
failed
anomalous
```

---

### 10.3 selected_items

```yaml
RetrievalResultItem:
  rank: integer
  item_ref: string
  item_type: impression | pattern | episode | log
  item_state_at_retrieval: string
  score:
    total_score: float
    score_breakdown:
      impression_score: float | null
      pattern_score: float | null
      episode_code_score: float | null
      log_code_score: float | null
      semantic_score: float | null
      external_transition_score: float | null
      basin_route_evidence_score: float | null
      context_score: float | null
  matched_evidence:
    episode_code_refs: list[string]
    log_code_refs: list[string]
    semantic_hexagram_refs: list[string]
    external_transition_matches: list[string]
    basin_route_evidence_matches: list[string]
    context_matches: list[string]
  explanation:
    summary: string | null
    evidence_boundary_note: string | null
```

---

### 10.4 item_type

合法值：

```text
impression
pattern
episode
log
```

其中：

```text
log
```

只能作為 evidence-level result，不得被 Retrieval 直接改寫。

---

### 10.5 matched_evidence boundary

`external_transition_matches` 與 `basin_route_evidence_matches` 必須分開記錄。

禁止：

```text
把 basin_route_evidence_matches 寫入 external_transition_matches
```

---

### 10.6 read_only_validation

```yaml
read_only_validation:
  memory_modified: false
  support_count_modified: false
  occurrence_count_modified: false
  mutation_record_created: false
```

固定要求：

```text
以上四項必須全部為 false。
```

---

## 11. RetrievalTrace

RetrievalTrace 是 Retrieval 的 audit trail。

它必須回答：

```text
這次 query 如何被 normalize？
哪些 candidate 被收集？
哪些 candidate 被過濾？
每個 candidate 如何計分？
最後為什麼選出這些 result？
```

---

### 11.1 trace_id

RetrievalTrace 的唯一 ID。

建議格式：

```text
RT-00000001
RT-YYYYMMDD-000001
```

---

### 11.2 trace_state

合法值：

```text
recording
completed
failed
anomalous
```

---

### 11.3 query_normalization

```yaml
TraceStage:
  stage_state: completed | skipped | failed
  input_refs: list[string]
  output_refs: list[string]
  notes: string | null
```

query_normalization 應記錄：

```text
raw_text_query 如何變成 structured query
code refs 是否可由 codebooks 查得
semantic refs 是否只是輔助
```

---

### 11.4 candidate_collection

```yaml
CandidateCollectionStage:
  stage_state: completed | skipped | failed
  candidate_sources:
    impressions: integer
    patterns: integer
    episodes: integer
    logs: integer
  candidate_refs: list[string]
  notes: string | null
```

---

### 11.5 filtering

```yaml
FilteringStage:
  stage_state: completed | skipped | failed
  filters_applied:
    - filter_name: string
      filter_reason: string
      removed_count: integer
  remaining_candidate_count: integer
  notes: string | null
```

---

### 11.6 scoring

```yaml
ScoringStage:
  stage_state: completed | skipped | failed
  scoring_method: string
  scoring_records:
    - candidate_ref: string
      total_score: float
      score_breakdown: ScoreBreakdown
      evidence_boundary_note: string | null
  notes: string | null
```

---

### 11.7 ranking

```yaml
RankingStage:
  stage_state: completed | skipped | failed
  ranking_method: string
  ranked_candidate_refs: list[string]
  notes: string | null
```

---

### 11.8 result_selection

```yaml
ResultSelectionStage:
  stage_state: completed | skipped | failed
  selected_refs: list[string]
  rejected_refs: list[string]
  empty_result_reason: string | null
  notes: string | null
```

---

## 12. Evidence Boundary Check

```yaml
evidence_boundary_check:
  external_transition_similarity_used: boolean
  basin_route_evidence_similarity_used: boolean
  evidence_types_not_mixed: boolean
  route_evidence_is_boundary_decider: false
```

固定要求：

```text
evidence_types_not_mixed = true
route_evidence_is_boundary_decider = false
```

這是 SCHEMA-06 對 CONST-02 v2.2 / CONST-04 v2.1 的核心遵守點。

---

## 13. Forbidden Fields / Forbidden Behavior

RetrievalQuery / RetrievalResult / RetrievalTrace 不得包含或直接修改：

```text
Pattern.support_count as writable field
Pattern.occurrence_count as writable field
Impression.occurrence_count as writable field
Impression.stability_score as writable field
EpisodeInstance.episode_state as writable field
LogInstance.log_state as writable field
MutationRecord as completed write
```

Retrieval 禁止：

```text
1. 檢索命中後直接更新 Pattern support_count。
2. 檢索命中後直接更新 Impression occurrence_count。
3. 檢索命中後直接新增 Pattern。
4. 檢索命中後直接新增 Impression。
5. 檢索命中後直接 finalized Log / Episode。
6. 把 basin_route_evidence similarity 當成 external_transition similarity。
7. 用 SemanticHexagram 取代 codebook / source evidence。
8. 略過 RetrievalTrace。
9. 不記錄 ranking / filtering reason。
10. 產生 MutationRecord 而不經 Learning Gate。
```

---

## 14. Relationship to Impression

Retrieval 可以讀取 consolidated Impression。

合法使用：

```text
read impression_signature
read retrieval_keys
read source_pattern_refs for explanation
```

禁止：

```text
modify impression_signature
modify occurrence_count
modify confidence
modify lifecycle
```

---

## 15. Relationship to Pattern

Retrieval 可以讀取 approved Pattern。

合法使用：

```text
read pattern_signature
read source_episode_refs for explanation
read external_transition_summary
read basin_route_evidence_summary
```

禁止：

```text
modify support_count
modify source_episode_refs
modify promotion_state
```

---

## 16. Relationship to Episode / Log

Retrieval 可以在需要時讀取 Episode / Log 作為 evidence trace。

合法使用：

```text
read EpisodeInstance.log_sequence
read LogInstance.external_transition
read LogInstance.basin_route_evidence
read LogInstance.observed_atomic_route
read LogInstance.transition_validation
```

禁止：

```text
modify EpisodeInstance
modify LogInstance
decide new Log boundary
decide new Episode boundary
```

---

## 17. Relationship to Learning / Mutation

Retrieval 發現新規律時，只能輸出候選。

合法流程：

```text
RetrievalResult
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
```

非法流程：

```text
RetrievalResult
  -> MutationRecord
```

SCHEMA-06 只允許記錄：

```text
learning_candidate_allowed
learning_candidate_ref
learning_candidate_reason
```

正式 LearningCandidate 格式由 SCHEMA-07 定義。

---

## 18. Relationship to Prediction / Simulation

Prediction / Simulation 可以呼叫 Retrieval。

但 Retrieval 結果對 Prediction / Simulation 仍然是：

```text
context
candidate evidence
planning support
```

不得變成：

```text
finalized memory fact
```

若 query requester 為 Dreamer / RSSM / Prediction，仍須保留 RetrievalTrace。

---

## 19. Example: Hybrid Retrieval Query

```yaml
schema_id: SCHEMA-06
schema_version: v1.0
query_id: RQ-000001
query_state: completed
query_kind: hybrid_memory_retrieval

requester:
  agent_id: AGENT-001
  requester_type: agent
  request_context_ref: EPISODE-INPUT-000001

query_input:
  input_mode: hybrid
  episode_code_refs:
    - EP-17
  log_code_refs:
    - LOG-21
    - LOG-33
  semantic_hexagram_refs:
    - SEMHEX-21
    - SEMHEX-33
  external_transition_query:
    - from_bagua: 坎
      to_bagua: 巽
      from_external_state: [缺水, 過火, 缺木]
      to_external_state: [過水, 過火, 缺木]
      changed_axes: [水]
  basin_route_evidence_query:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04
      route_motif: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
      usage: auxiliary_evidence
  context_tags:
    - adaptive_growth
  raw_text_query: null

search_scope:
  memory_scope: impressions_first
  agent_scope_policy: same_agent_only
  include_impressions: true
  include_patterns: true
  include_episodes: true
  include_logs: false
  include_deprecated: false
  include_anomalous: false

ranking_policy:
  ranking_method: weighted_sum
  weights:
    impression_weight: 0.30
    pattern_weight: 0.20
    episode_code_weight: 0.15
    log_code_weight: 0.15
    semantic_weight: 0.05
    external_transition_weight: 0.10
    basin_route_evidence_weight: 0.03
    context_weight: 0.02
  max_results: 5
  score_threshold: 0.60

safety_policy:
  read_only_enforced: true
  allow_learning_candidate_output: true
  allow_direct_mutation: false

audit:
  created_at: "2026-07-14T11:00:00+08:00"
  created_by: RetrievalEngine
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
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-02: v1.0
    SCHEMA-03: v1.0
    SCHEMA-04: v1.0
    SCHEMA-05: v1.0
    SCHEMA-06: v1.0
```

---

## 20. Example: RetrievalResult

```yaml
schema_id: SCHEMA-06
schema_version: v1.0
result_id: RR-000001
query_ref: RQ-000001
result_state: completed

selected_items:
  - rank: 1
    item_ref: IMP-000001
    item_type: impression
    item_state_at_retrieval: consolidated
    score:
      total_score: 0.91
      score_breakdown:
        impression_score: 0.30
        pattern_score: 0.18
        episode_code_score: 0.14
        log_code_score: 0.14
        semantic_score: 0.04
        external_transition_score: 0.08
        basin_route_evidence_score: 0.02
        context_score: 0.01
    matched_evidence:
      episode_code_refs: [EP-17]
      log_code_refs: [LOG-21, LOG-33]
      semantic_hexagram_refs: [SEMHEX-21, SEMHEX-33]
      external_transition_matches:
        - IMP-000001.impression_signature.external_transition_abstraction[0]
      basin_route_evidence_matches:
        - IMP-000001.impression_signature.basin_route_evidence_abstraction[0]
      context_matches:
        - adaptive_growth
    explanation:
      summary: 命中與坎巽、巽乾路徑相關的長期印象。
      evidence_boundary_note: external_transition 與 basin_route_evidence 已分開計分。

result_summary:
  top_match_ref: IMP-000001
  top_match_type: impression
  result_count: 1
  empty_result_reason: null

learning_candidate:
  learning_candidate_allowed: false
  learning_candidate_ref: null
  learning_candidate_reason: null

read_only_validation:
  memory_modified: false
  support_count_modified: false
  occurrence_count_modified: false
  mutation_record_created: false

audit:
  created_at: "2026-07-14T11:00:01+08:00"
  created_by: RetrievalEngine
```

---

## 21. Example: RetrievalTrace

```yaml
schema_id: SCHEMA-06
schema_version: v1.0
trace_id: RT-000001
query_ref: RQ-000001
result_ref: RR-000001
trace_state: completed

stages:
  query_normalization:
    stage_state: completed
    input_refs: [RQ-000001.query_input]
    output_refs: [RQ-000001.normalized_query]
    notes: "structured query already provided"

  candidate_collection:
    stage_state: completed
    candidate_sources:
      impressions: 8
      patterns: 12
      episodes: 20
      logs: 0
    candidate_refs:
      - IMP-000001
      - PAT-000001
      - EPI-000001
    notes: "impressions_first search scope"

  filtering:
    stage_state: completed
    filters_applied:
      - filter_name: exclude_deprecated
        filter_reason: include_deprecated=false
        removed_count: 2
      - filter_name: exclude_anomalous
        filter_reason: include_anomalous=false
        removed_count: 1
    remaining_candidate_count: 17
    notes: null

  scoring:
    stage_state: completed
    scoring_method: weighted_sum
    scoring_records:
      - candidate_ref: IMP-000001
        total_score: 0.91
        score_breakdown:
          episode_code_score: 0.14
          log_code_score: 0.14
          external_transition_score: 0.08
          basin_route_evidence_score: 0.02
        evidence_boundary_note: "external_transition score and basin route score separated"
    notes: null

  ranking:
    stage_state: completed
    ranking_method: weighted_sum_desc
    ranked_candidate_refs:
      - IMP-000001
      - PAT-000001
      - EPI-000001
    notes: null

  result_selection:
    stage_state: completed
    selected_refs:
      - IMP-000001
    rejected_refs:
      - PAT-000001
      - EPI-000001
    empty_result_reason: null
    notes: "top impression selected; pattern and episode retained as explanation support"

evidence_boundary_check:
  external_transition_similarity_used: true
  basin_route_evidence_similarity_used: true
  evidence_types_not_mixed: true
  route_evidence_is_boundary_decider: false

audit:
  created_at: "2026-07-14T11:00:02+08:00"
  created_by: RetrievalEngine
```

---

## 22. Minimal JSON-Like Contract

```json
{
  "schema_id": "SCHEMA-06",
  "schema_version": "v1.0",
  "query_id": "RQ-000001",
  "query_state": "completed",
  "query_kind": "hybrid_memory_retrieval",
  "query_input": {
    "input_mode": "hybrid",
    "episode_code_refs": ["EP-17"],
    "log_code_refs": ["LOG-21", "LOG-33"],
    "semantic_hexagram_refs": ["SEMHEX-21", "SEMHEX-33"],
    "context_tags": ["adaptive_growth"]
  },
  "search_scope": {
    "memory_scope": "impressions_first",
    "agent_scope_policy": "same_agent_only",
    "include_impressions": true,
    "include_patterns": true,
    "include_episodes": true,
    "include_logs": false,
    "include_deprecated": false,
    "include_anomalous": false
  },
  "ranking_policy": {
    "ranking_method": "weighted_sum",
    "max_results": 5,
    "score_threshold": 0.6
  },
  "safety_policy": {
    "read_only_enforced": true,
    "allow_learning_candidate_output": true,
    "allow_direct_mutation": false
  }
}
```

---

## 23. Validation Checklist

每次 Retrieval 至少檢查：

```text
1. schema_id == SCHEMA-06
2. query_id exists
3. query_state in allowed enum
4. query_kind in allowed enum
5. episode_code_refs 若存在，必須可由 CB-06 查得
6. log_code_refs 若存在，必須可由 CB-05 查得
7. semantic_hexagram_refs 若存在，必須可由 CB-07 查得
8. external_transition_query 與 basin_route_evidence_query 不得混用
9. safety_policy.read_only_enforced = true
10. safety_policy.allow_direct_mutation = false
11. result read_only_validation 全部為 false mutation
12. RetrievalTrace exists
13. evidence_boundary_check.evidence_types_not_mixed = true
14. evidence_boundary_check.route_evidence_is_boundary_decider = false
15. audit.codebook_versions exists
16. audit.constitution_versions exists
17. audit.schema_versions exists
```

---

## 24. Machine-Readable Schema Summary

```yaml
SCHEMA-06:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  object_types:
    - RetrievalQuery
    - RetrievalResult
    - RetrievalTrace

  authority_level: data_contract

  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-03 v2.2
      - CONST-04 v2.1
      - CONST-05 v2.1
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-04 v2.2
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-02 v1.0
      - SCHEMA-03 v1.0
      - SCHEMA-04 v1.0
      - SCHEMA-05 v1.0

  immutable_rules:
    - retrieval_is_read_only
    - retrieval_must_not_modify_memory
    - retrieval_must_not_update_support_count
    - retrieval_must_not_update_occurrence_count
    - retrieval_must_not_create_mutation_record
    - retrieval_may_emit_learning_candidate_reference_only
    - external_transition_similarity_must_be_separated_from_basin_route_evidence_similarity
    - basin_route_evidence_must_not_be_treated_as_external_transition
    - semantic_hexagram_is_meaning_reference_only
    - retrieval_trace_required

  downstream_allowed_use:
    - provide_context_to_agent
    - provide_context_to_prediction
    - provide_candidate_to_learning_gate
    - provide_explanation_trace
    - provide_debug_trace

  downstream_forbidden_use:
    - direct_memory_mutation
    - direct_pattern_support_update
    - direct_impression_occurrence_update
    - direct_log_finalization
    - direct_episode_finalization
```

---

## 25. Quick Check

Retrieval 是：

```text
讀取記憶、排序候選、回傳結果、保留 trace
```

不是：

```text
新增記憶
修改 Pattern
修改 Impression
finalize Log
finalize Episode
```

Retrieval 可以說：

```text
我找到一個可能的新規律。
```

但不能直接做：

```text
我已經把這個規律寫入 Memory。
```

正確流程是：

```text
RetrievalResult
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
```

核心規則：

```text
RetrievalResult 是讀取結果。
MutationRecord 才是寫入結果。
```
