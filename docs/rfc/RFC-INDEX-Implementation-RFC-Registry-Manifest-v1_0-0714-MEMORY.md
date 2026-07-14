# RFC-INDEX Implementation RFC Registry Manifest

```text
Document Type: RFC Registry Manifest
RFC ID: RFC-INDEX
Name: Implementation RFC Registry Manifest
Version: v1.0
Status: Sprint 1 Draft
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - C:\Users\a5201\Desktop\0714-MEMORY\docs\rfc
```

---

## 1. Purpose

RFC-INDEX 是 0714-MEMORY 的 implementation RFC 登錄表。

它固定：

```text
RFC 版本
RFC 狀態
Sprint 分組
Codex 實作順序
uv run pytest 驗證方式
Prediction / Simulation deferred 狀態
```

---

## 2. Mandatory Global Settings

Repository Root：

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

Test Command：

```bash
uv run pytest
```

First-Version Focus：

```text
Memory Block
Memory Retrieval
LearningCandidate
Audit
```

Deferred：

```text
Dreamer
RSSM
Prediction model
Simulation model
```

---

## 3. Active RFC Registry

| RFC | Version | Status | Sprint | Implementation |
|---|---:|---|---|---|
| RFC-1000 | v1.0 | Active Draft | Sprint 1 | Required |
| RFC-1001 | v1.0 | Active Draft | Sprint 1 | Required |
| RFC-1002 | v1.0 | Planned | Sprint 2 | Required |
| RFC-1003 | v1.0 | Planned | Sprint 2 | Required |
| RFC-1004 | v1.0 | Planned | Sprint 2 | Required |
| RFC-1005 | v1.0 | Planned | Sprint 3 | Required |
| RFC-1006 | v1.0 | Planned | Sprint 3 | Required |
| RFC-1007 | v1.0 | Planned | Sprint 4 | Required |
| RFC-1008 | v1.0 | Planned | Sprint 5 | Required, simplified |
| RFC-1009 | v1.0 | Deferred | Future | Reserved only |
| RFC-1010 | v1.0 | Active Draft | Sprint 1 | Required |
| RFC-1011 | v1.0 | Planned | Sprint 5 | Required |
| RFC-1012 | v1.0 | Optional / Deferred | Future | Optional |
| RFC-INDEX | v1.0 | Active Draft | Sprint 1 | Required |

---

## 4. RFC File Registry

| RFC | File |
|---|---|
| RFC-1000 | `RFC-1000-System-Architecture-Blueprint-v1_0-0714-MEMORY.md` |
| RFC-1001 | `RFC-1001-Repository-Architecture-Registry-Loading-v1_0-0714-MEMORY.md` |
| RFC-1002 | `RFC-1002-RegimeObservation-Manual-Encoder-Pipeline-v1_0-0714-MEMORY.md` |
| RFC-1003 | `RFC-1003-LogInstance-Builder-Pipeline-v1_0-0714-MEMORY.md` |
| RFC-1004 | `RFC-1004-EpisodeInstance-Builder-Pipeline-v1_0-0714-MEMORY.md` |
| RFC-1005 | `RFC-1005-Pattern-Builder-Pipeline-v1_0-0714-MEMORY.md` |
| RFC-1006 | `RFC-1006-Impression-Consolidation-Pipeline-v1_0-0714-MEMORY.md` |
| RFC-1007 | `RFC-1007-Retrieval-Runtime-Pipeline-v1_0-0714-MEMORY.md` |
| RFC-1008 | `RFC-1008-Learning-Gate-Mutation-Pipeline-v1_0-0714-MEMORY.md` |
| RFC-1009 | `RFC-1009-Prediction-Simulation-Reserved-v1_0-0714-MEMORY.md` |
| RFC-1010 | `RFC-1010-Validation-Engine-Test-Strategy-v1_0-0714-MEMORY.md` |
| RFC-1011 | `RFC-1011-Runtime-Orchestration-API-Contract-v1_0-0714-MEMORY.md` |
| RFC-1012 | `RFC-1012-GUI-Debug-Inspector-Blueprint-v1_0-0714-MEMORY.md` |
| RFC-INDEX | `RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md` |

