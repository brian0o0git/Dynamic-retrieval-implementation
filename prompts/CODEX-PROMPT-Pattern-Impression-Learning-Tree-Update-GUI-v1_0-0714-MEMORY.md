# CODEX PROMPT — Pattern / Impression Learning Tree Update GUI

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Pattern-Impression-Learning-Tree-Update-GUI
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target Feature:
  - Pattern / Impression Learning Tree Update
  - Formal Memory Learning / Correction / Update Visualization
  - LearningCandidate -> Learning Gate -> MutationRecord -> AuditRecord

Related Sprint:
  - Sprint 6 GUI Visualization Extension
  - Sprint 5 Learning Gate / Runtime Integration

Execution Environment:
  - Windows
  - uv
  - pytest
  - Local browser execution
  - Openable by Chrome / Edge using local html file
```

---

## 1. Role

You are Codex acting as the implementation worker for the `0714-MEMORY` project.

Your task is to extend the browser-based VET-C memory visualization dashboard so that it can visualize and validate **how the system formally learns, corrects, and updates Memory** by adding or updating:

```text
Pattern
Impression
LearningCandidate
MutationRecord
AuditRecord
```

The visualization must show how a new Episode / RetrievalResult becomes a safe memory update through the formal Learning Gate.

---

## 2. Mandatory Repository Root

Use this repository root:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

If environment variable exists:

```text
MEMORY_REPO_ROOT
```

you may use it as override.

Otherwise always default to:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

Do not use:

```text
D:\Users\a5201\Desktop\0714-MEMORY
```

---

## 3. Required Folder Reading Protocol

Before implementation, read all project docs from:

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
```

You must not wait for a separate user prompt telling you to read them.

Start from the registries:

```text
docs\codebooks\CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md
docs\constitution\CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
docs\schemas\SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md
docs\rfc\RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

Then read all relevant documents for this feature, especially:

```text
SCHEMA-04 Pattern Schema
SCHEMA-05 Impression Schema
SCHEMA-06 Retrieval Query / Result / Trace Schema
SCHEMA-07 LearningCandidate / MutationRecord / AuditRecord Schema

CONST-03 Pattern-Impression Constitution
CONST-04 Retrieval Constitution
CONST-05 Learning-Mutation Constitution

RFC-1005 Pattern Builder Pipeline
RFC-1006 Impression Consolidation Pipeline
RFC-1007 Retrieval Runtime Pipeline
RFC-1008 Learning Gate & Mutation Pipeline
RFC-1011 Runtime Orchestration & API Contract
```

If required files are missing, stop and report clearly before coding.

---

## 4. Primary Goal

Build a visual workflow in the dashboard that shows:

```text
New Episode / RetrievalResult
  -> LearningCandidate
    -> Learning Gate Review
      -> MutationRecord
        -> AuditRecord
          -> Pattern / Impression Tree Update
```

The page must clearly answer:

```text
1. 系統如何發現新的 Pattern？
2. 系統如何把 Pattern 合併成 Impression？
3. 系統如何修正既有 Pattern / Impression？
4. 系統如何正式更新 Memory？
5. 為什麼 Retrieval 不可以直接修改 Memory？
6. 為什麼 Mutation 必須經過 approved LearningCandidate？
7. AuditRecord 如何保證更新可追溯？
```

---

## 5. Non-Goals

Do not implement:

```text
1. Real backend database
2. Full web server
3. Dreamer / RSSM / Prediction model
4. Autonomous unreviewed mutation
5. Vector database
6. Multi-user authentication
7. Production deployment
```

A local browser dashboard with deterministic demo data is enough.

---

## 6. Required Output Form

Extend or create a local browser page under:

```text
C:\Users\a5201\Desktop\0714-MEMORY\web_dashboard
```

Suggested files:

```text
web_dashboard\learning_tree.html
web_dashboard\learning_tree.css
web_dashboard\learning_tree.js
web_dashboard\data\demo_learning_tree_updates.json
web_dashboard\data\demo_mutation_audit_cases.json
web_dashboard\README-learning-tree.md
```

You may integrate the feature into existing:

```text
web_dashboard\index.html
web_dashboard\styles.css
web_dashboard\app.js
```

but avoid breaking the existing Sprint 6 dashboard.

---

## 7. Required Visual Layout

The page must focus on two linked visuals:

### A. Impression Tree Update Area

A large tree visualization showing:

```text
Memory Block
  -> Impression Tree
    -> Impression A
      -> Pattern P1
        -> Episode nodes
    -> Impression B
    -> Impression C
