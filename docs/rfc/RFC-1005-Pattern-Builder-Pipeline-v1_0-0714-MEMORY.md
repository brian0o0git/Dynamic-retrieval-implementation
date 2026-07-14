# RFC-1005 Pattern Builder Pipeline

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1005
Name: Pattern Builder Pipeline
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
  - 定義 finalized EpisodeInstance 如何形成 PatternCandidate / approved Pattern
  - 固定 Pattern 是多個 finalized EpisodeInstance 的 recurring structure
  - 固定 Pattern signature 是摘要，不得取代 source_episode_refs
  - 固定 Pattern 必須保留 source Episode / LogSequence trace
  - 固定 external_transition_summary 與 basin_route_evidence_summary 必須分離
```

---

## 1. Scope

RFC-1005 定義 Sprint 3 的 Pattern Builder。

輸入：

```text
finalized EpisodeInstance list
```

輸出：

```text
SCHEMA-04 Pattern
```

第一版 Pattern Builder 採用 deterministic rule-based implementation，不使用 ML。

第一版允許：

```text
1. exact EpisodeCode match
2. exact LogCode motif match
3. external_transition_summary match
4. basin_route_evidence_summary auxiliary match
5. simple support_count / occurrence_count calculation
```

---

## 2. Non-Goals

RFC-1005 v1.0 不實作：

```text
1. Impression Builder
2. Retrieval runtime
3. Learning Gate runtime
4. Mutation runtime
5. Prediction / Simulation
6. Dreamer / RSSM
7. vector database
8. complex similarity model
9. GUI
```

Impression 由 RFC-1006 處理。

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
SCHEMA-03 EpisodeInstance Schema v1.0
SCHEMA-04 Pattern Schema v1.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
RFC-1004 EpisodeInstance Builder Pipeline v1.0
```

---

## 4. Pattern Definition

Pattern 是：

```text
多個 finalized EpisodeInstance 中反覆出現的 recurring structure
```

Pattern 不是：

```text
單一 EpisodeInstance
Impression
RetrievalResult
MutationRecord
PredictionCandidate
```

核心規則：

```text
Pattern signature 是摘要。
source_episode_refs 才是來源證據。
```

---

## 5. Source Episode Requirements

Pattern 來源必須是 finalized EpisodeInstance。

若來源 Episode 不是 finalized：

```text
PatternCandidate 可被建立為 rejected / anomalous
但不得成為 approved Pattern
```

approved Pattern 必須滿足：

```text
1. source_episode_refs 至少一筆
2. 所有 source EpisodeInstance 存在
3. 所有 source EpisodeInstance 為 finalized
4. source LogSequence 可追溯
5. transition evidence boundary preserved
```

---

## 6. Pattern Signature Requirements

Pattern signature 第一版至少包含：

```yaml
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
      changed_axes: [水]
    - from_bagua: 巽
      to_bagua: 乾
      changed_axes: [木]
  basin_route_evidence_summary:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04
      route_motif: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
      usage: auxiliary_evidence
```

---

## 7. Required Boundary Rule

Pattern 必須分開保存：

```text
external_transition_summary
basin_route_evidence_summary
```

禁止：

```text
把 CB-04 route_path 寫進 external_transition_summary
把 basin_route_evidence_summary 當成 external_transition_summary
```

固定概念：

```text
坎 + 防守 route_path
不等於
坎 -> 巽 external_transition
```

---

## 8. Support Metrics

第一版支援：

```yaml
support_metrics:
  support_count: integer
  occurrence_count: integer
  first_seen_at: datetime | null
  last_seen_at: datetime | null
  confidence: float | null
  confidence_method: string | null
```

簡化規則：

```text
support_count = distinct source Episode count
occurrence_count = matched occurrence count
```

若使用 exact match，`support_count` 可等於 matching Episode 數量。

---

## 9. Pattern State Rule

合法 state：

```text
candidate
approved
rejected
anomalous
deprecated
superseded
needs_revalidation
```

Sprint 3 第一版建議：

```text
single valid finalized episode -> candidate
multiple valid finalized episodes or manual approval -> approved
invalid source -> rejected / anomalous
```

若 implementation 採用單一 finalized Episode 也允許 approved，必須在 validation 中清楚標示：

```text
support_count >= 1
source_episode_trace_preserved = true
```

不得使用 `finalized` 作為 Pattern state。

---

## 10. Required Python Components

Suggested files:

```text
src\memory_system\patterns\__init__.py
src\memory_system\patterns\models.py
src\memory_system\patterns\builder.py
src\memory_system\patterns\validators.py
```

Required functions:

```python
build_pattern_from_episodes(
    pattern_id: str,
    episodes: list[EpisodeInstance],
    pattern_state: str = "approved",
    agent_id: str | None = None,
) -> Pattern
```

```python
derive_pattern_signature(episodes: list[EpisodeInstance]) -> dict
```

```python
calculate_support_metrics(episodes: list[EpisodeInstance]) -> dict
```

```python
validate_pattern(pattern: Pattern) -> list[str]
```

---

## 11. Required Tests

Create:

```text
tests\test_pattern_builder.py
```

Must test:

```text
1. finalized EpisodeInstance can create Pattern
2. Pattern contains source_episode_refs
3. Pattern episode_code_sequence contains EP-17
4. Pattern log_code_motif_sequence contains LOG-21 and LOG-33
5. Pattern preserves source LogSequence trace
6. Pattern external_transition_summary includes 坎->巽 changed_axes=[水]
7. Pattern external_transition_summary includes 巽->乾 changed_axes=[木]
8. basin_route_evidence_summary is separate from external_transition_summary
9. Pattern signature does not replace source_episode_refs
10. non-finalized Episode cannot create approved Pattern
11. Pattern state is approved or candidate, not finalized
```

---

## 12. Canonical Pattern

Sprint 3 must support canonical Pattern:

```yaml
pattern_id: PAT-000001
pattern_state: approved
source_episode_refs:
  - EPI-000001
pattern_signature:
  episode_code_sequence:
    - EP-17
  log_code_motif_sequence:
    - LOG-21
    - LOG-33
```

If there are two canonical repeated Episodes:

```text
EPI-000001
EPI-000002
```

then:

```text
support_count = 2
occurrence_count = 2
```

---

## 13. Forbidden Behavior

RFC-1005 implementation must not:

```text
1. Create Impression
2. Run Retrieval
3. Create LearningCandidate
4. Create MutationRecord
5. Mutate EpisodeInstance
6. Mutate LogInstance
7. Use candidate Episode as approved Pattern source
8. Replace source_episode_refs with Pattern signature
9. Treat SemanticHexagram as proof
10. Treat basin_route_evidence as external_transition
11. Use Prediction / Simulation
```

---

## 14. Acceptance Criteria

RFC-1005 passes when:

```text
1. finalized EpisodeInstance produces Pattern
2. Pattern keeps source_episode_refs
3. Pattern signature contains EP-17 / LOG-21 / LOG-33
4. Pattern preserves source LogSequence trace
5. external_transition_summary and basin_route_evidence_summary are separated
6. non-finalized Episode cannot become approved Pattern source
7. uv run pytest tests/test_pattern_builder.py passes
```

---

## 15. Quick Check

RFC-1005 的核心是：

```text
finalized EpisodeInstance
  -> Pattern
```

不是：

```text
Impression
Retrieval
Learning Gate
Prediction
```
