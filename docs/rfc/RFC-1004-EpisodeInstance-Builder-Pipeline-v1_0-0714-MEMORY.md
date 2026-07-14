# RFC-1004 EpisodeInstance Builder Pipeline

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1004
Name: EpisodeInstance Builder Pipeline
Version: v1.0
Status: Sprint 2 Draft
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - C:\Users\a5201\Desktop\0714-MEMORY\docs\rfc

Sprint:
  - Sprint 2: Manual Observation / Log / Episode Core

Primary Purpose:
  - 定義 finalized LogInstance sequence 如何形成 EpisodeInstance
  - 固定 EpisodeInstance 是 ordered LogSequence
  - 固定 EpisodeCode64 是 first_log.lower_bagua + last_log.upper_bagua 的摘要
  - 固定 EpisodeCode64 不得取代 LogSequence
  - 固定 canonical Episode：LOG-21 + LOG-33 -> EP-17
```

---

## 1. Scope

RFC-1004 定義 Sprint 2 的 EpisodeInstance builder。

輸入：

```text
finalized LogInstance sequence
```

輸出：

```text
SCHEMA-03 EpisodeInstance
```

第一版只需要支援 deterministic ordered LogSequence，不需要自動 episode segmentation。

---

## 2. Non-Goals

RFC-1004 v1.0 不實作：

```text
1. Pattern builder
2. Impression builder
3. Retrieval runtime
4. Learning Gate runtime
5. Prediction / Simulation
6. 自動 Episode boundary discovery 的完整演算法
7. GUI
```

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

本 RFC 依賴：

```text
CB-05 LogCode64 Codebook v2.0
CB-06 EpisodeCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-02 LogInstance Schema v1.0
SCHEMA-03 EpisodeInstance Schema v1.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
RFC-1003
```

---

## 4. EpisodeInstance Definition

EpisodeInstance 是：

```text
ordered LogSequence
```

EpisodeCode64 是：

```text
first_log.lower_bagua + last_log.upper_bagua 的 lossy summary
```

因此：

```text
EPI-000001 = 某一次完整 Episode occurrence
EP-17 = 坎乾 summary type
```

二者不可混用。

---

## 5. Required Continuity Rule

若 Episode 有多個 LogInstance：

```text
log_i.upper_bagua == log_{i+1}.lower_bagua
```

Canonical:

```text
LOG-21 坎 -> 巽
LOG-33 巽 -> 乾
```

連續性：

```text
first_log.upper_bagua = 巽
second_log.lower_bagua = 巽
```

所以合法。

---

## 6. EpisodeCode Derivation Rule

EpisodeCode64 必須由：

```text
first_log.lower_bagua + last_log.upper_bagua
```

推出。

Canonical:

```text
first_log.lower_bagua = 坎
last_log.upper_bagua = 乾
EpisodeCode = 坎乾 = EP-17
```

禁止：

```text
先決定 EP-17 再倒推 LogSequence
```

---

## 7. Required Output Fields

EpisodeInstance 第一版至少包含：

```yaml
schema_id: SCHEMA-03
schema_version: v1.0
episode_instance_id: EPI-000001
episode_state: finalized
episode_kind: log_sequence
agent_id: AGENT-001

temporal_extent:
  start_observation_ref: RO-000001
  end_observation_ref: RO-000003

log_sequence:
  sequence_order: ordered
  logs:
    - sequence_no: 1
      log_instance_ref: LOGI-000001
      log_code_ref: LOG-21
      lower_bagua: 坎
      upper_bagua: 巽
    - sequence_no: 2
      log_instance_ref: LOGI-000002
      log_code_ref: LOG-33
      lower_bagua: 巽
      upper_bagua: 乾

episode_boundary:
  start_bagua: 坎
  end_bagua: 乾
  boundary_source: first_log_lower_and_last_log_upper

episode_code:
  episode_code_ref: EP-17
  start_bagua: 坎
  end_bagua: 乾
  derivation: first_log.lower_bagua + last_log.upper_bagua
  lossy_summary: true

continuity_validation:
  log_sequence_continuous: true
  discontinuity_points: []

source_integrity:
  all_logs_finalized: true
  log_sequence_preserved: true
  source_log_transition_evidence_preserved: true

status_flags:
  episode_code_is_summary_not_replacement: true
```

---

## 8. Required Python Components

Suggested files:

```text
src\memory_system\episodes\__init__.py
src\memory_system\episodes\models.py
src\memory_system\episodes\builder.py
src\memory_system\episodes\validators.py
```

Required functions:

```python
build_episode_instance_from_logs(
    episode_instance_id: str,
    logs: list[LogInstance],
    episode_state: str = "finalized",
    agent_id: str | None = None,
) -> EpisodeInstance
```

```python
validate_log_sequence_continuity(logs: list[LogInstance]) -> list[str]
```

```python
derive_episode_code_from_logs(logs: list[LogInstance]) -> str
```

```python
validate_episode_instance(episode: EpisodeInstance) -> list[str]
```

---

## 9. Required Tests

Create:

```text
tests\test_episode_builder.py
```

Must test:

```text
1. LOG-21 + LOG-33 creates EpisodeInstance
2. EpisodeCode derived as EP-17
3. Episode start_bagua = 坎
4. Episode end_bagua = 乾
5. LogSequence is preserved
6. EpisodeCode is summary, not replacement
7. continuity check passes for 坎巽 + 巽乾
8. continuity check fails for discontinuous logs
9. Episode cannot be finalized if source logs are not finalized
10. 巽乾 is LOG-33, not LOG-37
```

---

## 10. Canonical Episode

Sprint 2 must support:

```yaml
episode_instance_id: EPI-000001
episode_state: finalized
log_sequence:
  - LOGI-000001 / LOG-21 / 坎 -> 巽
  - LOGI-000002 / LOG-33 / 巽 -> 乾
episode_code:
  EP-17 / 坎 -> 乾
```

---

## 11. Forbidden Behavior

RFC-1004 implementation must not:

```text
1. Use EpisodeCode64 to replace LogSequence
2. Create Episode by EP-code without source logs
3. Create Pattern
4. Create Impression
5. Run Retrieval
6. Create LearningCandidate
7. Create MutationRecord
8. Use Prediction / Simulation
9. Treat SemanticHexagram as boundary decider
10. Mutate source LogInstance
```

---

## 12. Acceptance Criteria

RFC-1004 passes when:

```text
1. canonical LOG-21 + LOG-33 creates EPI-000001
2. canonical EpisodeCode is EP-17
3. full LogSequence is preserved
4. continuity validation works
5. discontinuity validation fails when expected
6. uv run pytest tests/test_episode_builder.py passes
```

---

## 13. Quick Check

RFC-1004 的核心是：

```text
finalized LogSequence
  -> EpisodeInstance
```

不是：

```text
Pattern
Impression
Retrieval
Prediction
```