```

It must support visual update states:

```text
new Pattern candidate
approved Pattern
updated Pattern count
new Impression candidate
consolidated Impression
deprecated Pattern / Impression
superseded Pattern / Impression
```

The tree must look like an actual hierarchical tree, not a plain table.

---

### B. Formal Learning Pipeline Area

A workflow visualization showing:

```text
RetrievalResult / New Episode
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
        -> AuditRecord
          -> Tree Updated
```

Each step must have:

```text
status
id
summary
validation flags
allowed / forbidden actions
```

---

## 8. Required Learning Scenarios

The dashboard must provide at least four deterministic scenarios.

---

### Scenario 1: Add New Pattern Candidate

Input:

```text
New finalized EpisodeInstance: EPI-000002
EpisodeCode: EP-17
LogSequence: LOG-21 + LOG-33
```

Expected behavior:

```text
1. New Episode matches existing motif.
2. System proposes LearningCandidate LC-ADD-PATTERN-001.
3. Learning Gate checks source Episode finalized.
4. Existing Pattern PAT-000001 support_count can be updated after approval.
5. MutationRecord MUT-ADD-PATTERN-001 is created.
6. AuditRecord AUD-ADD-PATTERN-001 is appended.
7. Tree shows Pattern P1 count sequence updated.
```

Forbidden:

```text
RetrievalResult directly updates PAT-000001.support_count.
```

---

### Scenario 2: Create New Pattern Under Existing Impression

Input:

```text
New Episode motif does not match existing Pattern P1 / P2
but matches Impression A semantic scope.
```

Expected behavior:

```text
1. System proposes new PatternCandidate PAT-CAND-000002.
2. Candidate is shown as dashed / pending node under Impression A.
3. LearningCandidate LC-CREATE-PATTERN-001 is created.
4. Learning Gate approves.
5. MutationRecord creates PAT-000002.
6. AuditRecord is appended.
7. Tree converts dashed candidate node to solid approved Pattern node.
```

Forbidden:

```text
PatternCandidate directly becomes approved Pattern without Learning Gate.
```

---

### Scenario 3: Create New Impression From Approved Pattern

Input:

```text
Approved Pattern has repeated support but no suitable existing Impression.
```

Expected behavior:

```text
1. System proposes ImpressionCandidate IMP-CAND-000001.
2. Candidate is displayed as a dashed Impression branch.
3. LearningCandidate LC-CREATE-IMPRESSION-001 is created.
4. Learning Gate checks source_pattern_refs.
5. MutationRecord creates IMP-000004.
6. AuditRecord is appended.
7. Tree inserts new Impression branch.
```

Forbidden:

```text
Impression signature replaces source_pattern_refs.
```

---

### Scenario 4: Correct Existing Pattern / Impression

Input:

```text
User or validation finds incorrect support metrics or incorrect source ref.
```

Expected behavior:

```text
1. System creates LearningCandidate LC-CORRECT-001.
2. Target object is explicit:
   - pattern
   - impression
3. Target field is explicit:
   - support_metrics
   - source_episode_refs
   - source_pattern_refs
   - impression_signature
   - retrieval_interface
4. Learning Gate approves or rejects.
5. If approved, MutationRecord stores before_summary and after_summary.
6. AuditRecord is appended.
7. Tree visually marks corrected node with correction badge.
```

Forbidden target fields:

```text
transition_path
route
path
log_evidence
```

If correcting Log evidence in future, target field must be explicit:

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
endpoint_evidence
```

---

## 9. Required Tree Visual States

Implement visual states for tree nodes:

```text
normal
active
matched
candidate
approved
consolidated
updated
deprecated
superseded
rejected
blocked
audit_locked
```

Suggested visual treatment:

```text
candidate = dashed border
approved = solid border
consolidated = strong solid Impression node
updated = glow / pulse
deprecated = faded with warning badge
superseded = faded with replacement arrow
rejected = red outline or blocked symbol
audit_locked = lock icon / badge
```

---

## 10. Required Learning Gate Validation Panel

The UI must show Learning Gate checks:

```text
candidate_exists
candidate_state_valid
target_object_type_allowed
mutation_action_allowed
mutation_target_field_explicit
evidence_exists
source_trace_preserved
evidence_boundary_preserved
retrieval_read_only_preserved
constitution_compatible
schema_compatible
audit_append_only_ready
```

Each check must show:

```text
pass / fail / pending
```

If any critical check fails, the update button must be disabled or the scenario must show blocked state.

---

## 11. Required Memory Update Rules

The visual system must enforce:

```text
1. Retrieval cannot directly mutate Memory.
2. LearningCandidate is only a proposal.
3. MutationRecord can be created only from approved LearningCandidate.
4. AuditRecord must be created after MutationRecord.
5. Tree update becomes official only after MutationRecord + AuditRecord exist.
6. AuditRecord is append-only.
7. Pattern signature cannot replace source_episode_refs.
8. Impression signature cannot replace source_pattern_refs.
9. external_transition and basin_route_evidence must remain separate.
```

---

## 12. Required Data Model Mapping

The UI must represent:

### Pattern Update

```text
source_episode_refs
pattern_signature
support_metrics
external_transition_summary
basin_route_evidence_summary
validation
```

### Impression Update

```text
source_pattern_refs
impression_signature
consolidation_metrics
external_transition_abstraction
basin_route_evidence_abstraction
retrieval_interface
validation
```

### Learning Update

```text
LearningCandidate
Learning Gate result
MutationRecord
AuditRecord
before_summary
after_summary
```

---

## 13. Required Canonical IDs

The dashboard must include canonical demo chain:

```text
LOGI-000001 / LOG-21 / 坎 -> 巽
LOGI-000002 / LOG-33 / 巽 -> 乾
EPI-000001 / EP-17 / 坎 -> 乾
PAT-000001
IMP-000001
RQ-000001
RR-000001
RT-000001
LC-000001
MUT-000001
AUD-000001
```

And must support additional demo IDs:

```text
EPI-000002
PAT-CAND-000002
PAT-000002
IMP-CAND-000001
IMP-000004
LC-ADD-PATTERN-001
LC-CREATE-PATTERN-001
LC-CREATE-IMPRESSION-001
LC-CORRECT-001
MUT-ADD-PATTERN-001
MUT-CREATE-PATTERN-001
MUT-CREATE-IMPRESSION-001
MUT-CORRECT-001
AUD-ADD-PATTERN-001
AUD-CREATE-PATTERN-001
AUD-CREATE-IMPRESSION-001
AUD-CORRECT-001
```

---

## 14. Required Controls

The page must provide controls:

```text
Select scenario
Run proposal
Approve candidate
Reject candidate
Apply mutation
Append audit
Update tree
Reset scenario
Show before / after diff
Run all learning validation
```

The flow should be step-by-step so the user can visually see:

```text
candidate before approval
approval gate
mutation record creation
audit append
tree update
```

---

## 15. Required Before / After Diff

For any update, show a before / after panel.

Examples:

### Pattern support update

```text
Before:
  PAT-000001.support_count = 1
  PAT-000001.occurrence_count = 1

After:
  PAT-000001.support_count = 2
  PAT-000001.occurrence_count = 2
```

### New Pattern creation

```text
Before:
  Impression A contains Pattern P1, P2

After:
  Impression A contains Pattern P1, P2, P3
```

### New Impression creation

```text
Before:
  Impression Tree contains Impression A, B, C

After:
  Impression Tree contains Impression A, B, C, D
```

---

## 16. Required Audit Trail Visualization

The UI must show an audit trail list:

```text
AUD-000001
AUD-ADD-PATTERN-001
AUD-CREATE-PATTERN-001
AUD-CREATE-IMPRESSION-001
AUD-CORRECT-001
```

Each audit item should show:

```text
audit_record_id
mutation_record_ref
learning_candidate_ref
target_object_ref
approval_reason
append_only = true
created_at or demo timestamp
```

Audit items must be visually append-only:

```text
new records append to bottom
old records cannot be edited
correction creates new audit item
```

---

## 17. Required Validation Mode

Add a learning update validation mode.

Validation must check:

