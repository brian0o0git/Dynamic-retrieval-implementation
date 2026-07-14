# CODEX PROMPT — Sprint 2 Manual Observation / Log / Episode Core

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Sprint2-Manual-Observation-Log-Episode
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target Sprint:
  - Sprint 2: Manual Observation / Log / Episode Core

Target RFCs:
  - RFC-1002 RegimeObservation Manual Encoder Pipeline v1.0
  - RFC-1003 LogInstance Builder Pipeline v1.0
  - RFC-1004 EpisodeInstance Builder Pipeline v1.0

Execution Environment:
  - Windows
  - uv
  - pytest
  - Test command: uv run pytest
```

---

# 1. Role

You are Codex acting as the implementation worker for the `0714-MEMORY` project.

You must implement only Sprint 2.

Sprint 2 builds the manual observation, LogInstance, and EpisodeInstance core.

Do not implement Pattern, Impression, Retrieval runtime, Learning Gate runtime, Prediction model, Simulation model, Dreamer, RSSM, vector database, or GUI.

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

Then read the Sprint 2 RFCs:

```text
docs\rfc\RFC-1002-RegimeObservation-Manual-Encoder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1003-LogInstance-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1004-EpisodeInstance-Builder-Pipeline-v1_0-0714-MEMORY.md
```

Also inspect Sprint 1 RFCs if needed:

```text
docs\rfc\RFC-1000-System-Architecture-Blueprint-v1_0-0714-MEMORY.md
docs\rfc\RFC-1001-Repository-Architecture-Registry-Loading-v1_0-0714-MEMORY.md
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

Sprint 2 targeted tests:

```bash
uv run pytest tests/test_manual_encoder.py
uv run pytest tests/test_log_builder.py
uv run pytest tests/test_episode_builder.py
uv run pytest
```

---

# 5. Required Pre-Implementation Report

Before modifying files, report:

```text
1. Repository root detected
2. Whether MEMORY_REPO_ROOT is set
3. Whether Sprint 1 tests still pass or are expected to pass
4. Sprint 2 RFC files found / missing
5. Relevant Codebook / Constitution / Schema registry files found / missing
6. Planned files to create or modify
7. Planned tests to create
8. Confirmation that Pattern / Impression / Retrieval / Learning runtime will not be implemented in Sprint 2
9. Confirmation that Prediction / Simulation remains deferred
```

Do not start coding until this report is shown.

---

# 6. Sprint 2 Scope

Sprint 2 must implement:

```text
1. Manual RegimeObservation creation
2. Mock delta RegimeObservation creation
3. RegimeObservation validation
4. LogInstance builder from observation pair
5. LogInstance builder from Bagua pair
6. external_transition derivation
7. basin_route_evidence attachment
8. observed_atomic_route placeholder
9. transition_validation flags
10. EpisodeInstance builder from finalized LogSequence
11. LogSequence continuity validation
12. EpisodeCode64 derivation
13. Canonical fixtures
14. pytest tests
```

Sprint 2 must not implement:

```text
1. Pattern builder
2. Impression builder
3. Retrieval runtime
4. Learning Gate runtime
5. Mutation runtime
6. Prediction model
7. Simulation model
8. Dreamer
9. RSSM
10. GUI
```

---

# 7. Required Python Files

Create or update:

```text
src\memory_system\observations\models.py
src\memory_system\observations\manual_encoder.py
src\memory_system\observations\validators.py

src\memory_system\logs\models.py
src\memory_system\logs\builder.py
src\memory_system\logs\validators.py

src\memory_system\episodes\models.py
src\memory_system\episodes\builder.py
src\memory_system\episodes\validators.py
```

You may update:

```text
src\memory_system\codebooks\canonical.py
src\memory_system\validation\engine.py
src\memory_system\validation\invariants.py
```

Do not break Sprint 1 tests.

---

# 8. Canonical Mapping Requirements

Use Bagua order:

```python
BAGUA_ORDER = ["乾", "離", "坎", "坤", "巽", "艮", "震", "兌"]
```

External Bagua bits:

```python
BAGUA_BITS = {
    "乾": "111",
    "離": "101",
    "坎": "010",
    "坤": "000",
    "巽": "110",
    "艮": "100",
    "震": "001",
    "兌": "011",
}
```

Internal Sixiang bits:

```python
SIXIANG_BITS = {
    "專家": "11",
    "防守": "10",
    "創造": "01",
    "混亂": "00",
}
```

Required code results:

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

Forbidden:

```text
巽 -> 乾 = LOG-37
```

---

# 9. Required Manual Encoder Behavior

Implement:

```python
create_manual_observation(...)
create_observation_from_delta(...)
validate_regime_observation(...)
```

RegimeObservation must not include:

```text
lower_bagua
upper_bagua
log_code_ref
episode_code_ref
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
log_sequence
```

---

# 10. Required Log Builder Behavior

Implement:

```python
build_log_instance_from_observations(...)
build_log_instance_from_bagua_pair(...)
derive_external_transition(...)
attach_basin_route_evidence(...)
validate_log_instance(...)
```

LogInstance must include:

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
```

Fixed rule:

```text
external_transition != basin_route_evidence
CB-04 route_path != Log pair external_transition
route_evidence_is_boundary_decider = false
semantic_hexagram_is_boundary_decider = false
micro_cycle_is_boundary_decider = false
```

Canonical external transitions:

```text
坎 -> 巽:
  缺水過火缺木 -> 過水過火缺木
  changed_axes = [水]

