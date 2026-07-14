# SCHEMA-07 LearningCandidate / MutationRecord / AuditRecord Schema

```text
Document Type: Schema
Schema ID: SCHEMA-07
Name: LearningCandidate / MutationRecord / AuditRecord Schema
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Data Contract
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0
  - CONST-05 Learning-Mutation Constitution v2.1

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 定義 LearningCandidate / MutationRecord / AuditRecord 的資料格式
  - 固定 LearningCandidate 是候選，不是正式寫入結果
  - 固定 MutationRecord 是 Memory mutation 的正式紀錄
  - 固定 AuditRecord 是所有 mutation / rollback / rejection / anomaly 的可稽核紀錄
  - 固定 Retrieval / Prediction / Simulation 不得直接產生 MutationRecord
  - 固定 LogInstance evidence mutation 必須明確標示 target field
  - 固定 external_transition / basin_route_evidence / observed_atomic_route / transition_validation 不得混用
```

---

## 1. Purpose

SCHEMA-07 定義 Learning / Mutation 系統的三個核心資料物件：

```text
LearningCandidate
MutationRecord
AuditRecord
```

它們分別表示：

```text
LearningCandidate = 可能需要學習或更新的候選提案
MutationRecord = 通過 Learning Gate 後的正式變更紀錄
AuditRecord = 對候選、變更、拒絕、回滾、異常的稽核紀錄
```

SCHEMA-07 的核心定位是：

```text
Memory write governance
```

也就是所有正式寫入 Memory 的行為，都必須被 Learning Gate 與 MutationRecord 約束。

---

## 2. Authority and Dependencies

SCHEMA-07 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
CONST-05 Learning-Mutation Constitution v2.1
CONST-INDEX Constitution Registry Manifest v2.1
```

SCHEMA-07 必須引用：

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
SCHEMA-06 Retrieval Query / Result / Trace Schema v1.0
```

SCHEMA-07 不定義 Prediction / Simulation 的格式。  
Prediction / Simulation 應由 SCHEMA-08 定義。

---

## 3. Core Objects

SCHEMA-07 包含三個主要 object：

```yaml
LearningCandidate:
  schema_id: SCHEMA-07
  schema_version: v1.0
  learning_candidate_id: string
  candidate_state: enum
  candidate_kind: enum
  proposed_by:
    source_type: enum
    source_ref: string | null
    agent_id: string | null
  evidence:
    evidence_refs: list[EvidenceRef]
    retrieval_result_ref: string | null
    prediction_error_ref: string | null
    human_review_ref: string | null
    evidence_summary: string | null
  proposed_change:
    target_object_type: enum
    target_object_ref: string | null
    mutation_intent: enum
    mutation_target_field: string | null
    before_snapshot_ref: string | null
    proposed_after_snapshot: object | null
    change_summary: string
  validation:
    source_evidence_exists: boolean
    target_object_exists_or_create_allowed: boolean
    constitution_compatible: boolean
    schema_compatible: boolean
    codebook_refs_valid: boolean
    transition_evidence_boundary_preserved: boolean
    no_direct_runtime_write: boolean
    validation_state: enum
    validation_notes: string | null
  learning_gate:
    gate_state: enum
    reviewed_by: string | null
    reviewed_at: datetime | null
    decision: enum | null
    decision_reason: string | null
  audit:
    created_at: datetime
    created_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap

MutationRecord:
  schema_id: SCHEMA-07
  schema_version: v1.0
  mutation_record_id: string
  mutation_state: enum
  mutation_kind: enum
  approved_candidate_ref: string
  target:
    target_object_type: enum
    target_object_ref: string | null
    target_field: string | null
  operation:
    operation_type: enum
    before_snapshot_ref: string | null
    after_snapshot_ref: string | null
    diff_summary: string
    rollback_available: boolean
    rollback_ref: string | null
  validation:
    approved_by_learning_gate: boolean
    target_schema_valid: boolean
    constitution_compatible: boolean
    codebook_refs_valid: boolean
    transition_evidence_boundary_preserved: boolean
    mutation_applied: boolean
    validation_state: enum
  audit:
    created_at: datetime
    created_by: string | null
    applied_at: datetime | null
    applied_by: string | null
    audit_record_refs: list[string]
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap

AuditRecord:
  schema_id: SCHEMA-07
  schema_version: v1.0
  audit_record_id: string
  audit_kind: enum
  audited_object:
    object_type: enum
    object_ref: string
  action:
    action_type: enum
    action_state: enum
    actor: string | null
    timestamp: datetime
  reason:
    reason_code: string
    reason_text: string | null
  evidence_refs: list[string]
  related_records:
    learning_candidate_ref: string | null
    mutation_record_ref: string | null
    rollback_record_ref: string | null
  audit_integrity:
    immutable: true
    append_only: true
    supersedes_audit_ref: string | null
```

