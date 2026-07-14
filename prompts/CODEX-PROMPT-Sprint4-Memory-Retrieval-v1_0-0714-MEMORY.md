# CODEX PROMPT — Sprint 4 Memory Retrieval

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Sprint4-Memory-Retrieval
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target Sprint:
  - Sprint 4: Memory Retrieval

Target RFCs:
  - RFC-1007 Retrieval Runtime Pipeline v1.0

Execution Environment:
  - Windows
  - uv
  - pytest
  - Test command: uv run pytest
```

---

# 1. Role

You are Codex acting as the implementation worker for the `0714-MEMORY` project.

You must implement only Sprint 4.

Sprint 4 builds the Retrieval Runtime:

```text
Memory objects
  -> RetrievalQuery
    -> RetrievalResult
    -> RetrievalTrace
```

Do not implement Learning Gate runtime, Mutation runtime, Prediction model, Simulation model, Dreamer, RSSM, vector database, or GUI.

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

Then read the Sprint 4 RFC:

```text
docs\rfc\RFC-1007-Retrieval-Runtime-Pipeline-v1_0-0714-MEMORY.md
```

Also inspect prior Sprint RFCs as needed:

```text
docs\rfc\RFC-1000-System-Architecture-Blueprint-v1_0-0714-MEMORY.md
docs\rfc\RFC-1001-Repository-Architecture-Registry-Loading-v1_0-0714-MEMORY.md
docs\rfc\RFC-1002-RegimeObservation-Manual-Encoder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1003-LogInstance-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1004-EpisodeInstance-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1005-Pattern-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1006-Impression-Consolidation-Pipeline-v1_0-0714-MEMORY.md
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

Sprint 4 targeted test:

```bash
uv run pytest tests/test_retrieval_engine.py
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
3. Whether Sprint 1, Sprint 2, and Sprint 3 tests still pass or are expected to pass
4. Sprint 4 RFC file found / missing
5. Relevant Codebook / Constitution / Schema registry files found / missing
6. Planned files to create or modify
7. Planned tests to create
8. Confirmation that Retrieval will be read-only
9. Confirmation that Learning Gate / Mutation runtime will not be implemented in Sprint 4
10. Confirmation that Prediction / Simulation remains deferred
```

Do not start coding until this report is shown.

---

# 6. Sprint 4 Scope

Sprint 4 must implement:

```text
1. RetrievalQuery model
2. RetrievalResult model
3. RetrievalTrace model
4. query normalization
5. candidate collection
6. filtering
7. scoring
8. ranking
9. result selection
10. read-only validation
11. evidence boundary check
12. pytest tests
```

Sprint 4 must not implement:

```text
1. Learning Gate runtime
2. Mutation runtime
3. LearningCandidate creation
4. MutationRecord creation
5. Prediction model
6. Simulation model
7. Dreamer
8. RSSM
9. GUI
10. vector database
```

---

# 7. Required Python Files

Create or update:

```text
src\memory_system\retrieval\models.py
src\memory_system\retrieval\query.py
src\memory_system\retrieval\engine.py
src\memory_system\retrieval\scoring.py
src\memory_system\retrieval\trace.py
src\memory_system\retrieval\validators.py
```

You may update:

```text
src\memory_system\validation\engine.py
src\memory_system\validation\invariants.py
tests\fixtures\canonical_path_kan_xun_qian.yaml
```

Do not break Sprint 1, Sprint 2, or Sprint 3 tests.

---

# 8. Required Retrieval Behavior

Implement:

```python
create_retrieval_query(...)
run_retrieval(...)
score_candidate(...)
validate_retrieval_result(...)
validate_retrieval_trace(...)
```

Retrieval must:

```text
1. Read Impression / Pattern / Episode / Log candidates
2. Prefer Impression over Pattern over Episode over Log when scores tie
3. Score EpisodeCode match
4. Score LogCode motif match
5. Score SemanticHexagram auxiliary match
6. Score external_transition match
7. Score basin_route_evidence auxiliary match
8. Score context tag match
9. Produce RetrievalResult
10. Produce RetrievalTrace
11. Preserve read-only validation
```

Retrieval must not:

```text
1. Modify Impression
2. Modify Pattern
3. Modify Episode
4. Modify Log
5. Update support_count
6. Update occurrence_count
7. Create LearningCandidate object
8. Create MutationRecord
9. Treat basin_route_evidence as external_transition
```

---

# 9. Required Scoring Behavior

Use deterministic weighted sum.

Default weights:

```python
DEFAULT_RETRIEVAL_WEIGHTS = {
    "impression_weight": 0.30,
    "pattern_weight": 0.20,
    "episode_code_weight": 0.15,
    "log_code_weight": 0.15,
    "semantic_weight": 0.05,
    "external_transition_weight": 0.10,
    "basin_route_evidence_weight": 0.03,
    "context_weight": 0.02,
}
```

