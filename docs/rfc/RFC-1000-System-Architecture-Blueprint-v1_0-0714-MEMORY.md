# RFC-1000 System Architecture Blueprint

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1000
Name: System Architecture Blueprint
Version: v1.0
Status: Sprint 1 Draft
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - C:\Users\a5201\Desktop\0714-MEMORY\docs\rfc
Sprint:
  - Sprint 1: Foundation / Registry / Validation
```

---

## 1. Purpose

RFC-1000 是 0714-MEMORY 第一版的總系統架構施工圖。

第一版專注於：

```text
記憶區塊
記憶檢索
LearningCandidate
Audit
```

第一版不實作：

```text
Dreamer
RSSM
Prediction model
Simulation model
真實五行感測器
向量資料庫
大型 ML 訓練流程
```

Prediction / Simulation 只保留 schema 與 future interface，不作為 Sprint 1 runtime dependency。

---

## 2. First-Version Runtime Flow

第一版目標流程：

```text
Manual / Mock RegimeObservation
  -> LogInstance
    -> EpisodeInstance
      -> Pattern
        -> Impression
          -> Retrieval
            -> LearningCandidate
              -> Learning Gate
                -> MutationRecord / AuditRecord
```

其中 Sprint 1 只建立 foundation：

```text
Project skeleton
Registry loader
Validation engine skeleton
pytest strategy
RFC registry
```

Log / Episode / Retrieval 實作從後續 Sprint 開始。

---

## 3. Mandatory Registry Dependencies

任何 runtime module 實作前必須先讀取：

```text
docs\codebooks\CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md
docs\constitution\CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
docs\schemas\SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md
docs\rfc\RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

禁止 runtime 繞過：

```text
Codebook
Constitution
Schema
RFC
```

---

## 4. Architecture Layers

### 4.1 Registry Layer

職責：

```text
讀取 Codebook registry
讀取 Constitution registry
讀取 Schema registry
讀取 RFC registry
驗證必要文件存在
驗證版本字串存在
提供後續模組查詢依賴
```

第一版不需要完整 Markdown AST parser，但必須能做 file exists 與 basic version validation。

---

### 4.2 Manual / Mock Input Layer

第一版沒有真實五行 value / delta 來源，因此 RFC-1002 會使用：

```text
manual external_bagua input
manual internal_sixiang input
manual five-element delta input
fixture-based input
```

輸出必須符合：

```text
SCHEMA-01 RegimeObservation
```

---

### 4.3 Log Builder Layer

後續 RFC-1003 實作。

輸入：

```text
RegimeObservation sequence
manual lower_bagua / upper_bagua pair
mock fixtures
```

輸出：

```text
SCHEMA-02 LogInstance
```

必須分離：

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
```

核心禁止：

```text
CB-04 route_path 不得被當成 Log pair external_transition。
```

---

### 4.4 Episode Builder Layer

後續 RFC-1004 實作。

輸入：

```text
finalized LogInstance sequence
```

輸出：

```text
SCHEMA-03 EpisodeInstance
```

必須檢查：

```text
log_i.upper_bagua == log_{i+1}.lower_bagua
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
full LogSequence preserved
```

核心禁止：

```text
EpisodeCode64 不得取代 LogSequence。
```

---

### 4.5 Pattern Builder Layer

後續 RFC-1005 實作。

第一版可以使用簡化規則：

```text
exact EpisodeCode match
exact LogCode motif match
external_transition summary match
basin_route_evidence auxiliary match
```

Pattern signature 是摘要，不得取代 source_episode_refs。

---

### 4.6 Impression Builder Layer

後續 RFC-1006 實作。

第一版可以使用：

```text
support_pattern_count threshold
manual approval / Learning Gate approval
source_pattern_refs preserved
```

Impression 是長期抽象，不得取代 source Pattern trace。

---

### 4.7 Retrieval Layer

後續 RFC-1007 實作。

Retrieval 是 read-only。

可以產生：

```text
RetrievalResult
RetrievalTrace
LearningCandidate reference
```

不得直接：

```text
修改 Memory
更新 Pattern support_count
更新 Impression occurrence_count
建立 MutationRecord
finalized Log / Episode
```

---

### 4.8 Learning / Mutation Layer

後續 RFC-1008 實作。

正式寫入必須符合：

```text
LearningCandidate
  -> Learning Gate approve
    -> MutationRecord
      -> AuditRecord
```

MutationRecord 必須來自 approved LearningCandidate。

---

### 4.9 Prediction / Simulation Layer

第一版狀態：

```text
deferred
reserved
not implemented in v1 runtime
```

允許保留 schema 與 interface stub，但不得要求真實 Dreamer / RSSM / Simulation model。

---

## 5. Module Boundary Table

| Module | Reads Memory | Writes Memory | Emits Candidate | First-Version Status |
|---|---:|---:|---:|---|
| Registry Loader | Yes | No | No | Sprint 1 required |
| Validation Engine | Yes | No | No | Sprint 1 required |
| Manual Encoder | No | No | No | Sprint 2 |
| Log Builder | Evidence | Validated object only | Yes | Sprint 2 |
| Episode Builder | Logs | Validated object only | Yes | Sprint 2 |
| Pattern Builder | Episodes | Through allowed flow | Yes | Sprint 3 |
| Impression Builder | Patterns | Through allowed flow | Yes | Sprint 3 |
| Retrieval Engine | Yes | No | Yes | Sprint 4 |
| Learning Gate | Yes | Yes | No | Sprint 5 |
| Prediction / Simulation | Yes | No | Yes | Deferred |

---

## 6. Canonical Example

所有後續 RFC 測試優先使用：

```text
Meta-Regime path:
  坎 -> 巽 -> 乾

LogSequence:
  坎 -> 巽 = LOG-21
  巽 -> 乾 = LOG-33

EpisodeCode:
  坎 -> 乾 = EP-17
```

禁止：

```text
巽 -> 乾 = LOG-37
```

---

## 7. Environment Requirement

本專案使用 uv。

正式測試指令：

```bash
uv run pytest
```

指定測試：

```bash
uv run pytest tests/test_registry_loader.py
uv run pytest tests/test_global_invariants.py
```

---

## 8. Global Invariants

所有 RFC 與實作必須遵守：

```text
external_transition != basin_route_evidence
CB-04 route_path != Log pair external_transition
EpisodeCode64 != LogSequence
SemanticHexagram = meaning reference only
Retrieval = read-only
Prediction / Simulation = hypothetical / deferred
MutationRecord requires approved LearningCandidate
AuditRecord is append-only
```

---

## 9. Codex Scope for RFC-1000

Codex 實作 RFC-1000 時只建立：

```text
architecture constants
module boundary constants
Sprint scope metadata
reserved/deferred flags
basic tests
```

不得在 RFC-1000 中實作完整 Log / Episode / Retrieval pipeline。

---

## 10. Acceptance Criteria

RFC-1000 完成條件：

```text
1. Repository root 使用 C:\Users\a5201\Desktop\0714-MEMORY
2. Sprint 1 scope 明確
3. Prediction / Simulation 明確 deferred
4. Global invariants 可被測試引用
5. uv run pytest 可執行
```