---

## 4. Required Fields

### 4.1 LearningCandidate required fields

每一筆 LearningCandidate 至少必須有：

```text
schema_id
schema_version
learning_candidate_id
candidate_state
candidate_kind
proposed_by
evidence
proposed_change
validation
learning_gate
audit
```

---

### 4.2 MutationRecord required fields

每一筆 MutationRecord 至少必須有：

```text
schema_id
schema_version
mutation_record_id
mutation_state
mutation_kind
approved_candidate_ref
target
operation
validation
audit
```

---

### 4.3 AuditRecord required fields

每一筆 AuditRecord 至少必須有：

```text
schema_id
schema_version
audit_record_id
audit_kind
audited_object
action
reason
evidence_refs
related_records
audit_integrity
```

---

## 5. LearningCandidate

### 5.1 learning_candidate_id

LearningCandidate 的唯一 ID。

建議格式：

```text
LC-00000001
LC-YYYYMMDD-000001
```

不得使用：

```text
MR-xx
MUT-xx
AUD-xx
LOG-xx
EP-xx
PAT-xx
IMP-xx
```

---

### 5.2 candidate_state

合法值：

```text
proposed
under_review
approved
rejected
deferred
anomalous
superseded
```

注意：

```text
approved LearningCandidate 仍不等於 mutation 已套用。
```

正式套用必須產生 MutationRecord。

---

### 5.3 candidate_kind

合法值：

```text
new_pattern_candidate
update_pattern_candidate
new_impression_candidate
update_impression_candidate
episode_revalidation_candidate
log_revalidation_candidate
route_evidence_correction_candidate
external_transition_correction_candidate
schema_repair_candidate
codebook_reference_repair_candidate
rollback_candidate
audit_only_candidate
hybrid
```

---

### 5.4 proposed_by

```yaml
proposed_by:
  source_type: retrieval | prediction | simulation | human | learning_gate | system_audit | debug
  source_ref: string | null
  agent_id: string | null
```

若來源為 Retrieval，`source_ref` 應指向：

```text
RetrievalResult / RetrievalTrace
```

若來源為 Prediction / Simulation，`source_ref` 應指向：

```text
PredictionErrorRecord / SimulationTrace
```

但來源是 Retrieval / Prediction / Simulation 時，仍然只能產生 LearningCandidate，不得直接產生 MutationRecord。

---

## 6. Evidence

```yaml
evidence:
  evidence_refs:
    - object_type: enum
      object_ref: string
      evidence_role: enum
  retrieval_result_ref: string | null
  prediction_error_ref: string | null
  human_review_ref: string | null
  evidence_summary: string | null
```

### 6.1 EvidenceRef

```yaml
EvidenceRef:
  object_type: regime_observation | log_instance | episode_instance | pattern | impression | retrieval_result | prediction_error | human_review | audit_record
  object_ref: string
  evidence_role: source | support | contradiction | anomaly | rollback_source | explanation
```

所有 evidence_refs 必須可追溯。

禁止：

```text
沒有 source evidence 就建立 MutationRecord。
```

---

## 7. Proposed Change

```yaml
proposed_change:
  target_object_type: enum
  target_object_ref: string | null
  mutation_intent: enum
  mutation_target_field: string | null
  before_snapshot_ref: string | null
  proposed_after_snapshot: object | null
  change_summary: string
```

### 7.1 target_object_type

合法值：

```text
log_instance
episode_instance
pattern
impression
memory_tree
codebook_reference
schema_instance
audit_record
none
```

若是新增物件：

```text
target_object_ref = null
mutation_intent = create
```

若是更新 / 淘汰 / 合併：

```text
target_object_ref 必須存在
```

---

### 7.2 mutation_intent

合法值：

```text
create
update
deprecate
supersede
merge
split
rollback
revalidate
repair_reference
audit_only
reject_candidate
```

---

### 7.3 mutation_target_field

