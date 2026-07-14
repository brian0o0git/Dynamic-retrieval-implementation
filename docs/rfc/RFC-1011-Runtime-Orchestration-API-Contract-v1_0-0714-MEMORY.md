# RFC-1011 Runtime Orchestration & API Contract

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1011
Name: Runtime Orchestration & API Contract
Version: v1.0
Status: Sprint 5 Draft
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - C:\Users\a5201\Desktop\0714-MEMORY\docs\rfc

Sprint:
  - Sprint 5: Learning Gate / Runtime Integration

Primary Purpose:
  - 定義第一版 end-to-end runtime orchestration
  - 串接 Sprint 1 ~ Sprint 5 的核心模組
  - 固定 manual observation -> log -> episode -> pattern -> impression -> retrieval -> learning 的流程
  - 固定 API input / output contract
  - 固定 visual/debug 前的可驗證資料鏈
  - 固定 Prediction / Simulation / GUI 為 deferred 或 future
```

---

## 1. Scope

RFC-1011 定義第一版 runtime orchestration。

第一版以可測試的 deterministic pipeline 為主：

```text
Manual RegimeObservation
  -> LogInstance
    -> EpisodeInstance
      -> Pattern
        -> Impression
          -> Retrieval
            -> LearningCandidate
              -> MutationRecord
                -> AuditRecord
```

第一版可以使用 in-memory store，不要求資料庫。

---

## 2. Non-Goals

RFC-1011 v1.0 不實作：

```text
1. GUI
2. web server
3. REST API service
4. database persistence
5. vector database
6. Prediction / Simulation
7. Dreamer / RSSM
8. real-time streaming
9. multi-agent synchronization
```

API contract 可先用 Python function interface 表示。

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
RFC-1000 System Architecture Blueprint v1.0
RFC-1001 Repository Architecture & Registry Loading v1.0
RFC-1002 RegimeObservation Manual Encoder Pipeline v1.0
RFC-1003 LogInstance Builder Pipeline v1.0
RFC-1004 EpisodeInstance Builder Pipeline v1.0
RFC-1005 Pattern Builder Pipeline v1.0
RFC-1006 Impression Consolidation Pipeline v1.0
RFC-1007 Retrieval Runtime Pipeline v1.0
RFC-1008 Learning Gate & Mutation Pipeline v1.0
RFC-1010 Validation Engine & Test Strategy v1.0
```

---

## 4. Runtime Orchestration Definition

Runtime Orchestration 是：

```text
把已通過的模組串成一條可測試流程
```

它不是：

```text
新的 codebook
新的 schema
新的 constitution
GUI
Prediction runtime
```

Runtime 必須尊重各 Sprint 邊界：

```text
1. Observation 不得直接變 Episode
2. Log 不得丟失 external_transition / basin_route_evidence
3. Episode 不得丟失 LogSequence
4. Pattern 不得丟失 source_episode_refs
5. Impression 不得丟失 source_pattern_refs
6. Retrieval 必須 read-only
7. Mutation 必須經 approved LearningCandidate
8. Audit 必須 append-only
```

---

## 5. Required End-to-End Flow

第一版必須支援 canonical flow：

```text
1. 手動建立 RO-000001 = 坎 / 防守
2. 手動建立 RO-000002 = 巽 / 專家
3. 手動建立 RO-000003 = 乾 / 專家
4. 建立 LOGI-000001 = 坎 -> 巽 = LOG-21
5. 建立 LOGI-000002 = 巽 -> 乾 = LOG-33
6. 建立 EPI-000001 = 坎 -> 乾 = EP-17
7. 建立 PAT-000001 from EPI-000001
8. 建立 IMP-000001 from PAT-000001
9. 建立 RQ-000001 for EP-17 / LOG-21 / LOG-33
10. Retrieval returns RR-000001 + RT-000001
11. 建立 LC-000001 from RR-000001
12. Approve LC-000001
13. 建立 MUT-000001
14. 建立 AUD-000001
```

---

## 6. Required Runtime API

Suggested file:

```text
src\memory_system\runtime\orchestrator.py
```

Required functions:

```python
build_canonical_memory_chain(agent_id: str = "AGENT-001") -> dict
```

Returns:

```yaml
observations:
  - RO-000001
  - RO-000002
  - RO-000003
logs:
  - LOGI-000001
  - LOGI-000002
episode: EPI-000001
pattern: PAT-000001
impression: IMP-000001
```

---

```python
run_canonical_retrieval(memory_chain: dict) -> dict
```

Returns:

```yaml
query: RQ-000001
result: RR-000001
trace: RT-000001
top_match_ref: IMP-000001
```

---

```python
run_canonical_learning_flow(memory_chain: dict, retrieval_bundle: dict) -> dict
```

Returns:

```yaml
learning_candidate: LC-000001
mutation_record: MUT-000001
audit_record: AUD-000001
```

---

```python
run_end_to_end_canonical_flow(agent_id: str = "AGENT-001") -> dict
```

Returns:

