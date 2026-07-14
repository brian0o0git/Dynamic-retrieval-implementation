# RFC-1001 Repository Architecture & Registry Loading

```text
Document Type: RFC / Implementation Blueprint
RFC ID: RFC-1001
Name: Repository Architecture & Registry Loading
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

RFC-1001 固定第一版專案資料夾結構、C 槽路徑、registry loading 行為與 uv 測試方式。

核心目標：

```text
路徑正確
資料夾正確
registry 正確
uv run pytest 正確
```

---

## 2. Repository Root

本專案 repository root 固定為：

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

禁止使用舊路徑：

```text
D:\Users\a5201\Desktop\0714-MEMORY
```

允許透過環境變數覆蓋：

```text
MEMORY_REPO_ROOT
```

若 `MEMORY_REPO_ROOT` 不存在，使用 C 槽預設路徑。

---

## 3. Required Folder Structure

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

---

## 4. Documentation Placement

### 4.1 Codebooks

```text
docs\codebooks
```

Active files 必須包含：

```text
CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md
CB-01-External-Bagua-8-Codebook-v2_0-0714-MEMORY.md
CB-02-Internal-Sixiang-4-Codebook-v2_0-0714-MEMORY.md
CB-03-Bagua-Position-Internal-Mode-Codebook-v2_0-0714-MEMORY.md
CB-04-Route-Candidate-Cycle-Path-Codebook-v2_2-0714-MEMORY.md
CB-05-LogCode64-Codebook-v2_0-0714-MEMORY.md
CB-06-EpisodeCode64-Codebook-v2_0-0714-MEMORY.md
CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md
```

### 4.2 Constitutions

```text
docs\constitution
```

Active files 必須包含 CONST-01 ~ CONST-06 與 CONST-INDEX 的現行版本。

### 4.3 Schemas

```text
docs\schemas
```

Active files 必須包含 SCHEMA-01 ~ SCHEMA-08 與 SCHEMA-INDEX v1.0。

### 4.4 RFCs

```text
docs\rfc
```

Sprint 1 必須包含：

```text
RFC-1000-System-Architecture-Blueprint-v1_0-0714-MEMORY.md
RFC-1001-Repository-Architecture-Registry-Loading-v1_0-0714-MEMORY.md
RFC-1010-Validation-Engine-Test-Strategy-v1_0-0714-MEMORY.md
RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

---

## 5. Environment Requirement

本專案指定 uv。

安裝依賴：

```bash
uv sync
```

正式測試：

```bash
uv run pytest
```

指定測試：

```bash
uv run pytest tests/test_project_paths.py
uv run pytest tests/test_registry_loader.py
uv run pytest tests/test_codebook_lookup.py
uv run pytest tests/test_global_invariants.py
```

---

## 6. pyproject.toml Minimum

建議最低設定：

```toml
[project]
name = "memory-system"
version = "0.1.0"
requires-python = ">=3.11"

[dependency-groups]
dev = [
    "pytest>=8.0.0"
]

[tool.pytest.ini_options]
testpaths = ["tests"]
pythonpath = ["src"]
```

---

## 7. Registry Loader Responsibilities

Registry Loader 第一版必須：

```text
1. Resolve repository root
2. Resolve docs/codebooks
3. Resolve docs/constitution
4. Resolve docs/schemas
5. Resolve docs/rfc
6. Load CB-INDEX
7. Load CONST-INDEX
8. Load SCHEMA-INDEX
9. Load RFC-INDEX
10. Validate required files exist
11. Validate required version strings exist
12. Return RegistryManifest
```

第一版不要求完整解析 Markdown 表格，但必須支援 basic file and version validation。

---

## 8. Registry Read Order

啟動固定讀取順序：

```text
1. CB-INDEX v2.2
2. CONST-INDEX v2.1
3. SCHEMA-INDEX v1.0
4. RFC-INDEX v1.0
```

後續模組依需求再讀取具體文件。

---

## 9. Registry Manifest Output

建議輸出：

```yaml
RegistryManifest:
  repository_root: string
  codebook_registry:
    index_file: string
    active_versions: map
    files: map
  constitution_registry:
    index_file: string
    active_versions: map
    files: map
  schema_registry:
    index_file: string
    active_versions: map
    files: map
  rfc_registry:
    index_file: string
    active_versions: map
    files: map
  validation:
    missing_files: list[string]
    version_mismatches: list[string]
    forbidden_path_detected: boolean
    status: valid | invalid | partial
```

---

## 10. Path Constants

建議定義：

```python
DEFAULT_REPO_ROOT = r"C:\Users\a5201\Desktop\0714-MEMORY"
DOCS_DIR = "docs"
CODEBOOKS_DIR = "codebooks"
CONSTITUTION_DIR = "constitution"
SCHEMAS_DIR = "schemas"
RFC_DIR = "rfc"
PROMPTS_DIR = "prompts"
```

禁止在 active config 中保留 D 槽路徑。

---

## 11. Required Tests

Sprint 1 至少建立：

```text
tests/test_project_paths.py
tests/test_registry_loader.py
tests/test_codebook_lookup.py
tests/test_global_invariants.py
tests/test_validation_engine.py
```

### test_project_paths.py

必須檢查：

```text
1. default root 是 C:\Users\a5201\Desktop\0714-MEMORY
2. active config 不包含 D:\Users\a5201\Desktop\0714-MEMORY
3. docs/codebooks path 正確
4. docs/constitution path 正確
5. docs/schemas path 正確
6. docs/rfc path 正確
```

### test_registry_loader.py

必須檢查：

```text
CB-INDEX exists
CONST-INDEX exists
SCHEMA-INDEX exists
RFC-INDEX exists
registry loader returns manifest
missing files can be reported
```

---

## 12. Reserved Folder

```text
src\memory_system\reserved
```

用於未來：

```text
prediction
simulation
dreamer
rssm
```

Sprint 1 不得要求這些模型存在。

---

## 13. Codex Scope

Codex 實作 RFC-1001 時只做：

```text
repository skeleton
path configuration
registry loader
basic tests
```

不得做 Log Builder、Episode Builder、Pattern Builder、Retrieval Engine 或 Prediction model。

---

## 14. Acceptance Criteria

```text
1. C 槽 root 正確
2. docs/codebooks、docs/constitution、docs/schemas、docs/rfc 存在
3. src/memory_system package 存在
4. tests 存在
5. Registry Loader 可以讀取四個 registry index
6. uv run pytest 可執行
7. 測試禁止舊 D 槽路徑
8. Prediction / Simulation 僅 reserved
```
