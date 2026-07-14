# RFC-1008 Learning Gate & Mutation Pipeline

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1008
Name: Learning Gate & Mutation Pipeline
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
  - 定義 LearningCandidate / Learning Gate / MutationRecord / AuditRecord 的第一版流程
  - 固定 Retrieval 不得直接修改 Memory
  - 固定 MutationRecord 必須來自 approved LearningCandidate
  - 固定 AuditRecord 必須 append-only
  - 固定第一版以人工 approve / reject 或 deterministic gate rule 為主
  - 固定 Prediction / Simulation 仍為 deferred
```

---

## 1. Scope

RFC-1008 定義 Sprint 5 的 Learning Gate 與 Mutation Pipeline。

Sprint 5 的目標不是建立複雜自動學習模型，而是建立安全的 Memory 更新治理流程：

```text
RetrievalResult / Human Review / Runtime Suggestion
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
        -> AuditRecord
          -> controlled Memory update
```

第一版支援：

```text
1. LearningCandidate 建立
2. LearningCandidate approve / reject
3. MutationRecord 建立
4. AuditRecord append-only
5. controlled Pattern / Impression update
6. no direct mutation enforcement
7. rollback metadata placeholder
```

---

## 2. Non-Goals

RFC-1008 v1.0 不實作：

```text
1. Prediction / Simulation runtime
2. Dreamer / RSSM
3. automatic ML training
4. vector database update
5. GUI
6. autonomous unreviewed memory mutation
7. complex conflict resolution
8. real database transaction system
```

若未來要做 PredictionError -> LearningCandidate，應由 RFC-1009 或後續版本處理。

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
SCHEMA-04 Pattern Schema v1.0
SCHEMA-05 Impression Schema v1.0
SCHEMA-06 Retrieval Query / Result / Trace Schema v1.0
SCHEMA-07 LearningCandidate / MutationRecord / AuditRecord Schema v1.0
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
CONST-05 Learning-Mutation Constitution v2.1
RFC-1005 Pattern Builder Pipeline v1.0
RFC-1006 Impression Consolidation Pipeline v1.0
RFC-1007 Retrieval Runtime Pipeline v1.0
```

---

## 4. LearningCandidate Definition

LearningCandidate 是：

```text
可能要改 Memory 的提案
```

LearningCandidate 不是：

```text
正式 mutation
MutationRecord
AuditRecord
RetrievalResult
```

LearningCandidate 可以由下列來源產生：

```text
1. RetrievalResult suggestion
2. human review
3. runtime orchestration suggestion
4. future PredictionErrorRecord
```

Sprint 5 第一版只要求：

```text
RetrievalResult / human review -> LearningCandidate
```

---

## 5. MutationRecord Definition

MutationRecord 是：

```text
正式記錄 Memory 被如何改動的 object
```

MutationRecord 必須來自：

```text
approved LearningCandidate
```

禁止：

```text
RetrievalResult -> MutationRecord
PredictionErrorRecord -> MutationRecord
Human note -> MutationRecord
```

除非中間先建立並 approve LearningCandidate。

---

## 6. AuditRecord Definition

AuditRecord 是：

```text
append-only 的稽核紀錄
```

AuditRecord 必須記錄：

```text
1. mutation_ref
2. candidate_ref
3. approver
4. approval_time
5. reason
6. before_snapshot_ref or summary
7. after_snapshot_ref or summary
8. rollback_supported
9. constitution_check
10. schema_check
```

AuditRecord 不得被覆寫。

若要更正 AuditRecord，必須建立新的 AuditRecord。

---

## 7. Supported Mutation Targets

Sprint 5 第一版允許的 mutation target：

```text
Pattern
Impression
```

允許的 mutation action：

```text
create
update
supersede
deprecate
```

第一版不建議直接 mutation：

```text
RegimeObservation
LogInstance
EpisodeInstance
```

