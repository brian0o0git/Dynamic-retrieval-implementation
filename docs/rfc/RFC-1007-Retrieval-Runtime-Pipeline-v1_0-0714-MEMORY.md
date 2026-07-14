# RFC-1007 Retrieval Runtime Pipeline

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1007
Name: Retrieval Runtime Pipeline
Version: v1.0
Status: Sprint 4 Draft
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - C:\Users\a5201\Desktop\0714-MEMORY\docs\rfc

Sprint:
  - Sprint 4: Memory Retrieval

Primary Purpose:
  - 定義 RetrievalQuery / RetrievalResult / RetrievalTrace 的 runtime 實作流程
  - 固定 Retrieval 是 read-only
  - 固定 Retrieval 可讀取 Impression / Pattern / Episode / Log evidence
  - 固定 Retrieval 不得直接修改 Memory
  - 固定 Retrieval 不得直接建立 MutationRecord
  - 固定 external_transition similarity 與 basin_route_evidence similarity 必須分離
  - 固定 RetrievalTrace 必須保存 candidate collection / filtering / scoring / ranking / selection 過程
```

---

## 1. Scope

RFC-1007 定義 Sprint 4 的 Retrieval Runtime。

輸入：

```text
RetrievalQuery
manual query
new EpisodeInstance query
Pattern / Impression lookup query
```

輸出：

```text
RetrievalResult
RetrievalTrace
```

第一版 Retrieval 採用 deterministic rule-based retrieval，不使用向量資料庫，不使用 ML ranking。

第一版支援：

```text
1. EpisodeCode match
2. LogCode motif match
3. SemanticHexagram auxiliary match
4. external_transition similarity
5. basin_route_evidence auxiliary similarity
6. context tag match
7. score breakdown
8. ranking
9. read-only validation
```

---

## 2. Non-Goals

RFC-1007 v1.0 不實作：

```text
1. Learning Gate runtime
2. Mutation runtime
3. automatic Pattern update
4. automatic Impression update
5. Prediction / Simulation
6. Dreamer / RSSM
7. vector database
8. embedding model
9. GUI
```

Retrieval 可以回報「可能需要 LearningCandidate」，但 Sprint 4 不正式建立或套用 MutationRecord。  
正式 LearningCandidate / MutationRecord 流程由 RFC-1008 處理。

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
CB-04 Route Candidate / Cycle Path Codebook v2.2
CB-05 LogCode64 Codebook v2.0
CB-06 EpisodeCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-02 LogInstance Schema v1.0
SCHEMA-03 EpisodeInstance Schema v1.0
SCHEMA-04 Pattern Schema v1.0
SCHEMA-05 Impression Schema v1.0
SCHEMA-06 Retrieval Query / Result / Trace Schema v1.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
CONST-05 Learning-Mutation Constitution v2.1
RFC-1005 Pattern Builder Pipeline v1.0
RFC-1006 Impression Consolidation Pipeline v1.0
```

---

## 4. Retrieval Runtime Definition

Retrieval Runtime 是：

```text
read-only memory access and ranking pipeline
```

Retrieval 可以：

```text
1. 讀取 consolidated Impression
2. 讀取 approved Pattern
3. 讀取 finalized EpisodeInstance
4. 讀取 finalized LogInstance evidence
5. 計算 match score
6. 產生 RetrievalResult
7. 產生 RetrievalTrace
8. 回報可能的 learning suggestion
```

Retrieval 不可以：

```text
1. 修改 Impression
2. 修改 Pattern
3. 修改 Episode
4. 修改 Log
5. 更新 support_count
6. 更新 occurrence_count
7. 建立 MutationRecord
8. finalized Log / Episode
9. approved Pattern
10. consolidated Impression
```

---

## 5. Required Runtime Flow

Retrieval Runtime 必須按照下列流程：

```text
RetrievalQuery
  -> query_normalization
    -> candidate_collection
      -> filtering
        -> scoring
          -> ranking
            -> result_selection
              -> RetrievalResult
              -> RetrievalTrace
```

每一步必須可追溯。

---

## 6. RetrievalQuery

第一版支援 RetrievalQuery 欄位：