若 target_object_type 是 `log_instance`，且 mutation 目標涉及 Log evidence，必須明確指定：

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
endpoint_evidence
log_code_ref
log_state
```

禁止使用模糊欄位名稱：

```text
transition_path
route
path
log_evidence
```

原因：

```text
CONST-02 v2.2 已固定 external_transition / basin_route_evidence / observed_atomic_route / transition_validation 必須分離。
```

若 target_object_type 是 `pattern` 或 `impression`，也必須區分：

```text
external_transition_summary / external_transition_abstraction
basin_route_evidence_summary / basin_route_evidence_abstraction
```

不得混用。

---

## 8. LearningCandidate Validation

```yaml
validation:
  source_evidence_exists: boolean
  target_object_exists_or_create_allowed: boolean
  constitution_compatible: boolean
  schema_compatible: boolean
  codebook_refs_valid: boolean
  transition_evidence_boundary_preserved: boolean
  no_direct_runtime_write: boolean
  validation_state: unchecked | valid | invalid | anomalous
  validation_notes: string | null
```

### Required validation

LearningCandidate 至少檢查：

```text
1. source evidence 存在。
2. source evidence 可追溯。
3. target object 存在，或 mutation_intent 允許 create。
4. target schema 相容。
5. constitution 相容。
6. codebook refs 可查得。
7. external_transition / basin_route_evidence / observed_atomic_route / transition_validation 沒有混用。
8. proposed_by 若是 retrieval / prediction / simulation，只能提出 candidate，不能直接寫入。
9. no_direct_runtime_write = true。
```

---

## 9. Learning Gate

```yaml
learning_gate:
  gate_state: not_submitted | submitted | under_review | approved | rejected | deferred
  reviewed_by: string | null
  reviewed_at: datetime | null
  decision: approve | reject | defer | request_more_evidence | null
  decision_reason: string | null
```

只有當：

```text
learning_gate.decision = approve
candidate_state = approved
```

才允許產生 MutationRecord。

---

## 10. MutationRecord

### 10.1 mutation_record_id

MutationRecord 的唯一 ID。

建議格式：

```text
MUT-00000001
MUT-YYYYMMDD-000001
```

---

### 10.2 mutation_state

合法值：

```text
created
validated
applied
failed
rolled_back
anomalous
superseded
```

---

### 10.3 mutation_kind

合法值：

```text
create_object
update_object
deprecate_object
supersede_object
merge_objects
split_object
rollback_mutation
repair_reference
revalidate_object
audit_only
```

---

### 10.4 approved_candidate_ref

每筆 MutationRecord 必須引用一筆 approved LearningCandidate。

禁止：

```text
沒有 approved_candidate_ref 的 MutationRecord
```

---

### 10.5 target

```yaml
target:
  target_object_type: log_instance | episode_instance | pattern | impression | memory_tree | codebook_reference | schema_instance | audit_record
  target_object_ref: string | null
  target_field: string | null
```

若 target 是 LogInstance evidence，`target_field` 必須是明確欄位：

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
endpoint_evidence
```

---

## 11. Operation

```yaml
operation:
  operation_type: create | update | deprecate | supersede | merge | split | rollback | repair_reference | revalidate | audit_only
  before_snapshot_ref: string | null
  after_snapshot_ref: string | null
  diff_summary: string
  rollback_available: boolean
  rollback_ref: string | null
```

### 11.1 before_snapshot_ref

若 operation_type 是：

```text
update
deprecate
supersede
merge
split
rollback
repair_reference
```

則必須有 before_snapshot_ref。

### 11.2 after_snapshot_ref

若 operation_type 是：

```text
create
update
supersede
merge
split
rollback
repair_reference
revalidate
```

則必須有 after_snapshot_ref。

### 11.3 rollback_available

若 mutation 會改變 Memory state，建議：

```text
rollback_available = true
```

若無法 rollback，必須記錄原因。

---

## 12. MutationRecord Validation

```yaml
validation:
  approved_by_learning_gate: boolean
  target_schema_valid: boolean
  constitution_compatible: boolean
  codebook_refs_valid: boolean
  transition_evidence_boundary_preserved: boolean
  mutation_applied: boolean
  validation_state: unchecked | valid | invalid | anomalous
```

若 `mutation_state = applied`，則必須滿足：

```text
approved_by_learning_gate = true
target_schema_valid = true
constitution_compatible = true
codebook_refs_valid = true
transition_evidence_boundary_preserved = true
mutation_applied = true
validation_state = valid
```

---

## 13. AuditRecord

### 13.1 audit_record_id

AuditRecord 的唯一 ID。

建議格式：