若未來要修改 LogInstance evidence，必須明確指定 target field：

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
endpoint_evidence
```

禁止使用模糊欄位：

```text
transition_path
route
path
log_evidence
```

---

## 8. Required LearningCandidate Fields

LearningCandidate 第一版至少包含：

```yaml
schema_id: SCHEMA-07
schema_version: v1.0
learning_candidate_id: LC-000001
candidate_state: proposed
candidate_kind: memory_update

source:
  source_type: retrieval_result
  source_ref: RR-000001
  source_trace_ref: RT-000001
  source_summary: Retrieval found repeated EP-17 / LOG-21 / LOG-33 motif.

proposal:
  target_object_type: pattern
  target_object_ref: PAT-000001
  mutation_action: update
  mutation_target_field: support_metrics
  proposed_change:
    support_count_delta: 1
    occurrence_count_delta: 1

evidence:
  episode_code_refs:
    - EP-17
  log_code_refs:
    - LOG-21
    - LOG-33
  source_episode_refs:
    - EPI-000001
  source_pattern_refs:
    - PAT-000001
  evidence_boundary_preserved: true
  external_transition_evidence_refs:
    - LOGI-000001.external_transition
    - LOGI-000002.external_transition
  basin_route_evidence_refs:
    - LOGI-000001.basin_route_evidence

gate_status:
  requires_approval: true
  approved: false
  rejected: false
  approver: null
  approval_reason: null
```

---

## 9. Learning Gate Rule

Learning Gate 必須檢查：

```text
1. candidate exists
2. candidate_state is proposed / under_review
3. target_object_type allowed
4. mutation_action allowed
5. evidence exists
6. evidence boundary preserved
7. Retrieval did not directly mutate Memory
8. target field is not forbidden
9. Constitution compatibility
10. Schema compatibility
```

若全部通過且人工或 deterministic rule approve：

```text
candidate_state = approved
```

若不通過：

```text
candidate_state = rejected
```

---

## 10. MutationRecord Fields

MutationRecord 第一版至少包含：

```yaml
schema_id: SCHEMA-07
schema_version: v1.0
mutation_record_id: MUT-000001
mutation_state: applied
approved_candidate_ref: LC-000001

mutation:
  target_object_type: pattern
  target_object_ref: PAT-000001
  mutation_action: update
  mutation_target_field: support_metrics
  before_summary:
    support_count: 1
    occurrence_count: 1
  after_summary:
    support_count: 2
    occurrence_count: 2

validation:
  approved_candidate_exists: true
  candidate_approved: true
  schema_compatible: true
  constitution_compatible: true
  direct_retrieval_write: false
  prediction_direct_write: false

audit:
  audit_record_ref: AUD-000001
```

---

## 11. AuditRecord Fields

AuditRecord 第一版至少包含：

```yaml
schema_id: SCHEMA-07
schema_version: v1.0
audit_record_id: AUD-000001
audit_state: appended
audit_kind: mutation_audit

references:
  learning_candidate_ref: LC-000001
  mutation_record_ref: MUT-000001
  target_object_ref: PAT-000001

approval:
  approver_type: human_or_test_gate
  approver_id: USER-001
  approved_at: null
  approval_reason: Evidence boundary preserved and source trace valid.

checks:
  constitution_check_passed: true
  schema_check_passed: true
  retrieval_read_only_check_passed: true
  mutation_requires_learning_candidate_check_passed: true
  audit_append_only_check_passed: true

immutability:
  append_only: true
  supersedes_audit_ref: null
  correction_requires_new_audit_record: true