```yaml
schema_id: SCHEMA-06
schema_version: v1.0
query_id: RQ-000001
query_state: created
query_kind: hybrid_memory_retrieval

requester:
  agent_id: AGENT-001
  requester_type: agent
  request_context_ref: EPI-000001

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
      changed_axes: [水]
    - from_bagua: 巽
      to_bagua: 乾
      changed_axes: [木]
  basin_route_evidence_query:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04
      route_motif: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
      usage: auxiliary_evidence
  context_tags:
    - adaptive_growth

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
  max_results: 5
  score_threshold: 0.0

safety_policy:
  read_only_enforced: true
  allow_learning_candidate_output: false
  allow_direct_mutation: false
```

Sprint 4 預設：

```text
allow_learning_candidate_output = false
```

若 implementation 想保留欄位，可以只回報 suggestion，不建立 SCHEMA-07 object。

---

## 7. Query Normalization

Query normalization 負責把輸入整理成標準查詢格式。

第一版支援：

```text
1. normalize EpisodeCode refs
2. normalize LogCode refs
3. normalize SemanticHexagram refs
4. normalize external_transition_query
5. normalize basin_route_evidence_query
6. normalize context_tags
```

不得在 normalization 階段修改 Memory。

---

## 8. Candidate Collection

Candidate collection 可讀取：

```text
Impression store
Pattern store
Episode store
Log evidence store
```

第一版可用 in-memory list / fixture list，不要求 database。

候選型別：

```text
impression
pattern
episode
log
```

預設優先順序：

```text
1. consolidated Impression
2. approved Pattern
3. finalized EpisodeInstance
4. finalized LogInstance evidence
```

若 `include_deprecated = false`，必須排除 deprecated object。  
若 `include_anomalous = false`，必須排除 anomalous object。

---

## 9. Filtering

Filtering 第一版至少支援：

```text
1. state filter
2. agent scope filter
3. object type filter
4. deprecated filter
5. anomalous filter
```

Filtering 必須在 RetrievalTrace 中記錄：

```text
filter_name
filter_reason
removed_count
remaining_candidate_count
```

---

## 10. Scoring

第一版 scoring 使用 weighted sum。

建議分數欄位：

```yaml
score_breakdown:
  impression_score: float | null
  pattern_score: float | null
  episode_code_score: float | null
  log_code_score: float | null
  semantic_score: float | null
  external_transition_score: float | null
  basin_route_evidence_score: float | null
  context_score: float | null
```

建議預設權重：

```yaml
weights:
  impression_weight: 0.30
  pattern_weight: 0.20
  episode_code_weight: 0.15
  log_code_weight: 0.15
  semantic_weight: 0.05
  external_transition_weight: 0.10
  basin_route_evidence_weight: 0.03
  context_weight: 0.02
```

核心限制：

```text
basin_route_evidence_score 不得被加到 external_transition_score。
external_transition_score 不得由 CB-04 route_path 直接替代。
```

---

## 11. Ranking

Ranking 必須根據：

```text
total_score desc
```

若 total_score 相同，建議 tie-breaker：

```text
1. Impression > Pattern > Episode > Log
2. newer last_seen_at if available
3. stable item_ref lexical order
```

Ranking 必須記錄於 RetrievalTrace。

---

## 12. Result Selection

RetrievalResult 至少包含：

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
        episode_code_score: 0.15
        log_code_score: 0.15
        external_transition_score: 0.10
        basin_route_evidence_score: 0.03
    matched_evidence:
      episode_code_refs: [EP-17]
      log_code_refs: [LOG-21, LOG-33]
      semantic_hexagram_refs: [SEMHEX-21, SEMHEX-33]
      external_transition_matches:
        - IMP-000001.impression_signature.external_transition_abstraction
      basin_route_evidence_matches:
        - IMP-000001.impression_signature.basin_route_evidence_abstraction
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
```

---

## 13. RetrievalTrace

RetrievalTrace 必須保存：

```text
1. query_normalization
2. candidate_collection
3. filtering
4. scoring
5. ranking
6. result_selection
7. evidence_boundary_check
```

必要 boundary check：

```yaml
evidence_boundary_check:
  external_transition_similarity_used: true
  basin_route_evidence_similarity_used: true
  evidence_types_not_mixed: true
  route_evidence_is_boundary_decider: false
```

固定要求：

```text
evidence_types_not_mixed = true
route_evidence_is_boundary_decider = false
```

---

## 14. Read-Only Validation

每次 RetrievalResult 都必須包含：

```yaml
read_only_validation:
  memory_modified: false
  support_count_modified: false
  occurrence_count_modified: false
  mutation_record_created: false