---

## 5. Sprint Plan

### Sprint 1: Foundation / Registry / Validation

Files：

```text
RFC-1000
RFC-1001
RFC-1010
RFC-INDEX
```

Goal：

```text
建立專案架構
固定 C 槽 repository root
建立 registry loader
建立 validation / pytest 策略
確認 uv run pytest 可執行
```

Acceptance：

```bash
uv run pytest
```

---

### Sprint 2: Manual Observation / Log / Episode Core

Files：

```text
RFC-1002
RFC-1003
RFC-1004
```

Goal：

```text
手動 / mock 輸入 RegimeObservation
建立 LogInstance
建立 EpisodeInstance
驗證 LOG-21、LOG-33、EP-17
```

---

### Sprint 3: Memory Block Formation

Files：

```text
RFC-1005
RFC-1006
```

Goal：

```text
finalized Episode -> Pattern
approved Pattern -> Impression
保留 source trace
不混用 external_transition / basin_route_evidence
```

---

### Sprint 4: Memory Retrieval

Files：

```text
RFC-1007
```

Goal：

```text
RetrievalQuery
RetrievalResult
RetrievalTrace
read-only enforcement
LearningCandidate reference
```

---

### Sprint 5: Learning Gate / Runtime Integration

Files：

```text
RFC-1008
RFC-1011
```

Goal：

```text
LearningCandidate
Learning Gate approve / reject
MutationRecord
AuditRecord
manual observation -> retrieval -> learning candidate
```

---

### Future / Deferred

Files：

```text
RFC-1009
RFC-1012
```

RFC-1009 只保留 reserved interface，不實作 Dreamer / RSSM / Simulation model。

RFC-1012 為 optional debug GUI。

---

## 6. Codex Implementation Rule

Codex 不得一次實作全部 RFC。

必須按 Sprint：

```text
Sprint 1 -> uv run pytest -> report
Sprint 2 -> uv run pytest -> report
Sprint 3 -> uv run pytest -> report
Sprint 4 -> uv run pytest -> report
Sprint 5 -> uv run pytest -> report
```

每個 Sprint 完成後必須回報：

```text
1. 實作了哪些檔案
2. 讀取了哪些 registry
3. 跑了哪些 uv run pytest 指令
4. 通過 / 失敗測試
5. 是否有違反 Constitution / Schema 的風險
```

---

## 7. Sprint 1 Codex Scope

Codex 在 Sprint 1 只能做：

```text
project skeleton
registry loader
path config
validation skeleton
test skeleton
basic constants
```

不得做：

```text
Log builder
Episode builder
Pattern builder
Impression builder
Retrieval runtime
Learning Gate
Prediction model
Simulation model
```

---

## 8. Required Global Invariants

所有 RFC 都必須遵守：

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

## 9. Canonical Example

固定範例：

```text
坎 -> 巽 -> 乾
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

禁止：

```text
巽 -> 乾 = LOG-37
```

---

## 10. Machine-Readable Summary

```yaml
RFC-INDEX:
  workspace_name: 0714-MEMORY
  repository_root: "C:\\Users\\a5201\\Desktop\\0714-MEMORY"
  version: v1.0
  test_command: "uv run pytest"

  active_registry_dependencies:
    codebook_registry: CB-INDEX v2.2
    constitution_registry: CONST-INDEX v2.1
    schema_registry: SCHEMA-INDEX v1.0

  sprint_1:
    required:
      - RFC-1000 v1.0
      - RFC-1001 v1.0
      - RFC-1010 v1.0
      - RFC-INDEX v1.0

  sprint_2:
    planned:
      - RFC-1002 v1.0
      - RFC-1003 v1.0
      - RFC-1004 v1.0

  sprint_3:
    planned:
      - RFC-1005 v1.0
      - RFC-1006 v1.0

  sprint_4:
    planned:
      - RFC-1007 v1.0

  sprint_5:
    planned:
      - RFC-1008 v1.0
      - RFC-1011 v1.0

  deferred:
    - RFC-1009 v1.0
    - RFC-1012 v1.0
```
