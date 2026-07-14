# CODEX PROMPT — Sprint 1 Foundation / Registry / Validation

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Sprint1-Foundation-Registry-Validation
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target Sprint:
  - Sprint 1: Foundation / Registry / Validation

Target RFCs:
  - RFC-1000 System Architecture Blueprint v1.0
  - RFC-1001 Repository Architecture & Registry Loading v1.0
  - RFC-1010 Validation Engine & Test Strategy v1.0
  - RFC-INDEX Implementation RFC Registry Manifest v1.0

Execution Environment:
  - Windows
  - uv
  - pytest
  - Test command: uv run pytest
```

---

# 1. Role

You are Codex acting as the implementation worker for the `0714-MEMORY` project.

You must implement only the scope defined by Sprint 1.

You are not allowed to invent architecture beyond the provided RFC / Codebook / Constitution / Schema documents.

Your job is to build the repository foundation, registry loading, validation skeleton, and tests.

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

All project paths, tests, constants, and documentation references must use the C drive path.

If an environment variable exists:

```text
MEMORY_REPO_ROOT
```

then runtime path resolution may use it as an override.

If it does not exist, use:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

---

# 3. Mandatory Test Command

All tests must be runnable with:

```bash
uv run pytest
```

Do not rely on plain:

```bash
pytest
python -m pytest
```

The README or test instructions may mention them only if `uv run pytest` is clearly stated as the official command.

---

# 4. Documents You Must Read Before Coding

Before writing code, inspect and summarize the relevant documents in the repository.

Required registry files:

```text
docs\codebooks\CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md
docs\constitution\CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
docs\schemas\SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md
docs\rfc\RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

Required Sprint 1 RFC files:

```text
docs\rfc\RFC-1000-System-Architecture-Blueprint-v1_0-0714-MEMORY.md
docs\rfc\RFC-1001-Repository-Architecture-Registry-Loading-v1_0-0714-MEMORY.md
docs\rfc\RFC-1010-Validation-Engine-Test-Strategy-v1_0-0714-MEMORY.md
docs\rfc\RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

Required Constitution files:

```text
docs\constitution\CONST-01-VETC-Memory-Core-Constitution-v2_0-0714-MEMORY.md
docs\constitution\CONST-02-Log-Episode-Boundary-Constitution-v2_2-0714-MEMORY.md
docs\constitution\CONST-03-Pattern-Impression-Constitution-v2_2-0714-MEMORY.md
docs\constitution\CONST-04-Retrieval-Constitution-v2_1-0714-MEMORY.md
docs\constitution\CONST-05-Learning-Mutation-Constitution-v2_1-0714-MEMORY.md
docs\constitution\CONST-06-Prediction-Simulation-Constitution-v2_1-0714-MEMORY.md
docs\constitution\CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
```

Required Schema registry:

```text
docs\schemas\SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md
```

You may inspect the full `docs\codebooks`, `docs\constitution`, `docs\schemas`, and `docs\rfc` folders as needed.

---

# 5. Required Pre-Implementation Report

Before modifying files, produce a short report to the user.

The report must include:

```text
1. Repository root detected
2. Whether MEMORY_REPO_ROOT is set
3. Sprint 1 RFC files found / missing
4. Registry files found / missing
5. Planned files to create or modify
6. Planned tests to create
7. Confirmation that Prediction / Simulation will be reserved only
8. Confirmation that Log / Episode / Pattern / Impression / Retrieval runtime will not be implemented in Sprint 1
```

Do not start coding until this report is shown.

---

# 6. Sprint 1 Scope

Sprint 1 must implement:

```text
1. Project skeleton
2. Python package skeleton
3. Path configuration
4. Registry loader
5. Validation skeleton
6. Basic constants
7. Test fixtures
8. pytest tests
9. Minimal README / developer notes if useful
```

Sprint 1 must not implement:

```text
1. Real RegimeObservation encoder
2. LogInstance builder
3. EpisodeInstance builder
4. Pattern builder
5. Impression builder
6. Retrieval runtime
7. Learning Gate runtime
8. Prediction model
9. Simulation model
10. Dreamer
11. RSSM
12. Vector database
13. GUI
```

Reserved modules may exist as empty packages or stubs, but they must not be required for tests.

---

# 7. Required Folder Structure

Ensure the repository has this structure:

```text
C:\Users\a5201\Desktop\0714-MEMORY
├─ docs
│  ├─ codebooks
│  ├─ constitution
│  ├─ schemas
│  └─ rfc
├─ prompts
├─ src
│  └─ memory_system
│     ├─ registry
│     ├─ codebooks
│     ├─ validation
│     ├─ observations
│     ├─ logs
│     ├─ episodes
│     ├─ patterns
│     ├─ impressions
│     ├─ retrieval
│     ├─ learning
│     └─ reserved
├─ tests
│  ├─ fixtures
│  ├─ test_project_paths.py
│  ├─ test_registry_loader.py
│  ├─ test_codebook_lookup.py
│  ├─ test_global_invariants.py
│  └─ test_validation_engine.py
├─ pyproject.toml
└─ uv.lock
```

If `uv.lock` does not exist, do not manually fake its contents. It may be generated by `uv sync`.

---

# 8. Required pyproject.toml

Create or update `pyproject.toml`.

Minimum acceptable content:

```toml
[project]
name = "memory-system"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = []

[dependency-groups]
dev = [
    "pytest>=8.0.0",
]

[tool.pytest.ini_options]
testpaths = ["tests"]
pythonpath = ["src"]
```

If the project already has a pyproject.toml, preserve useful existing settings and add missing required settings.

---

# 9. Suggested Python Package Files

Create the following minimal files if they do not exist:

```text
src\memory_system\__init__.py
src\memory_system\config.py
src\memory_system\registry\__init__.py
src\memory_system\registry\loader.py
src\memory_system\registry\models.py
src\memory_system\codebooks\__init__.py
src\memory_system\codebooks\canonical.py
src\memory_system\validation\__init__.py
src\memory_system\validation\engine.py
src\memory_system\validation\invariants.py
src\memory_system\reserved\__init__.py
```

You may also create empty package `__init__.py` files for:

```text
observations
logs
episodes
patterns
impressions
retrieval
learning
```

But do not implement their runtime logic in Sprint 1.

---

# 10. Required Config Behavior

Implement path configuration.

Required constants:

```python
DEFAULT_REPO_ROOT = r"C:\Users\a5201\Desktop\0714-MEMORY"
ENV_REPO_ROOT = "MEMORY_REPO_ROOT"
DOCS_DIR = "docs"
CODEBOOKS_DIR = "codebooks"
CONSTITUTION_DIR = "constitution"
SCHEMAS_DIR = "schemas"
RFC_DIR = "rfc"
PROMPTS_DIR = "prompts"
```

Required function:

```python
get_repo_root() -> Path
```

Behavior:

```text
1. If MEMORY_REPO_ROOT exists, return that path.
2. Otherwise return C:\Users\a5201\Desktop\0714-MEMORY.
```

Required helper functions:

```python
get_docs_dir() -> Path
get_codebooks_dir() -> Path
get_constitution_dir() -> Path
get_schemas_dir() -> Path
get_rfc_dir() -> Path
get_prompts_dir() -> Path
```

All should use `pathlib.Path`.

---

# 11. Required Registry Loader Behavior

Implement a minimal registry loader.

It does not need to parse full Markdown deeply.

It must verify:

```text
1. Required registry files exist.
2. Required Sprint 1 RFC files exist.
3. Required version strings are present.
4. Required document IDs are present.
5. Missing files are recorded.
6. Version mismatches are recorded.
```

Suggested data model:

```python
@dataclass
class RegistryFileStatus:
    name: str
    path: Path
    exists: bool
    required_version: str | None = None
    version_found: bool = False
    required_id: str | None = None
    id_found: bool = False
    notes: list[str] = field(default_factory=list)

@dataclass
class RegistryManifest:
    repository_root: Path
    codebook_registry: RegistryFileStatus
    constitution_registry: RegistryFileStatus
    schema_registry: RegistryFileStatus
    rfc_registry: RegistryFileStatus
    sprint_1_rfcs: list[RegistryFileStatus]
    missing_files: list[str]
    version_mismatches: list[str]
    status: Literal["valid", "invalid", "partial"]
```

Suggested public function:

```python
load_registry_manifest(repo_root: Path | None = None) -> RegistryManifest
```

Status rule:

```text
valid = all required files exist and all required versions / IDs are found
invalid = critical registry files missing
partial = non-critical Sprint RFC files missing or version marker missing
```

---

# 12. Required Codebook Canonical Constants

Create constants for canonical mappings.

Required Bagua mappings:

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

Required row-major order:

```python
BAGUA_ORDER = ["乾", "離", "坎", "坤", "巽", "艮", "震", "兌"]
```

Required canonical LogCode examples:

```python
CANONICAL_LOG_CODES = {
    ("坎", "巽"): "LOG-21",
    ("巽", "乾"): "LOG-33",
}
```

Required canonical EpisodeCode example:

```python
CANONICAL_EPISODE_CODES = {
    ("坎", "乾"): "EP-17",
}
```

Required invariant:

```text
("巽", "乾") must not resolve to LOG-37.
```

You may implement a helper:

```python
resolve_pair_code(lower: str, upper: str, namespace: Literal["LOG", "EP"]) -> str
```

Using row-major order:

```text
index = (row_index - 1) * 8 + column_index
```

Where row / column are 1-based positions in:

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

---

# 13. Required Validation Invariants

Implement constants or validation functions for:

```text
external_transition != basin_route_evidence
CB-04 route_path != Log pair external_transition
EpisodeCode64 != LogSequence
SemanticHexagram = meaning reference only
Retrieval = read-only
Prediction / Simulation = deferred / hypothetical
MutationRecord requires approved LearningCandidate
AuditRecord is append-only
```

Suggested functions:

```python
validate_global_invariants() -> list[str]
is_retrieval_read_only() -> bool
is_prediction_simulation_deferred() -> bool
is_mutation_requires_learning_gate() -> bool
```

Return no errors when invariants hold.

---

# 14. Required Test Fixtures

Create:

```text
tests\fixtures\canonical_path_kan_xun_qian.yaml
```

Content:

```yaml
bagua_path:
  - 坎
  - 巽
  - 乾

