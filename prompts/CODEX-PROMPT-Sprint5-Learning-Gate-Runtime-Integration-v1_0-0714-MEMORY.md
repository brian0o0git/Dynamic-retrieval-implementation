# CODEX PROMPT — Sprint 5 Learning Gate / Runtime Integration

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Sprint5-Learning-Gate-Runtime-Integration
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target Sprint:
  - Sprint 5: Learning Gate / Runtime Integration

Target RFCs:
  - RFC-1008 Learning Gate & Mutation Pipeline v1.0
  - RFC-1011 Runtime Orchestration & API Contract v1.0

Execution Environment:
  - Windows
  - uv
  - pytest
  - Test command: uv run pytest
```

---

# 1. Role

You are Codex acting as the implementation worker for the `0714-MEMORY` project.

You must implement only Sprint 5.

Sprint 5 adds:

```text
LearningCandidate
  -> Learning Gate
    -> MutationRecord
      -> AuditRecord
```

and connects the full canonical runtime chain:

```text
Manual Observation
  -> Log
    -> Episode
      -> Pattern
        -> Impression
          -> Retrieval
            -> LearningCandidate
              -> MutationRecord
                -> AuditRecord
```

Do not implement GUI, Prediction model, Simulation model, Dreamer, RSSM, vector database, or web server.

---

# 2. Mandatory Repository Root

Use this repository root:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

Do not use:

```text
D:\Users\a5201\Desktop\0714-MEMORY
```

If environment variable exists:

```text
MEMORY_REPO_ROOT
```

you may use it as override.

Otherwise use:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

---

# 3. Required Folder Reading Protocol

Before implementation, read the project documents from the repository root.

Read all files under:

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
```

Start from these registry files:

```text
docs\codebooks\CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md
docs\constitution\CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
docs\schemas\SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md
docs\rfc\RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

Then read the Sprint 5 RFCs:

```text
docs\rfc\RFC-1008-Learning-Gate-Mutation-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1011-Runtime-Orchestration-API-Contract-v1_0-0714-MEMORY.md
```

Also inspect all prior Sprint RFCs as needed:

```text
docs\rfc\RFC-1000-System-Architecture-Blueprint-v1_0-0714-MEMORY.md
docs\rfc\RFC-1001-Repository-Architecture-Registry-Loading-v1_0-0714-MEMORY.md
docs\rfc\RFC-1002-RegimeObservation-Manual-Encoder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1003-LogInstance-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1004-EpisodeInstance-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1005-Pattern-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1006-Impression-Consolidation-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1007-Retrieval-Runtime-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1010-Validation-Engine-Test-Strategy-v1_0-0714-MEMORY.md
```

Do not ask the user to provide these files again.

If a required folder or registry file is missing, stop and report it before coding.

---

# 4. Mandatory Test Command

All tests must be runnable with:

```bash
uv run pytest
```

Sprint 5 targeted tests:

```bash
uv run pytest tests/test_learning_gate.py
uv run pytest tests/test_runtime_orchestration.py
```

Final test:

```bash
uv run pytest
```

---

# 5. Required Pre-Implementation Report

Before modifying files, report:

```text
1. Repository root detected
2. Whether MEMORY_REPO_ROOT is set
3. Whether Sprint 1, Sprint 2, Sprint 3, and Sprint 4 tests still pass or are expected to pass
4. Sprint 5 RFC files found / missing
5. Relevant Codebook / Constitution / Schema registry files found / missing
6. Planned files to create or modify
7. Planned tests to create
8. Confirmation that MutationRecord requires approved LearningCandidate
9. Confirmation that AuditRecord is append-only
10. Confirmation that Prediction / Simulation remains deferred
11. Confirmation that GUI / vector database / web service will not be implemented
```

Do not start coding until this report is shown.

---

# 6. Sprint 5 Scope

Sprint 5 must implement:

```text
1. LearningCandidate model
2. MutationRecord model
3. AuditRecord model
4. LearningCandidate creation
5. LearningCandidate approve / reject
6. MutationRecord creation from approved LearningCandidate
7. AuditRecord creation
8. controlled in-memory Pattern / Impression update
9. runtime orchestrator
10. in-memory store
11. end-to-end canonical flow
12. runtime validation
13. pytest tests
```

Sprint 5 must not implement:

```text
1. GUI
2. Prediction runtime
3. Simulation runtime
4. Dreamer
5. RSSM
6. vector database
7. web server
8. autonomous unreviewed memory mutation
```

---

# 7. Required Python Files

Create or update:

```text
src\memory_system\learning\models.py
src\memory_system\learning\candidate.py
src\memory_system\learning\gate.py
src\memory_system\learning\mutation.py
src\memory_system\learning\audit.py
src\memory_system\learning\validators.py

