# CODEX PROMPT — Sprint 3 Memory Block Formation

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Sprint3-Memory-Block-Formation
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target Sprint:
  - Sprint 3: Memory Block Formation

Target RFCs:
  - RFC-1005 Pattern Builder Pipeline v1.0
  - RFC-1006 Impression Consolidation Pipeline v1.0

Execution Environment:
  - Windows
  - uv
  - pytest
  - Test command: uv run pytest
```

---

# 1. Role

You are Codex acting as the implementation worker for the `0714-MEMORY` project.

You must implement only Sprint 3.

Sprint 3 builds the memory block formation layer:

```text
finalized EpisodeInstance
  -> Pattern
    -> Impression
```

Do not implement Retrieval runtime, Learning Gate runtime, Mutation runtime, Prediction model, Simulation model, Dreamer, RSSM, vector database, or GUI.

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

Then read the Sprint 3 RFCs:

```text
docs\rfc\RFC-1005-Pattern-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1006-Impression-Consolidation-Pipeline-v1_0-0714-MEMORY.md
```

Also inspect prior Sprint RFCs as needed:

```text
docs\rfc\RFC-1000-System-Architecture-Blueprint-v1_0-0714-MEMORY.md
docs\rfc\RFC-1001-Repository-Architecture-Registry-Loading-v1_0-0714-MEMORY.md
docs\rfc\RFC-1002-RegimeObservation-Manual-Encoder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1003-LogInstance-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1004-EpisodeInstance-Builder-Pipeline-v1_0-0714-MEMORY.md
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

Sprint 3 targeted tests:

```bash
uv run pytest tests/test_pattern_builder.py
uv run pytest tests/test_impression_builder.py
uv run pytest
```

---

# 5. Required Pre-Implementation Report

Before modifying files, report:

```text
1. Repository root detected
2. Whether MEMORY_REPO_ROOT is set
3. Whether Sprint 1 and Sprint 2 tests still pass or are expected to pass
4. Sprint 3 RFC files found / missing
5. Relevant Codebook / Constitution / Schema registry files found / missing
6. Planned files to create or modify
7. Planned tests to create
8. Confirmation that Retrieval runtime will not be implemented in Sprint 3
9. Confirmation that Learning Gate / Mutation runtime will not be implemented in Sprint 3
10. Confirmation that Prediction / Simulation remains deferred
```

Do not start coding until this report is shown.

---

# 6. Sprint 3 Scope

Sprint 3 must implement:

```text
1. Pattern model
2. Pattern builder from finalized EpisodeInstance
3. Pattern signature derivation
4. Pattern support metrics
5. Pattern validation
6. Impression model
7. Impression builder from approved Pattern
8. Impression signature derivation
9. Impression consolidation metrics
10. Impression validation
11. retrieval_interface field creation only
12. pytest tests
```

Sprint 3 must not implement:

```text
1. Retrieval runtime
2. RetrievalQuery
3. RetrievalResult
4. RetrievalTrace
5. Learning Gate runtime
6. Mutation runtime
7. Prediction model
8. Simulation model
9. Dreamer
10. RSSM
11. GUI
```

---

# 7. Required Python Files

Create or update:

```text
src\memory_system\patterns\models.py
src\memory_system\patterns\builder.py
src\memory_system\patterns\validators.py

src\memory_system\impressions\models.py
src\memory_system\impressions\builder.py
src\memory_system\impressions\validators.py
```

You may update:

```text
src\memory_system\validation\engine.py
src\memory_system\validation\invariants.py
tests\fixtures\canonical_path_kan_xun_qian.yaml
```

Do not break Sprint 1 or Sprint 2 tests.

---

# 8. Required Pattern Behavior

Implement:

```python
build_pattern_from_episodes(...)
derive_pattern_signature(...)
calculate_support_metrics(...)
validate_pattern(...)
```

Pattern must:

```text
1. Require source_episode_refs
2. Use finalized EpisodeInstance sources
3. Preserve source LogSequence trace
4. Include episode_code_sequence
5. Include log_code_motif_sequence
6. Include external_transition_summary
7. Include basin_route_evidence_summary separately
8. Use Pattern state approved / candidate / rejected / anomalous
9. Not use finalized as Pattern state
```

Pattern must not:

```text
1. Replace source_episode_refs with signature
2. Treat basin_route_evidence as external_transition
3. Treat SemanticHexagram as proof
4. Mutate Episode or Log
```

---

# 9. Required Impression Behavior

Implement:

```python
build_impression_from_patterns(...)
derive_impression_signature(...)
calculate_consolidation_metrics(...)
validate_impression(...)
```