```

這四項必須全部為 false。

若任何一項為 true，RetrievalResult 必須 invalid。

---

## 15. Required Python Components

Suggested files:

```text
src\memory_system\retrieval\__init__.py
src\memory_system\retrieval\models.py
src\memory_system\retrieval\query.py
src\memory_system\retrieval\engine.py
src\memory_system\retrieval\scoring.py
src\memory_system\retrieval\trace.py
src\memory_system\retrieval\validators.py
```

Required functions:

```python
create_retrieval_query(
    query_id: str,
    episode_code_refs: list[str] | None = None,
    log_code_refs: list[str] | None = None,
    semantic_hexagram_refs: list[str] | None = None,
    context_tags: list[str] | None = None,
    agent_id: str | None = None,
) -> RetrievalQuery
```

```python
run_retrieval(
    query: RetrievalQuery,
    impressions: list[Impression] | None = None,
    patterns: list[Pattern] | None = None,
    episodes: list[EpisodeInstance] | None = None,
    logs: list[LogInstance] | None = None,
) -> tuple[RetrievalResult, RetrievalTrace]
```

```python
score_candidate(query: RetrievalQuery, candidate: object) -> dict
```

```python
validate_retrieval_result(result: RetrievalResult) -> list[str]
```

```python
validate_retrieval_trace(trace: RetrievalTrace) -> list[str]
```

---

## 16. Required Tests

Create:

```text
tests\test_retrieval_engine.py
```

Must test:

```text
1. RetrievalQuery can be created with EP-17 / LOG-21 / LOG-33
2. Retrieval over canonical Impression returns IMP-000001 as top result
3. Retrieval over canonical Pattern returns PAT-000001 when impressions are absent
4. Retrieval over canonical Episode returns EPI-000001 when impression / pattern are absent
5. RetrievalResult contains score_breakdown
6. RetrievalTrace contains query_normalization / candidate_collection / filtering / scoring / ranking / result_selection
7. read_only_validation all false
8. Retrieval does not modify Impression occurrence_count
9. Retrieval does not modify Pattern support_count
10. external_transition_score and basin_route_evidence_score are separated
11. basin_route_evidence is not treated as external_transition
12. Retrieval does not create MutationRecord
13. Retrieval does not create LearningCandidate object in Sprint 4
14. deprecated / anomalous objects are filtered when include flags are false
```

---

## 17. Canonical Retrieval Example

Input query:

```text
episode_code_refs = [EP-17]
log_code_refs = [LOG-21, LOG-33]
context_tags = [adaptive_growth]
```

Expected top result if Impression exists:

```text
IMP-000001
```

Expected fallback if no Impression exists:

```text
PAT-000001
```

Expected fallback if no Pattern exists:

```text
EPI-000001
```

---

## 18. Forbidden Behavior

RFC-1007 implementation must not:

```text
1. Modify Impression
2. Modify Pattern
3. Modify Episode
4. Modify Log
5. Update support_count
6. Update occurrence_count
7. Create MutationRecord
8. Create LearningCandidate object in Sprint 4
9. Run Learning Gate
10. Run Prediction / Simulation
11. Treat basin_route_evidence as external_transition
12. Use SemanticHexagram as proof
13. Use RetrievalResult as Memory mutation authority
```

---

## 19. Acceptance Criteria

RFC-1007 passes when:

```text
1. RetrievalQuery / RetrievalResult / RetrievalTrace are implemented
2. canonical query EP-17 / LOG-21 / LOG-33 retrieves IMP-000001 when available
3. fallback to PAT-000001 / EPI-000001 works
4. RetrievalTrace records all stages
5. read_only_validation confirms no memory modification
6. external_transition_score and basin_route_evidence_score are separated
7. Retrieval creates no MutationRecord
8. Retrieval creates no LearningCandidate object in Sprint 4
9. uv run pytest tests/test_retrieval_engine.py passes
```

---

## 20. Quick Check

RFC-1007 的核心是：

```text
Memory
  -> RetrievalQuery
    -> RetrievalResult
    -> RetrievalTrace
```

不是：

```text
Learning Gate
Mutation
Prediction
Simulation
```

核心規則：

```text
Retrieval 是 read-only。
```