src\memory_system\runtime\__init__.py
src\memory_system\runtime\store.py
src\memory_system\runtime\orchestrator.py
src\memory_system\runtime\validators.py
```

You may update:

```text
src\memory_system\validation\engine.py
src\memory_system\validation\invariants.py
tests\fixtures\canonical_path_kan_xun_qian.yaml
```

Do not break Sprint 1, Sprint 2, Sprint 3, or Sprint 4 tests.

---

# 8. Required Learning Behavior

Implement:

```python
create_learning_candidate(...)
review_learning_candidate(...)
create_mutation_record_from_candidate(...)
create_audit_record(...)
validate_learning_candidate(...)
validate_mutation_record(...)
validate_audit_record(...)
```

Required rules:

```text
1. LearningCandidate is not MutationRecord.
2. MutationRecord requires approved LearningCandidate.
3. Rejected LearningCandidate cannot create MutationRecord.
4. RetrievalResult cannot directly create MutationRecord.
5. AuditRecord is append-only.
6. transition_path is forbidden as mutation_target_field.
7. ambiguous route / path / log_evidence are forbidden mutation target fields.
8. Log evidence mutation must specify explicit target field.
```

---

# 9. Required Runtime Behavior

Implement:

```python
build_canonical_memory_chain(...)
run_canonical_retrieval(...)
run_canonical_learning_flow(...)
run_end_to_end_canonical_flow(...)
validate_runtime_chain(...)
```

Canonical expected chain:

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

# 10. Required In-Memory Store Behavior

Implement simple in-memory store:

```text
observations
logs
episodes
patterns
impressions
retrieval_results
retrieval_traces
learning_candidates
mutation_records
audit_records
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

# 11. Canonical Example

Use canonical path:

```text
坎 -> 巽 -> 乾
```

Fixed codes:

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

Expected retrieval:

```text
RQ-000001
  -> RR-000001 top_match_ref = IMP-000001
  -> RT-000001
```

Expected learning chain:

```text
RR-000001
  -> LC-000001
    -> MUT-000001
      -> AUD-000001
```

Forbidden:

```text
RR-000001
  -> MUT-000001
```

---

# 12. Required Tests

Create:

```text
tests\test_learning_gate.py
tests\test_runtime_orchestration.py
```

## test_learning_gate.py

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

## test_runtime_orchestration.py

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

# 13. Forbidden Runtime Field Name

Do not create runtime object fields named:

```text
transition_path
```

Allowed field names include:

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
external_transition_summary
basin_route_evidence_summary
external_transition_abstraction
basin_route_evidence_abstraction
mutation_target_field
```

The term `transition_path` may appear only in comments or docs as a forbidden deprecated term.

---

# 14. Required Final Test

After implementation, run:

```bash
uv run pytest tests/test_learning_gate.py
uv run pytest tests/test_runtime_orchestration.py
uv run pytest
```

---

# 15. Acceptance Criteria

Sprint 5 is accepted only if:

```text
1. Sprint 1 tests still pass
2. Sprint 2 tests still pass
3. Sprint 3 tests still pass
4. Sprint 4 tests still pass
5. LearningCandidate / MutationRecord / AuditRecord are implemented
6. MutationRecord requires approved LearningCandidate
7. AuditRecord is append-only
8. canonical end-to-end runtime flow works
9. Retrieval remains read-only
10. runtime validation returns no errors
11. Prediction / Simulation remains deferred
12. GUI / vector database / web service are not implemented
13. uv run pytest passes
```

---

# 16. Final Report Required

After implementation, report:

```text
1. Files created
2. Files modified
3. Tests created
4. Commands executed
5. uv run pytest result
6. Any missing docs or registry files
7. Any deviations from RFC
8. Confirmation that Sprint 5 did not implement out-of-scope modules
```

If tests fail, report:

```text
1. Which test failed
2. Why it failed
3. Whether the failure is due to missing docs, implementation bug, or environment issue
4. Proposed next fix
```

---

# 17. Do Not Proceed Beyond Sprint 5

Do not implement deferred future modules in this task.

Do not implement:

```text
RFC-1009
RFC-1012
GUI
Prediction runtime
Simulation runtime
Dreamer
RSSM
Vector database
Web server
```

unless explicitly requested in a later task.
