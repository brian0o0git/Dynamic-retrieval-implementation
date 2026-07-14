# RFC-1010 Validation Engine & Test Strategy

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1010
Name: Validation Engine & Test Strategy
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

RFC-1010 定義第一版 validation engine 與測試策略。

核心目標不是先完成所有演算法，而是先建立防呆測試，保護以下邊界：

```text
路徑正確
registry 正確
code mapping 正確
schema state 不混用
external_transition / basin_route_evidence 不混用
EpisodeCode 不取代 LogSequence
Retrieval read-only
Prediction / Simulation deferred
MutationRecord requires approved LearningCandidate
```

---

## 2. Test Command

正式測試指令：

```bash
uv run pytest
```

指定測試：

```bash
uv run pytest tests/test_project_paths.py
uv run pytest tests/test_registry_loader.py
uv run pytest tests/test_codebook_lookup.py
uv run pytest tests/test_global_invariants.py
uv run pytest tests/test_validation_engine.py
```

禁止只寫 `pytest` 作為正式測試指令。

---

## 3. Validation Engine Responsibilities

第一版 Validation Engine 應提供：

```text
validate_project_paths()
validate_registry_files()
validate_codebook_mapping()
validate_global_invariants()
validate_no_forbidden_active_dependencies()
validate_canonical_example()
```

後續 Sprint 再擴充：

```text
validate_regime_observation()
validate_log_instance()
validate_episode_instance()
validate_pattern()
validate_impression()
validate_retrieval_result()
validate_learning_candidate()
```

---

## 4. Path Validation

必須檢查：

```text
repository root = C:\Users\a5201\Desktop\0714-MEMORY
docs/codebooks exists
docs/constitution exists
docs/schemas exists
docs/rfc exists
src exists
tests exists
```

active config 不得包含：

```text
D:\Users\a5201\Desktop\0714-MEMORY
```

---

## 5. Registry Validation

必須檢查：

```text
CB-INDEX v2.2 exists
CONST-INDEX v2.1 exists
SCHEMA-INDEX v1.0 exists
RFC-INDEX v1.0 exists
```

最低驗證：

```text
file exists
document ID exists
version string exists
active registry entries present
```

---

## 6. Codebook Lookup Validation

必須測試 canonical mappings：

```text
CB-01:
  坎 = 010
  巽 = 110
  乾 = 111

CB-05:
  坎巽 = LOG-21
  巽乾 = LOG-33

CB-06:
  坎乾 = EP-17
```

必須測試禁止：

```text
巽乾 != LOG-37
```

---

## 7. Transition Evidence Boundary Validation

必須測試：

```text
external_transition != basin_route_evidence
CB-04 route_path != Log pair external_transition
basin_route_evidence is auxiliary evidence
route_evidence_is_boundary_decider = false
```

Canonical distinction：

```text
坎 -> 巽 external_transition:
  缺水過火缺木 -> 過水過火缺木
  changed_axes = [水]

坎 + 防守 basin_route_evidence:
  缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

這兩者不得被同一欄位表示。

---

## 8. Episode Boundary Validation

必須測試：

```text
LogSequence:
  LOG-21 坎巽
  LOG-33 巽乾

EpisodeCode:
  EP-17 坎乾
```

確認：

```text
episode_start_bagua = first_log.lower_bagua = 坎
episode_end_bagua = last_log.upper_bagua = 乾
EpisodeCode64 = EP-17
```

禁止：

```text
先決定 EP-17 再倒推 LogSequence
```

---

## 9. Retrieval Read-Only Validation

必須測試 Retrieval 不會直接修改：

```text
Pattern.support_count
Pattern.occurrence_count
Impression.occurrence_count
MemoryTree
LogInstance
EpisodeInstance
```

Retrieval 只能輸出：

```text
RetrievalResult
RetrievalTrace
LearningCandidate reference
```

---

## 10. Learning Gate Validation

必須測試：

```text
MutationRecord requires approved LearningCandidate
AuditRecord append-only
RetrievalResult cannot create MutationRecord directly
PredictionErrorRecord cannot create MutationRecord directly
```

Sprint 1 可用 stub object 測試。

---

## 11. Prediction / Simulation Deferred Validation

第一版必須測試：

```text
Prediction / Simulation status = deferred / reserved
PredictionCandidate is hypothetical
SimulationTrace is hypothetical
PredictionErrorRecord cannot create MutationRecord directly
```

不需要真實模型。

---

## 12. Required Test Files

Sprint 1 至少建立：

```text
tests/test_project_paths.py
tests/test_registry_loader.py
tests/test_codebook_lookup.py
tests/test_global_invariants.py
tests/test_validation_engine.py
```

後續 Sprint 再加入：

```text
tests/test_manual_encoder.py
tests/test_log_builder.py
tests/test_episode_builder.py
tests/test_pattern_builder.py
tests/test_impression_builder.py
tests/test_retrieval_engine.py
tests/test_learning_gate.py
```

---

## 13. Test Fixtures

建議建立：

```text
tests/fixtures/canonical_path_kan_xun_qian.yaml
```

內容：

```yaml
bagua_path:
  - 坎
  - 巽
  - 乾
log_sequence:
  - log_code_ref: LOG-21
    lower_bagua: 坎
    upper_bagua: 巽
  - log_code_ref: LOG-33
    lower_bagua: 巽
    upper_bagua: 乾
episode_code:
  episode_code_ref: EP-17
  start_bagua: 坎
  end_bagua: 乾
```

---

## 14. Forbidden Active Dependencies

active RFC / Schema / config 不得引用：

```text
CB-04 v2.1
CB-INDEX v2.1
CONST-02 v2.1
LOG-37 巽乾
D:\Users\a5201\Desktop\0714-MEMORY
```

若出現在 changelog 或 deprecated note，可允許；若出現在 active dependency、config 或 canonical example，必須 fail。

---

## 15. Global Invariant Tests

測試必須保護：

```text
external_transition != basin_route_evidence
EpisodeCode64 != LogSequence
Retrieval = read-only
Prediction / Simulation = deferred
MutationRecord requires approved LearningCandidate
AuditRecord = append-only
```

---

## 16. Acceptance Criteria

RFC-1010 通過條件：

```text
1. uv run pytest 可執行
2. 至少建立 Sprint 1 測試檔
3. path validation 通過
4. registry validation 通過
5. canonical code validation 通過
6. global invariant validation 通過
7. Prediction / Simulation deferred validation 通過
8. Retrieval read-only validation 可用 stub 通過
```