```yaml
memory_chain: ...
retrieval_bundle: ...
learning_bundle: ...
validation:
  log_codes_correct: true
  episode_code_correct: true
  pattern_created: true
  impression_created: true
  retrieval_read_only: true
  mutation_requires_learning_candidate: true
  audit_append_only: true
```

---

## 7. In-Memory Store

Sprint 5 可以建立簡單 in-memory store。

Suggested file:

```text
src\memory_system\runtime\store.py
```

Suggested object:

```python
@dataclass
class InMemoryStore:
    observations: list
    logs: list
    episodes: list
    patterns: list
    impressions: list
    retrieval_results: list
    retrieval_traces: list
    learning_candidates: list
    mutation_records: list
    audit_records: list
```

Rules:

```text
1. Retrieval may read store.
2. Retrieval may write RetrievalResult / RetrievalTrace.
3. Retrieval may not update Memory objects.
4. Learning Gate may apply controlled update only after MutationRecord.
5. AuditRecord append-only.
```

---

## 8. Runtime Validation

The orchestrator must expose:

```python
validate_runtime_chain(runtime_output: dict) -> list[str]
```

Must validate:

```text
1. LOGI-000001.log_code_ref = LOG-21
2. LOGI-000002.log_code_ref = LOG-33
3. Episode.episode_code_ref = EP-17
4. Episode preserves LogSequence
5. Pattern preserves source_episode_refs
6. Impression preserves source_pattern_refs
7. Retrieval top result is IMP-000001
8. Retrieval read_only_validation all false
9. LearningCandidate approved before MutationRecord
10. MutationRecord has approved_candidate_ref
11. AuditRecord append_only = true
12. Prediction / Simulation not invoked
```

---

## 9. API Boundary Rules

Runtime API must not:

```text
1. create Log without RegimeObservation or explicit Bagua pair
2. create Episode without source Logs
3. create Pattern without source Episode
4. create Impression without source Pattern
5. mutate Memory during Retrieval
6. create MutationRecord without approved LearningCandidate
7. mutate AuditRecord
8. invoke Prediction / Simulation
```

---

## 10. Debug Output Contract

Runtime functions should return serializable structures or dataclass objects that can be converted to dict.

For future visualization, each object should expose or be convertible to:

```text
id
state
type
source_refs
code_refs
summary
validation
```

Do not build GUI in this RFC.

---

## 11. Required Python Components

Suggested files:

```text
src\memory_system\runtime\__init__.py
src\memory_system\runtime\store.py
src\memory_system\runtime\orchestrator.py
src\memory_system\runtime\validators.py
```

Required functions:

```python
build_canonical_memory_chain(...)
run_canonical_retrieval(...)
run_canonical_learning_flow(...)
run_end_to_end_canonical_flow(...)
validate_runtime_chain(...)
```

---

## 12. Required Tests

Create:

```text
tests\test_runtime_orchestration.py
```

Must test:

```text
1. end-to-end canonical flow runs
2. observations contain 坎 / 巽 / 乾
3. logs contain LOG-21 and LOG-33
4. episode contains EP-17
5. episode preserves complete LogSequence
6. pattern contains source_episode_refs
7. impression contains source_pattern_refs
8. retrieval top result is IMP-000001
9. retrieval read_only_validation all false
10. learning candidate exists before mutation
11. mutation record references approved candidate
12. audit record references mutation record
13. audit record append_only is true
14. runtime does not invoke Prediction / Simulation
15. runtime validation returns no errors
```

---

## 13. Canonical Expected Output

The full flow should produce:

```text
RO-000001
RO-000002
RO-000003
LOGI-000001 / LOG-21
LOGI-000002 / LOG-33
EPI-000001 / EP-17
PAT-000001
IMP-000001
RQ-000001
RR-000001
RT-000001
LC-000001
MUT-000001
AUD-000001
```

---

## 14. Required Tests Command

Targeted:

```bash
uv run pytest tests/test_runtime_orchestration.py
```

Full:

```bash
uv run pytest
```

---

## 15. Forbidden Behavior

RFC-1011 implementation must not:

```text
1. Implement GUI
2. Implement Prediction / Simulation
3. Implement Dreamer / RSSM
4. Use vector database
5. Mutate Memory during Retrieval
6. Bypass Learning Gate
7. Create MutationRecord before approval
8. Replace LogSequence with EpisodeCode
9. Replace source_episode_refs with Pattern signature
10. Replace source_pattern_refs with Impression signature
11. Treat basin_route_evidence as external_transition
```

---

## 16. Acceptance Criteria

RFC-1011 passes when:

```text
1. canonical end-to-end flow runs
2. all canonical IDs and codes are correct
3. LogSequence is preserved
4. Pattern / Impression source trace is preserved
5. Retrieval is read-only
6. LearningCandidate precedes MutationRecord
7. AuditRecord is append-only
8. runtime validation passes
9. Prediction / Simulation not invoked
10. uv run pytest tests/test_runtime_orchestration.py passes
```

---

## 17. Quick Check

RFC-1011 的核心是：

```text
把 Sprint 1 ~ Sprint 5 串起來
```

不是：

```text
GUI
Prediction
Simulation
Database
```

第一版 runtime 只要可以穩定跑 canonical memory chain，就達成目標。