```

---

## 12. Controlled Memory Update

Sprint 5 第一版可以用 in-memory object update。

允許：

```text
1. update Pattern.support_metrics
2. update Impression.consolidation_metrics
3. create new Pattern through approved candidate
4. create new Impression through approved candidate
```

每次 update 必須：

```text
1. have approved LearningCandidate
2. create MutationRecord
3. create AuditRecord
4. preserve before / after summary
```

---

## 13. Required Python Components

Suggested files:

```text
src\memory_system\learning\__init__.py
src\memory_system\learning\models.py
src\memory_system\learning\candidate.py
src\memory_system\learning\gate.py
src\memory_system\learning\mutation.py
src\memory_system\learning\audit.py
src\memory_system\learning\validators.py
```

Required functions:

```python
create_learning_candidate(
    learning_candidate_id: str,
    source_type: str,
    source_ref: str,
    target_object_type: str,
    target_object_ref: str,
    mutation_action: str,
    mutation_target_field: str,
    proposed_change: dict,
    evidence: dict | None = None,
) -> LearningCandidate
```

```python
review_learning_candidate(
    candidate: LearningCandidate,
    approve: bool,
    approver_id: str,
    approval_reason: str,
) -> LearningCandidate
```

```python
create_mutation_record_from_candidate(
    mutation_record_id: str,
    candidate: LearningCandidate,
    before_summary: dict,
    after_summary: dict,
) -> MutationRecord
```

```python
create_audit_record(
    audit_record_id: str,
    candidate: LearningCandidate,
    mutation_record: MutationRecord,
    approver_id: str,
    approval_reason: str,
) -> AuditRecord
```

```python
validate_learning_candidate(candidate: LearningCandidate) -> list[str]
validate_mutation_record(record: MutationRecord) -> list[str]
validate_audit_record(record: AuditRecord) -> list[str]
```

---

## 14. Required Tests

Create:

```text
tests\test_learning_gate.py
```

Must test:

```text
1. RetrievalResult can produce LearningCandidate proposal
2. LearningCandidate is not MutationRecord
3. proposed LearningCandidate can be approved
4. rejected LearningCandidate cannot create MutationRecord
5. approved LearningCandidate can create MutationRecord
6. MutationRecord requires approved_candidate_ref
7. MutationRecord cannot be created directly from RetrievalResult
8. AuditRecord is created with MutationRecord
9. AuditRecord is append-only
10. mutation_target_field cannot be transition_path
11. mutation_target_field must be explicit for Log evidence mutations
12. controlled Pattern support_metrics update requires MutationRecord
13. Retrieval read-only invariant remains true
14. Prediction / Simulation remains deferred
```

---

## 15. Canonical Sprint 5 Scenario

Canonical flow:

```text
RR-000001 retrieves IMP-000001 / PAT-000001 for EP-17 + LOG-21 + LOG-33.
Human review decides this repeated evidence should update PAT-000001 support metrics.
System creates LC-000001.
Learning Gate approves LC-000001.
System creates MUT-000001.
System creates AUD-000001.
Pattern support_count update is allowed only after MUT-000001 exists.
```

Expected chain:

```text
RR-000001
  -> LC-000001
    -> MUT-000001
      -> AUD-000001
```

Forbidden chain:

```text
RR-000001
  -> MUT-000001
```

---

## 16. Forbidden Behavior

RFC-1008 implementation must not:

```text
1. Allow RetrievalResult to directly mutate Memory
2. Allow RetrievalResult to directly create MutationRecord
3. Allow PredictionErrorRecord to directly create MutationRecord
4. Create MutationRecord without approved LearningCandidate
5. Modify AuditRecord in place
6. Use transition_path as mutation_target_field
7. Use ambiguous mutation target route / path / log_evidence
8. Mutate LogInstance evidence without explicit target field
9. Use Prediction / Simulation runtime
10. Run GUI
```

---

## 17. Acceptance Criteria

RFC-1008 passes when:

```text
1. LearningCandidate / MutationRecord / AuditRecord are implemented
2. LearningCandidate can be approved / rejected
3. approved LearningCandidate can create MutationRecord
4. rejected LearningCandidate cannot create MutationRecord
5. MutationRecord requires approved_candidate_ref
6. AuditRecord is append-only
7. Retrieval cannot directly mutate Memory
8. Retrieval cannot directly create MutationRecord
9. forbidden mutation_target_field values fail validation
10. uv run pytest tests/test_learning_gate.py passes
```

---

## 18. Quick Check

RFC-1008 的核心是：

```text
LearningCandidate
  -> Learning Gate
    -> MutationRecord
      -> AuditRecord
```

不是：

```text
Retrieval runtime
Prediction
Simulation
GUI
```

核心規則：

```text
正式修改 Memory 之前，必須先有 approved LearningCandidate。
```