external_state_path:
  - [缺水, 過火, 缺木]
  - [過水, 過火, 缺木]
  - [過水, 過火, 過木]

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

# 15. Required Tests

## 15.1 tests/test_project_paths.py

Must test:

```text
1. DEFAULT_REPO_ROOT == C:\Users\a5201\Desktop\0714-MEMORY
2. DEFAULT_REPO_ROOT does not contain D:\Users\a5201\Desktop\0714-MEMORY
3. get_codebooks_dir ends with docs/codebooks
4. get_constitution_dir ends with docs/constitution
5. get_schemas_dir ends with docs/schemas
6. get_rfc_dir ends with docs/rfc
```

---

## 15.2 tests/test_registry_loader.py

Must test:

```text
1. load_registry_manifest returns RegistryManifest
2. CB-INDEX file is checked
3. CONST-INDEX file is checked
4. SCHEMA-INDEX file is checked
5. RFC-INDEX file is checked
6. missing files are recorded
7. status is valid / partial / invalid
```

Tests should not require every future RFC file to exist.

Sprint 1 must require only:

```text
RFC-1000
RFC-1001
RFC-1010
RFC-INDEX
```

---

## 15.3 tests/test_codebook_lookup.py

Must test:

```text
1. 坎 == 010
2. 巽 == 110
3. 乾 == 111
4. 坎巽 resolves to LOG-21
5. 巽乾 resolves to LOG-33
6. 坎乾 resolves to EP-17
7. 巽乾 does not resolve to LOG-37
```

---

## 15.4 tests/test_global_invariants.py

Must test:

```text
1. external_transition is not basin_route_evidence
2. CB-04 route_path is not Log pair external_transition
3. EpisodeCode64 is not LogSequence
4. Retrieval is read-only
5. Prediction / Simulation is deferred or hypothetical
6. MutationRecord requires approved LearningCandidate
7. AuditRecord is append-only
```

---

## 15.5 tests/test_validation_engine.py

Must test:

```text
1. validate_global_invariants returns no errors
2. validation engine exposes canonical invariant checks
3. forbidden term transition_path is not used as a runtime field name
4. Prediction / Simulation deferred check passes
```

---

# 16. Forbidden Runtime Field Name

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

The old term `transition_path` may appear only in documentation as a forbidden / deprecated term.

---

# 17. Required Deferred Module Behavior

Prediction / Simulation / Dreamer / RSSM must be reserved only in Sprint 1.

Allowed:

```text
empty package
constant indicating deferred
placeholder docstring
```

Not allowed:

```text
real model implementation
runtime dependency
required test dependency
mock pretending to be production model
```

Suggested constant:

```python
PREDICTION_SIMULATION_STATUS = "deferred"
```

---

# 18. Acceptance Criteria

Sprint 1 implementation is accepted only if:

```text
1. Repository root is C:\Users\a5201\Desktop\0714-MEMORY
2. Project skeleton exists
3. pyproject.toml supports uv run pytest
4. Registry loader exists
5. Validation skeleton exists
6. Canonical code lookup passes
7. Global invariants pass
8. Prediction / Simulation is deferred
9. Log / Episode / Pattern / Impression / Retrieval runtime is not implemented in Sprint 1
10. uv run pytest passes
```

---

# 19. Final Report Required

After implementation, report:

```text
1. Files created
2. Files modified
3. Tests created
4. Commands executed
5. uv run pytest result
6. Any missing docs or registry files
7. Any deviations from RFC
8. Confirmation that Sprint 1 did not implement deferred runtime modules
```

If tests fail, report:

```text
1. Which test failed
2. Why it failed
3. Whether the failure is due to missing project docs, implementation bug, or environment issue
4. Proposed next fix
```

---

# 20. Do Not Proceed Beyond Sprint 1

Do not implement Sprint 2 or later in this task.

Do not implement:

```text
RFC-1002
RFC-1003
RFC-1004
RFC-1005
RFC-1006
RFC-1007
RFC-1008
RFC-1009
RFC-1011
RFC-1012
```

unless explicitly requested in a later task.

This task is Sprint 1 only.