```text
1. Retrieval did not directly mutate Memory.
2. LearningCandidate exists before MutationRecord.
3. Candidate must be approved before MutationRecord.
4. MutationRecord has approved_candidate_ref.
5. AuditRecord references MutationRecord.
6. AuditRecord append_only = true.
7. Pattern keeps source_episode_refs.
8. Impression keeps source_pattern_refs.
9. No runtime field uses transition_path.
10. external_transition and basin_route_evidence remain separated.
```

Display result:

```text
pass / fail / pending
```

---

## 18. Required Traditional Chinese UI Labels

Use Traditional Chinese labels in the dashboard.

Examples:

```text
記憶區塊
印象樹
新增 Pattern
新增 Impression
學習候選
學習閘門
正式變更紀錄
稽核紀錄
更新前
更新後
通過
拒絕
套用變更
已追加稽核
禁止直接修改
```

Technical IDs may remain English.

---

## 19. Required Visual Style

The page should visually match the existing lecture-style tree dashboard:

```text
white / light academic background
rounded hierarchy nodes
branch lines
clear color grouping by Impression
candidate dashed nodes
approved solid nodes
updated glow
blocked / rejected state
audit lock badge
learning pipeline boxes
before-after diff cards
```

The result should feel like:

```text
learning governance dashboard + impression tree update simulator
```

not like a raw JSON editor.

---

## 20. Required Testing

Create or update tests / smoke checks when appropriate.

At minimum:

```text
1. dashboard files exist
2. learning demo data exists
3. learning scenarios are present
4. canonical IDs are present
5. forbidden direct mutation is represented as blocked
6. audit append-only behavior is represented
```

If creating Python tests, run:

```bash
uv run pytest
```

If creating only frontend files, document manual validation steps clearly.

---

## 21. Required Pre-Implementation Report

Before coding, report:

```text
1. Repository root detected
2. Whether docs\codebooks exists
3. Whether docs\constitution exists
4. Whether docs\schemas exists
5. Whether docs\rfc exists
6. Whether existing web_dashboard exists
7. Which files will be created
8. Which files will be modified
9. Whether this will be standalone page or integrated into index.html
10. How learning scenarios will be represented
11. How Pattern / Impression update will be visualized
12. How AuditRecord append-only will be visualized
```

Do not start coding until this report is shown.

---

## 22. Required Final Report

After implementation, report:

```text
1. Files created
2. Files modified
3. How to open the page
4. How to run the learning scenarios
5. How to validate Pattern updates
6. How to validate Impression updates
7. How to validate MutationRecord / AuditRecord
8. Any missing docs or ambiguities
9. Known limitations
```

---

## 23. Acceptance Criteria

This feature is accepted only if:

```text
1. The page visualizes Pattern / Impression addition or update on an Impression Tree.
2. The LearningCandidate -> Learning Gate -> MutationRecord -> AuditRecord flow is visible.
3. A new Pattern can appear as candidate, then become approved after mutation and audit.
4. A new Impression can appear as candidate, then become consolidated after mutation and audit.
5. Existing Pattern / Impression correction has before / after diff.
6. Retrieval direct mutation is visually blocked.
7. MutationRecord requires approved LearningCandidate.
8. AuditRecord append-only is visible.
9. Pattern source_episode_refs are preserved.
10. Impression source_pattern_refs are preserved.
11. external_transition and basin_route_evidence are not mixed.
12. UI labels are mostly Traditional Chinese.
```

---

## 24. Forbidden Behavior

Do not:

```text
1. Let Retrieval update Pattern / Impression directly.
2. Let candidate Pattern become approved without Learning Gate.
3. Let candidate Impression become consolidated without Learning Gate.
4. Create MutationRecord without approved LearningCandidate.
5. Edit existing AuditRecord in place.
6. Replace source_episode_refs with Pattern signature.
7. Replace source_pattern_refs with Impression signature.
8. Mix basin_route_evidence into external_transition.
9. Use transition_path as runtime field.
10. Depend on server-only execution.
```

---

## 25. Quick Summary

Build a local browser visualization that shows:

```text
How the VET-C system formally learns, corrects, and updates Memory:
New evidence
  -> LearningCandidate
    -> Learning Gate
      -> MutationRecord
        -> AuditRecord
          -> Pattern / Impression Tree update
```

The page must make memory governance visible:

```text
proposal
approval
mutation
audit
tree update
before / after diff
blocked direct mutation
```
