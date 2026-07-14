# RFC-1006 Impression Consolidation Pipeline

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1006
Name: Impression Consolidation Pipeline
Version: v1.0
Status: Sprint 3 Draft
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - C:\Users\a5201\Desktop\0714-MEMORY\docs\rfc

Sprint:
  - Sprint 3: Memory Block Formation

Primary Purpose:
  - 定義 approved Pattern 如何形成 ImpressionCandidate / consolidated Impression
  - 固定 Impression 是多個 approved Pattern 收斂出的長期抽象記憶
  - 固定 Impression signature 是長期抽象，不得取代 source_pattern_refs
  - 固定 Impression 必須保留 Pattern -> Episode -> Log trace
  - 固定 Retrieval / Prediction 不得直接寫入 Impression
```

---

## 1. Scope

RFC-1006 定義 Sprint 3 的 Impression Builder。

輸入：

```text
approved Pattern list
```

輸出：

```text
SCHEMA-05 Impression
```

第一版採用 deterministic rule-based consolidation。

第一版允許：

```text
1. approved Pattern exact consolidation
2. source_pattern_refs preservation
3. stability_score / confidence simple calculation
4. manual consolidated state for valid source Patterns
5. retrieval_interface creation
```

---

## 2. Non-Goals

RFC-1006 v1.0 不實作：

```text
1. Retrieval runtime
2. Learning Gate runtime
3. Mutation runtime
4. Prediction / Simulation
5. Dreamer / RSSM
6. vector database
7. semantic embedding model
8. GUI
```

Retrieval 由 RFC-1007 處理。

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
CB-05 LogCode64 Codebook v2.0
CB-06 EpisodeCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-04 Pattern Schema v1.0
SCHEMA-05 Impression Schema v1.0
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
CONST-05 Learning-Mutation Constitution v2.1
RFC-1005 Pattern Builder Pipeline v1.0
```

---

## 4. Impression Definition

Impression 是：

```text
多個 approved Pattern 收斂出的長期抽象記憶
```

Impression 不是：

```text
Pattern
Episode
Log
RetrievalResult
PredictionResult
MutationRecord
```

核心規則：

```text
Impression signature 是長期抽象。
source_pattern_refs 才是來源證據。
```

---

## 5. Source Pattern Requirements

consolidated Impression 來源必須是：

```text
approved Pattern
manual_audited Pattern
```

若來源 Pattern 是：

```text
candidate
rejected
anomalous
deprecated
superseded
needs_revalidation
```

則不得直接形成 consolidated Impression。

---

## 6. Required Output Fields

Impression 第一版至少包含：

```yaml
schema_id: SCHEMA-05
schema_version: v1.0
impression_id: IMP-000001
impression_state: consolidated
impression_kind: hybrid

agent_scope:
  agent_id: AGENT-001
  scope_policy: single_agent

source_patterns:
  source_pattern_refs:
    - pattern_ref: PAT-000001
      pattern_state_at_capture: approved
      pattern_kind: hybrid
      source_weight: 1.0
  source_pattern_count: 1
  source_pattern_selection_policy: manual_audited

impression_signature:
  signature_id: ISIG-000001
  signature_kind: hybrid
  title: 從求生探索找到成長路徑
  abstract_summary: 多次出現由坎轉巽、再由巽轉乾的路徑，代表從壓力探索轉向穩定成長的長期印象。
  episode_code_abstraction:
    - EP-17
  log_code_abstraction:
    - LOG-21
    - LOG-33
  semantic_hexagram_abstraction:
    - SEMHEX-21
    - SEMHEX-33
  external_transition_abstraction:
    - from_bagua: 坎
      to_bagua: 巽
      changed_axes: [水]
    - from_bagua: 巽
      to_bagua: 乾
      changed_axes: [木]
  basin_route_evidence_abstraction:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04
      usage: auxiliary_evidence
  context_tags:
    - adaptive_growth

consolidation_metrics:
  support_pattern_count: 1
  support_episode_count: 1
  occurrence_count: 1
  stability_score: 1.0
  confidence: 1.0
  confidence_method: deterministic_rule_based

validation:
  all_source_patterns_exist: true
  all_source_patterns_approved_or_audited: true
  source_pattern_trace_preserved: true
  source_episode_trace_reachable: true
  transition_evidence_boundary_preserved: true
  no_direct_retrieval_write: true
  no_direct_prediction_write: true
  validation_state: valid

retrieval_interface:
  retrievable: true
  retrieval_scope: primary
  retrieval_keys:
    - EP-17
    - LOG-21
    - LOG-33
    - adaptive_growth
  explanation_allowed: true
```

---

## 7. Impression Signature Rule