巽 -> 乾:
  過水過火缺木 -> 過水過火過木
  changed_axes = [木]
```

Canonical basin route evidence:

```text
坎 + 防守:
  缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

This route must be attached as auxiliary basin_route_evidence, not external_transition.

---

# 11. Required Episode Builder Behavior

Implement:

```python
build_episode_instance_from_logs(...)
validate_log_sequence_continuity(...)
derive_episode_code_from_logs(...)
validate_episode_instance(...)
```

EpisodeCode rule:

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

Canonical:

```text
LOG-21 坎 -> 巽
LOG-33 巽 -> 乾
EpisodeCode = EP-17
```

EpisodeInstance must preserve full LogSequence.

EpisodeCode64 is a lossy summary and must not replace LogSequence.

---

# 12. Required Fixture

Create or update:

```text
tests\fixtures\canonical_path_kan_xun_qian.yaml
```

It must include:

```yaml
bagua_path:
  - 坎
  - 巽
  - 乾

external_state_path:
  - [缺水, 過火, 缺木]
  - [過水, 過火, 缺木]
  - [過水, 過火, 過木]

observations:
  - observation_id: RO-000001
    external_bagua: 坎
    internal_sixiang: 防守
  - observation_id: RO-000002
    external_bagua: 巽
    internal_sixiang: 專家
  - observation_id: RO-000003
    external_bagua: 乾
    internal_sixiang: 專家

log_sequence:
  - log_instance_id: LOGI-000001
    log_code_ref: LOG-21
    lower_bagua: 坎
    upper_bagua: 巽
  - log_instance_id: LOGI-000002
    log_code_ref: LOG-33
    lower_bagua: 巽
    upper_bagua: 乾

episode_code:
  episode_instance_id: EPI-000001
  episode_code_ref: EP-17
  start_bagua: 坎
  end_bagua: 乾

basin_route_evidence_example:
  bagua: 坎
  internal_mode: 防守
  route_source: CB-04
  route_path:
    - 缺水
    - 缺木
    - 過土
    - 缺水
    - 過火
    - 缺金
    - 缺水
  usage: auxiliary_evidence
```

---

# 13. Required Tests

Create:

```text
tests\test_manual_encoder.py
tests\test_log_builder.py
tests\test_episode_builder.py
```

## test_manual_encoder.py

Must test:

```text
1. manual 坎 / 防守 creates validated RegimeObservation
2. manual 巽 / 專家 creates validated RegimeObservation
3. manual 乾 / 專家 creates validated RegimeObservation
4. 坎 maps to 010
5. 巽 maps to 110
6. 乾 maps to 111
7. 防守 maps to 10
8. 專家 maps to 11
9. invalid external_bagua fails validation
10. invalid internal_sixiang fails validation
```

## test_log_builder.py

Must test:

```text
1. 坎 -> 巽 creates LOG-21
2. 巽 -> 乾 creates LOG-33
3. 巽 -> 乾 does not create LOG-37
4. 坎 -> 巽 changed_axes = [水]
5. 巽 -> 乾 changed_axes = [木]
6. 坎 + 防守 route_path appears only in basin_route_evidence
7. basin_route_evidence is not external_transition
8. route_evidence_is_boundary_decider = false
9. semantic_hexagram_is_boundary_decider = false
10. observed_atomic_route exists
```

## test_episode_builder.py

Must test:

```text
1. LOG-21 + LOG-33 creates EpisodeInstance
2. EpisodeCode derived as EP-17
3. Episode start_bagua = 坎
4. Episode end_bagua = 乾
5. LogSequence is preserved
6. EpisodeCode is summary, not replacement
7. continuity passes for 坎巽 + 巽乾
8. discontinuity fails for invalid log sequence
9. Episode cannot be finalized if source logs are not finalized
10. 巽乾 is LOG-33, not LOG-37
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
```

The term `transition_path` may appear only in comments or docs as a forbidden deprecated term.

---

# 15. Required Final Test

After implementation, run:

```bash
uv run pytest
```

Also report targeted tests:

```bash
uv run pytest tests/test_manual_encoder.py
uv run pytest tests/test_log_builder.py
uv run pytest tests/test_episode_builder.py
```

---

# 16. Acceptance Criteria

Sprint 2 is accepted only if:

```text
1. Sprint 1 tests still pass
2. Manual observations 坎、巽、乾 can be created
3. LOG-21 and LOG-33 are generated correctly
4. EP-17 is generated from LOG-21 + LOG-33
5. external_transition is separated from basin_route_evidence
6. observed_atomic_route and transition_validation exist
7. Episode preserves full LogSequence
8. Pattern / Impression / Retrieval / Learning runtime are not implemented
9. Prediction / Simulation remains deferred
10. uv run pytest passes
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
8. Confirmation that Sprint 2 did not implement out-of-scope modules
```

If tests fail, report:

```text
1. Which test failed
2. Why it failed
3. Whether the failure is due to missing docs, implementation bug, or environment issue
4. Proposed next fix
```

---

# 18. Do Not Proceed Beyond Sprint 2

Do not implement Sprint 3 or later in this task.

Do not implement:

```text
RFC-1005
RFC-1006
RFC-1007
RFC-1008
RFC-1009
RFC-1011
RFC-1012
```

unless explicitly requested in a later task.