```text
AUD-00000001
AUD-YYYYMMDD-000001
```

---

### 13.2 audit_kind

合法值：

```text
candidate_created
candidate_approved
candidate_rejected
mutation_created
mutation_applied
mutation_failed
mutation_rolled_back
object_deprecated
object_superseded
object_revalidated
anomaly_detected
manual_review
system_check
```

---

### 13.3 audited_object

```yaml
audited_object:
  object_type: learning_candidate | mutation_record | log_instance | episode_instance | pattern | impression | retrieval_result | prediction_record | schema_instance
  object_ref: string
```

---

### 13.4 action

```yaml
action:
  action_type: create | approve | reject | apply | rollback | deprecate | supersede | revalidate | flag_anomaly | review | check
  action_state: proposed | completed | failed | anomalous
  actor: string | null
  timestamp: datetime
```

---

### 13.5 reason

```yaml
reason:
  reason_code: string
  reason_text: string | null
```

reason_code 建議使用可機器解析的短字串：

```text
missing_endpoint_evidence
route_evidence_conflict
external_transition_mismatch
source_episode_deprecated
retrieval_candidate_promoted
prediction_error_confirmed
manual_review_approved
rollback_requested
```

---

### 13.6 audit_integrity

```yaml
audit_integrity:
  immutable: true
  append_only: true
  supersedes_audit_ref: string | null
```

固定規則：

```text
AuditRecord 必須 append-only。
```

不得無痕修改舊 AuditRecord。

若需要修正 audit，必須新增 AuditRecord，並透過：

```text
supersedes_audit_ref
```

標記關係。

---

## 14. Forbidden Fields / Forbidden Behavior

SCHEMA-07 禁止：

```text
1. RetrievalResult 直接產生 MutationRecord。
2. PredictionError 直接產生 MutationRecord。
3. SimulationTrace 直接產生 MutationRecord。
4. 沒有 approved LearningCandidate 就產生 MutationRecord。
5. 沒有 source evidence 就產生 MutationRecord。
6. 使用 transition_path 作為 mutation_target_field。
7. 把 basin_route_evidence 修正誤寫成 external_transition 修正。
8. 把 external_transition 修正誤寫成 basin_route_evidence 修正。
9. 無 before_snapshot / after_snapshot 地更新正式 Memory object。
10. 無 AuditRecord 地套用 mutation。
11. 直接覆蓋舊 object 而沒有 deprecated / superseded / rollback trail。
12. 無痕修改 AuditRecord。
```

---

## 15. Relationship to Retrieval

Retrieval 可以產生：

```text
LearningCandidate
```

但 Retrieval 不得產生：

```text
MutationRecord
```

合法流程：

```text
RetrievalResult
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
```

---

## 16. Relationship to Prediction / Simulation

Prediction / Simulation 可以產生：

```text
LearningCandidate
PredictionError evidence
Simulation anomaly evidence
```

但不得直接產生：

```text
MutationRecord
approved Pattern
consolidated Impression
finalized Log
finalized Episode
```

---

## 17. Relationship to LogInstance Evidence Mutation

若 mutation 目標是 LogInstance evidence，必須指定 mutation_target_field。

合法：

```text
mutation_target_field = external_transition
mutation_target_field = basin_route_evidence
mutation_target_field = observed_atomic_route
mutation_target_field = transition_validation
```

非法：

```text
mutation_target_field = transition_path
mutation_target_field = route
mutation_target_field = path
```

---

## 18. Example: LearningCandidate from Retrieval

```yaml
schema_id: SCHEMA-07
schema_version: v1.0
learning_candidate_id: LC-000001
candidate_state: proposed
candidate_kind: new_impression_candidate

proposed_by:
  source_type: retrieval
  source_ref: RR-000001
  agent_id: AGENT-001

evidence:
  evidence_refs:
    - object_type: retrieval_result
      object_ref: RR-000001
      evidence_role: source
    - object_type: pattern
      object_ref: PAT-000001
      evidence_role: support
  retrieval_result_ref: RR-000001
  prediction_error_ref: null
  human_review_ref: null
  evidence_summary: "Retrieval found repeated Pattern supporting a possible Impression."

proposed_change:
  target_object_type: impression
  target_object_ref: null
  mutation_intent: create
  mutation_target_field: null
  before_snapshot_ref: null
  proposed_after_snapshot:
    impression_kind: hybrid
    source_patterns:
      - PAT-000001
  change_summary: "Create new ImpressionCandidate from approved Pattern."

validation:
  source_evidence_exists: true
  target_object_exists_or_create_allowed: true
  constitution_compatible: true
  schema_compatible: true
  codebook_refs_valid: true
  transition_evidence_boundary_preserved: true
  no_direct_runtime_write: true
  validation_state: valid
  validation_notes: null

learning_gate:
  gate_state: submitted
  reviewed_by: null
  reviewed_at: null
  decision: null
  decision_reason: null

audit:
  created_at: "2026-07-14T11:10:00+08:00"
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
    SCHEMA-04: v1.0
    SCHEMA-05: v1.0
    SCHEMA-06: v1.0
    SCHEMA-07: v1.0
```