Important:

```text
external_transition_score and basin_route_evidence_score must be separate.
```

Do not add CB-04 route_path into external_transition_score.

---

# 10. Required RetrievalTrace Stages

RetrievalTrace must contain:

```text
query_normalization
candidate_collection
filtering
scoring
ranking
result_selection
evidence_boundary_check
```

Evidence boundary check must include:

```text
external_transition_similarity_used
basin_route_evidence_similarity_used
evidence_types_not_mixed = true
route_evidence_is_boundary_decider = false
```

---

# 11. Required Read-Only Validation

Every RetrievalResult must contain:

```text
memory_modified = false
support_count_modified = false
occurrence_count_modified = false
mutation_record_created = false
```

If any is true, validation must fail.

---

# 12. Canonical Example

Use canonical memory chain from prior Sprints:

```text
RO-000001 坎 / 防守
RO-000002 巽 / 專家
RO-000003 乾 / 專家

LOGI-000001: 坎 -> 巽 = LOG-21
LOGI-000002: 巽 -> 乾 = LOG-33

EPI-000001: 坎 -> 乾 = EP-17

PAT-000001:
  episode_code_sequence: [EP-17]
  log_code_motif_sequence: [LOG-21, LOG-33]

IMP-000001:
  episode_code_abstraction: [EP-17]
  log_code_abstraction: [LOG-21, LOG-33]
  retrieval_interface.retrievable = true
```

Canonical query:

```text
episode_code_refs = [EP-17]
log_code_refs = [LOG-21, LOG-33]
context_tags = [adaptive_growth]
```

Expected top result if Impression exists:

```text
IMP-000001
```

Expected fallback if no Impression exists:

```text
PAT-000001
```

Expected fallback if no Pattern exists:

```text
EPI-000001
```

---

# 13. Required Tests

Create:

```text
tests\test_retrieval_engine.py
```

Must test:

```text
1. RetrievalQuery can be created with EP-17 / LOG-21 / LOG-33
2. Retrieval over canonical Impression returns IMP-000001 as top result
3. Retrieval over canonical Pattern returns PAT-000001 when impressions are absent
4. Retrieval over canonical Episode returns EPI-000001 when impression / pattern are absent
5. RetrievalResult contains score_breakdown
6. RetrievalTrace contains query_normalization / candidate_collection / filtering / scoring / ranking / result_selection
7. read_only_validation all false
8. Retrieval does not modify Impression occurrence_count
9. Retrieval does not modify Pattern support_count
10. external_transition_score and basin_route_evidence_score are separated
11. basin_route_evidence is not treated as external_transition
12. Retrieval does not create MutationRecord
13. Retrieval does not create LearningCandidate object in Sprint 4
14. deprecated / anomalous objects are filtered when include flags are false
```

---

# 14. Forbidden Runtime Field Name

Do not create runtime object fields named:

```text
transition_path
```

Allowed field names:

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
external_transition_summary
basin_route_evidence_summary
external_transition_abstraction
basin_route_evidence_abstraction
external_transition_score
basin_route_evidence_score
```

The term `transition_path` may appear only in comments or docs as a forbidden deprecated term.

---

# 15. Required Final Test

After implementation, run:

```bash
uv run pytest tests/test_retrieval_engine.py
uv run pytest
```

---

# 16. Acceptance Criteria

Sprint 4 is accepted only if:

```text
1. Sprint 1 tests still pass
2. Sprint 2 tests still pass
3. Sprint 3 tests still pass
4. RetrievalQuery / RetrievalResult / RetrievalTrace are implemented
5. canonical query retrieves IMP-000001 when available
6. fallback to PAT-000001 / EPI-000001 works
7. RetrievalTrace records all stages
8. read_only_validation confirms no Memory modification
9. external_transition_score and basin_route_evidence_score are separated
10. Retrieval creates no LearningCandidate object
11. Retrieval creates no MutationRecord
12. Learning Gate / Mutation runtime is not implemented
13. Prediction / Simulation remains deferred
14. uv run pytest passes
```

---

# 17. Final Report Required

After implementation, report:

```text
1. Files created
2. Files modified
3. Tests created
4. Commands executed
5. uv run pytest result
6. Any missing docs or registry files
7. Any deviations from RFC
8. Confirmation that Sprint 4 did not implement out-of-scope modules
```

If tests fail, report:

```text
1. Which test failed
2. Why it failed
3. Whether the failure is due to missing docs, implementation bug, or environment issue
4. Proposed next fix
```

---

# 18. Do Not Proceed Beyond Sprint 4

Do not implement Sprint 5 or later in this task.

Do not implement:

```text
RFC-1008
RFC-1009
RFC-1011
RFC-1012
```

unless explicitly requested in a later task.