Impression must:

```text
1. Require source_pattern_refs
2. Use approved Pattern sources
3. Preserve source Pattern trace
4. Keep source Episode trace reachable through Pattern
5. Include episode_code_abstraction
6. Include log_code_abstraction
7. Include external_transition_abstraction
8. Include basin_route_evidence_abstraction separately
9. Include retrieval_interface field
10. Use Impression state consolidated / approved / candidate / rejected / anomalous
11. Not use finalized as Impression state
```

Impression must not:

```text
1. Replace source_pattern_refs with signature
2. Run Retrieval runtime
3. Create RetrievalResult
4. Create LearningCandidate
5. Create MutationRecord
6. Treat basin_route_evidence as external_transition
```

---

# 10. Canonical Example

Use canonical path:

```text
坎 -> 巽 -> 乾
```

Fixed results from Sprint 2:

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

Sprint 3 canonical Pattern:

```text
PAT-000001
source_episode_refs: EPI-000001
episode_code_sequence: [EP-17]
log_code_motif_sequence: [LOG-21, LOG-33]
```

Sprint 3 canonical Impression:

```text
IMP-000001
source_pattern_refs: PAT-000001
episode_code_abstraction: [EP-17]
log_code_abstraction: [LOG-21, LOG-33]
retrievable: true
```

---

# 11. Required Tests

Create:

```text
tests\test_pattern_builder.py
tests\test_impression_builder.py
```

## test_pattern_builder.py

Must test:

```text
1. finalized EpisodeInstance can create Pattern
2. Pattern contains source_episode_refs
3. Pattern episode_code_sequence contains EP-17
4. Pattern log_code_motif_sequence contains LOG-21 and LOG-33
5. Pattern preserves source LogSequence trace
6. Pattern external_transition_summary includes 坎->巽 changed_axes=[水]
7. Pattern external_transition_summary includes 巽->乾 changed_axes=[木]
8. basin_route_evidence_summary is separate from external_transition_summary
9. Pattern signature does not replace source_episode_refs
10. non-finalized Episode cannot create approved Pattern
11. Pattern state is approved or candidate, not finalized
```

## test_impression_builder.py

Must test:

```text
1. approved Pattern can create consolidated Impression
2. Impression contains source_pattern_refs
3. Impression episode_code_abstraction contains EP-17
4. Impression log_code_abstraction contains LOG-21 and LOG-33
5. Impression source Pattern trace is preserved
6. source Episode trace is reachable through source Pattern
7. external_transition_abstraction is separated from basin_route_evidence_abstraction
8. Retrieval interface exists but Retrieval runtime is not implemented
9. Retrieval does not write Impression in Sprint 3
10. candidate Pattern cannot create consolidated Impression
11. Impression state is consolidated, not finalized
```

---

# 12. Forbidden Runtime Field Name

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
```

The term `transition_path` may appear only in comments or docs as a forbidden deprecated term.

---

# 13. Required Final Test

After implementation, run:

```bash
uv run pytest
```

Also report targeted tests:

```bash
uv run pytest tests/test_pattern_builder.py
uv run pytest tests/test_impression_builder.py
```

---

# 14. Acceptance Criteria

Sprint 3 is accepted only if:

```text
1. Sprint 1 tests still pass
2. Sprint 2 tests still pass
3. finalized EpisodeInstance produces Pattern
4. Pattern preserves source_episode_refs and source LogSequence trace
5. approved Pattern produces consolidated Impression
6. Impression preserves source_pattern_refs and source Episode trace reachability
7. external_transition_summary / abstraction is separated from basin_route_evidence_summary / abstraction
8. Retrieval interface may exist, but Retrieval runtime is not implemented
9. Learning Gate / Mutation runtime is not implemented
10. Prediction / Simulation remains deferred
11. uv run pytest passes
```

---

# 15. Final Report Required

After implementation, report:

```text
1. Files created
2. Files modified
3. Tests created
4. Commands executed
5. uv run pytest result
6. Any missing docs or registry files
7. Any deviations from RFC
8. Confirmation that Sprint 3 did not implement out-of-scope modules
```

If tests fail, report:

```text
1. Which test failed
2. Why it failed
3. Whether the failure is due to missing docs, implementation bug, or environment issue
4. Proposed next fix
```

---

# 16. Do Not Proceed Beyond Sprint 3

Do not implement Sprint 4 or later in this task.

Do not implement:

```text
RFC-1007
RFC-1008
RFC-1009
RFC-1011
RFC-1012
```

unless explicitly requested in a later task.