---

## 19. Example: MutationRecord after Learning Gate Approval

```yaml
schema_id: SCHEMA-07
schema_version: v1.0
mutation_record_id: MUT-000001
mutation_state: applied
mutation_kind: create_object
approved_candidate_ref: LC-000001

target:
  target_object_type: impression
  target_object_ref: IMP-000001
  target_field: null

operation:
  operation_type: create
  before_snapshot_ref: null
  after_snapshot_ref: SNAP-IMP-000001-AFTER
  diff_summary: "Created new Impression IMP-000001 from approved LearningCandidate LC-000001."
  rollback_available: true
  rollback_ref: RB-000001

validation:
  approved_by_learning_gate: true
  target_schema_valid: true
  constitution_compatible: true
  codebook_refs_valid: true
  transition_evidence_boundary_preserved: true
  mutation_applied: true
  validation_state: valid

audit:
  created_at: "2026-07-14T11:15:00+08:00"
  created_by: LearningGate
  applied_at: "2026-07-14T11:15:01+08:00"
  applied_by: LearningGate
  audit_record_refs:
    - AUD-000001
    - AUD-000002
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
    SCHEMA-05: v1.0
    SCHEMA-07: v1.0
```

---

## 20. Example: Log Evidence Correction Candidate

```yaml
schema_id: SCHEMA-07
schema_version: v1.0
learning_candidate_id: LC-000002
candidate_state: proposed
candidate_kind: route_evidence_correction_candidate

proposed_by:
  source_type: system_audit
  source_ref: AUD-000010
  agent_id: AGENT-001

evidence:
  evidence_refs:
    - object_type: log_instance
      object_ref: LOGI-000001
      evidence_role: source
    - object_type: audit_record
      object_ref: AUD-000010
      evidence_role: anomaly
  retrieval_result_ref: null
  prediction_error_ref: null
  human_review_ref: null
  evidence_summary: "basin_route_evidence was incorrectly written into external_transition field."

proposed_change:
  target_object_type: log_instance
  target_object_ref: LOGI-000001
  mutation_intent: update
  mutation_target_field: basin_route_evidence
  before_snapshot_ref: SNAP-LOGI-000001-BEFORE
  proposed_after_snapshot:
    basin_route_evidence:
      lower_basin:
        bagua: 坎
        internal_mode: 防守
        route_source: CB-04
        route_path: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
        usage: auxiliary_evidence
  change_summary: "Move CB-04 route_path into basin_route_evidence and preserve external_transition separately."

validation:
  source_evidence_exists: true
  target_object_exists_or_create_allowed: true
  constitution_compatible: true
  schema_compatible: true
  codebook_refs_valid: true
  transition_evidence_boundary_preserved: true
  no_direct_runtime_write: true
  validation_state: valid
  validation_notes: "target field explicitly set to basin_route_evidence."

learning_gate:
  gate_state: submitted
  reviewed_by: null
  reviewed_at: null
  decision: null
  decision_reason: null

audit:
  created_at: "2026-07-14T11:20:00+08:00"
  created_by: SystemAudit
  codebook_versions:
    CB-INDEX: v2.2
    CB-04: v2.2
  constitution_versions:
    CONST-02: v2.2
    CONST-05: v2.1
  schema_versions:
    SCHEMA-02: v1.0
    SCHEMA-07: v1.0
```

---

## 21. Minimal JSON-Like Contract