Impression signature 可以摘要：

```text
EpisodeCode abstraction
LogCode abstraction
SemanticHexagram abstraction
external_transition abstraction
basin_route_evidence abstraction
context tags
```

但不得取代：

```text
source_pattern_refs
source Pattern trace
source Episode trace
source LogSequence trace
```

---

## 8. Transition Evidence Boundary

Impression 必須分開保存：

```text
external_transition_abstraction
basin_route_evidence_abstraction
```

禁止：

```text
把 CB-04 route_path 寫成 external_transition_abstraction
把 basin_route_evidence_abstraction 當成 external_transition_abstraction
```

固定概念：

```text
坎 + 防守 route_path
不等於
坎 -> 巽 external_transition
```

---

## 9. Retrieval Interface

Sprint 3 不實作 Retrieval runtime。

但 Impression 可以產生 retrieval_interface：

```yaml
retrieval_interface:
  retrievable: true
  retrieval_scope: primary
  retrieval_keys:
    - EP-17
    - LOG-21
    - LOG-33
  explanation_allowed: true
```

此欄位只供未來 RFC-1007 Retrieval 使用。

不得在 RFC-1006 中實作 Retrieval engine。

---

## 10. Metrics Rule

第一版簡化：

```text
support_pattern_count = distinct source Pattern count
support_episode_count = sum of source pattern support_episode_count if available
occurrence_count = sum of source pattern occurrence_count if available
stability_score = 1.0 for deterministic valid consolidation
confidence = 1.0 for deterministic valid consolidation
```

若資料不足，可保守設為：

```text
support_episode_count = null
stability_score = null
confidence = null
```

但 validation 必須通過 source trace preservation。

---

## 11. Required Python Components

Suggested files:

```text
src\memory_system\impressions\__init__.py
src\memory_system\impressions\models.py
src\memory_system\impressions\builder.py
src\memory_system\impressions\validators.py
```

Required functions:

```python
build_impression_from_patterns(
    impression_id: str,
    patterns: list[Pattern],
    impression_state: str = "consolidated",
    agent_id: str | None = None,
) -> Impression
```

```python
derive_impression_signature(patterns: list[Pattern]) -> dict
```

```python
calculate_consolidation_metrics(patterns: list[Pattern]) -> dict
```

```python
validate_impression(impression: Impression) -> list[str]
```

---

## 12. Required Tests

Create:

```text
tests\test_impression_builder.py
```

Must test:

```text
1. approved Pattern can create consolidated Impression
2. Impression contains source_pattern_refs
3. Impression episode_code_abstraction contains EP-17
4. Impression log_code_abstraction contains LOG-21 and LOG-33
5. Impression source Pattern trace is preserved
6. source Episode trace is reachable through source Pattern
7. external_transition_abstraction is separated from basin_route_evidence_abstraction
8. Retrieval interface exists but Retrieval runtime is not implemented
9. Retrieval does not write Impression in Sprint 3
10. candidate Pattern cannot create consolidated Impression
11. Impression state is consolidated, not finalized
```

---

## 13. Canonical Impression

Sprint 3 must support canonical Impression:

```yaml
impression_id: IMP-000001
impression_state: consolidated
source_pattern_refs:
  - PAT-000001
impression_signature:
  episode_code_abstraction:
    - EP-17
  log_code_abstraction:
    - LOG-21
    - LOG-33
  title: 從求生探索找到成長路徑
retrieval_interface:
  retrievable: true
```

---

## 14. Forbidden Behavior

RFC-1006 implementation must not:

```text
1. Run Retrieval runtime
2. Create RetrievalResult
3. Create LearningCandidate
4. Create MutationRecord
5. Mutate Pattern
6. Mutate Episode
7. Mutate Log
8. Use candidate Pattern as consolidated Impression source
9. Replace source_pattern_refs with Impression signature
10. Treat SemanticHexagram as proof
11. Treat basin_route_evidence as external_transition
12. Use Prediction / Simulation
```

---

## 15. Acceptance Criteria

RFC-1006 passes when:

```text
1. approved Pattern produces consolidated Impression
2. Impression keeps source_pattern_refs
3. Impression signature contains EP-17 / LOG-21 / LOG-33
4. source Episode trace is reachable
5. external_transition_abstraction and basin_route_evidence_abstraction are separated
6. Retrieval interface exists but runtime is not implemented
7. candidate Pattern cannot produce consolidated Impression
8. uv run pytest tests/test_impression_builder.py passes
```

---

## 16. Quick Check

RFC-1006 的核心是：

```text
approved Pattern
  -> Impression
```

不是：

```text
Retrieval
Learning Gate
Mutation
Prediction
```