```json
{
  "schema_id": "SCHEMA-07",
  "schema_version": "v1.0",
  "learning_candidate_id": "LC-000001",
  "candidate_state": "proposed",
  "candidate_kind": "new_impression_candidate",
  "proposed_by": {
    "source_type": "retrieval",
    "source_ref": "RR-000001",
    "agent_id": "AGENT-001"
  },
  "evidence": {
    "evidence_refs": [
      {
        "object_type": "retrieval_result",
        "object_ref": "RR-000001",
        "evidence_role": "source"
      }
    ],
    "retrieval_result_ref": "RR-000001",
    "prediction_error_ref": null,
    "human_review_ref": null,
    "evidence_summary": "Retrieval found a possible new Impression."
  },
  "proposed_change": {
    "target_object_type": "impression",
    "target_object_ref": null,
    "mutation_intent": "create",
    "mutation_target_field": null,
    "before_snapshot_ref": null,
    "proposed_after_snapshot": null,
    "change_summary": "Create ImpressionCandidate."
  },
  "validation": {
    "source_evidence_exists": true,
    "target_object_exists_or_create_allowed": true,
    "constitution_compatible": true,
    "schema_compatible": true,
    "codebook_refs_valid": true,
    "transition_evidence_boundary_preserved": true,
    "no_direct_runtime_write": true,
    "validation_state": "valid",
    "validation_notes": null
  },
  "learning_gate": {
    "gate_state": "submitted",
    "reviewed_by": null,
    "reviewed_at": null,
    "decision": null,
    "decision_reason": null
  }
}
```

---

## 22. Validation Checklist

每筆 LearningCandidate 至少檢查：

```text
1. schema_id == SCHEMA-07
2. learning_candidate_id exists
3. candidate_state in allowed enum
4. candidate_kind in allowed enum
5. proposed_by.source_type exists
6. source evidence exists
7. evidence refs are traceable
8. target_object_type exists
9. mutation_intent in allowed enum
10. 若 target 是 LogInstance evidence，mutation_target_field 必須明確
11. mutation_target_field 不得為 transition_path / route / path
12. constitution_compatible = true
13. schema_compatible = true
14. codebook_refs_valid = true
15. transition_evidence_boundary_preserved = true
16. no_direct_runtime_write = true
17. audit.codebook_versions exists
18. audit.constitution_versions exists
19. audit.schema_versions exists
```

每筆 MutationRecord 至少檢查：

```text
1. approved_candidate_ref exists
2. approved_candidate_ref 指向 approved LearningCandidate
3. approved_by_learning_gate = true
4. target_schema_valid = true
5. before_snapshot / after_snapshot 符合 operation_type
6. transition_evidence_boundary_preserved = true
7. mutation_applied 狀態正確
8. audit_record_refs 至少一筆
```

每筆 AuditRecord 至少檢查：

```text
1. audit_record_id exists
2. audit_kind in allowed enum
3. audited_object exists
4. action exists
5. reason.reason_code exists
6. audit_integrity.immutable = true
7. audit_integrity.append_only = true
```

---

## 23. Machine-Readable Schema Summary

```yaml
SCHEMA-07:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  object_types:
    - LearningCandidate
    - MutationRecord
    - AuditRecord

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
      - SCHEMA-06 v1.0

  immutable_rules:
    - learning_candidate_is_not_mutation_record
    - mutation_record_requires_approved_learning_candidate
    - retrieval_must_not_directly_create_mutation_record
    - prediction_must_not_directly_create_mutation_record
    - simulation_must_not_directly_create_mutation_record
    - source_evidence_required_for_mutation
    - log_evidence_mutation_must_identify_target_field
    - transition_path_is_forbidden_as_mutation_target_field
    - external_transition_must_be_separated_from_basin_route_evidence
    - audit_record_is_append_only
    - mutation_requires_audit_record

  downstream_allowed_use:
    - controlled_memory_mutation
    - pattern_update
    - impression_update
    - log_revalidation
    - episode_revalidation
    - rollback
    - audit_debug

  downstream_forbidden_use:
    - direct_runtime_write_without_learning_gate
    - direct_mutation_without_approved_candidate
    - audit_record_overwrite
    - ambiguous_transition_path_mutation
```

---

## 24. Quick Check

LearningCandidate 是：

```text
可能要改的提案
```

MutationRecord 是：

```text
正式改了什麼的紀錄
```

AuditRecord 是：

```text
為什麼改、誰批准、何時改、能否回滾的證據
```

核心流程：

```text
Retrieval / Prediction / Simulation
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
        -> AuditRecord
```

禁止流程：

```text
Retrieval / Prediction / Simulation
  -> MutationRecord
```

最重要的 Log evidence 修正规則：

```text
mutation_target_field 必須明確是：
external_transition
basin_route_evidence
observed_atomic_route
transition_validation

不得使用：
transition_path
route
path
```
