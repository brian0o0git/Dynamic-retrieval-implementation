# CONST-INDEX Constitution Registry Manifest

```text
Document Type: Constitution Registry Manifest
Document ID: CONST-INDEX
Name: Constitution Index / Registry Manifest
Version: v2.1
Status: Draft for Constitution Regeneration
Supersedes:
  - CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
Document Type Note:
  - CONST-INDEX 是憲法索引 / 登錄表，不是核心憲法本體
  - CONST-INDEX 不新增新的憲法規則，只登錄、排序、檢查 CONST-01 ~ CONST-06

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\constitution

Primary Purpose:
  - 統一登錄 0714-MEMORY 目前採用的 Memory Constitution
  - 固定憲法讀取順序與依賴關係
  - 協助 GPT / Gemini / Codex 快速確認目前哪些 Constitution 是權威版本
  - 避免 Codebook / Constitution / Schema / Blueprint / Prompt 的責任邊界混淆
  - 固定 Memory-Core、Log-Episode、Pattern-Impression、Retrieval、Learning-Mutation、Prediction-Simulation 的憲法分工
```

---

## 0.1 Change Log from v2.0 to v2.1

| Change | Description |
|---|---|
| Updated Codebook registry dependency | CB-INDEX 更新為 v2.2，CB-04 更新為 v2.2 |
| Updated CONST-02 | CONST-02 更新為 v2.2，修正 transition evidence 邊界 |
| Updated downstream constitutions | CONST-03 v2.2、CONST-04 v2.1、CONST-05 v2.1、CONST-06 v2.1 |
| Clarified Log evidence terminology | 憲法索引登錄 `external_transition`、`basin_route_evidence`、`observed_atomic_route` 的分工 |
| Preserved constitution hierarchy | CONST-01 仍為母憲法，子憲法負責具體邊界 |

---

## 1. CONST-INDEX 是什麼？

CONST-INDEX 是 Constitution Registry Manifest。

它的角色是：

```text
登錄目前有效的 Constitution
說明每份 Constitution 的用途
固定讀取順序
標示依賴關係
標示責任邊界
標示哪些內容不屬於 Constitution
```

CONST-INDEX 不是新的憲法本體。

它不定義：

```text
Log boundary 詳細規則
Episode boundary 詳細規則
Pattern promotion 規則
Retrieval read-only 規則
Learning Gate 規則
Prediction hypothetical 規則
```

這些內容都由 CONST-01 ~ CONST-06 各自負責。

---

## 2. Active Constitution Set

0714-MEMORY 目前採用 6 份正式憲法與 1 份憲法索引。

| Constitution ID | Name | Version | Authority Level | Role |
|---|---|---|---|---|
| CONST-01 | VET-C Memory Core Constitution | v2.0 | Parent Constitution | Memory 系統最高核心規則 |
| CONST-02 | Log-Episode Boundary Constitution | v2.2 | Child Constitution | Log / Episode 邊界與 finalized 語意 |
| CONST-03 | Pattern-Impression Constitution | v2.2 | Child Constitution | Pattern / Impression 成立與追溯規則 |
| CONST-04 | Retrieval Constitution | v2.1 | Child Constitution | Retrieval read-only 與檢索邊界 |
| CONST-05 | Learning-Mutation Constitution | v2.1 | Child Constitution | Learning Gate 與 Memory mutation |
| CONST-06 | Prediction-Simulation Constitution | v2.1 | Child Constitution | Prediction / Simulation hypothetical 邊界 |
| CONST-INDEX | Constitution Registry Manifest | v2.1 | Registry Manifest | 憲法索引與讀取順序 |

---

## 3. Canonical Read Order

建議讀取順序：

```text
CB-INDEX
CONST-01
CONST-02
CONST-03
CONST-04
CONST-05
CONST-06
CONST-INDEX
```

其中：

```text
CB-INDEX 必須先讀，因為所有 Constitution 都會引用 Codebook 權威版本。
CONST-01 是母憲法，必須先於所有子憲法。
CONST-02 定義 finalized Log / finalized Episode，CONST-03 依賴它。
CONST-03 定義 Pattern / Impression，CONST-04 / CONST-05 會引用它。
CONST-04 定義 Retrieval read-only，CONST-05 依賴它的 handoff 規則。
CONST-05 定義 Learning Gate，CONST-06 依賴它的 mutation handoff。
CONST-06 定義 Prediction / Simulation hypothetical 邊界。
CONST-INDEX 最後用於總檢查。
```

---

## 4. Dependency Graph

```text
CB-INDEX v2.2
 └─> CONST-01 Memory Core v2.0
      ├─> CONST-02 Log-Episode Boundary v2.2
      │    └─> CONST-03 Pattern-Impression v2.2
      │         ├─> CONST-04 Retrieval v2.1
      │         └─> CONST-05 Learning-Mutation v2.1
      │              └─> CONST-06 Prediction-Simulation v2.1
      ├─> CONST-04 Retrieval v2.1
      ├─> CONST-05 Learning-Mutation v2.1
      └─> CONST-06 Prediction-Simulation v2.1
```

更精準的依賴：

```text
CONST-01 depends on CB-INDEX v2.2

CONST-02 depends on:
  - CONST-01
  - CB-01 / CB-03 / CB-04 / CB-05 / CB-06 / CB-07

CONST-03 depends on:
  - CONST-01
  - CONST-02
  - CB-05 / CB-06 / CB-07

CONST-04 depends on:
  - CONST-01
  - CONST-02
  - CONST-03
  - CB-04 / CB-05 / CB-06 / CB-07

CONST-05 depends on:
  - CONST-01
  - CONST-02
  - CONST-03
  - CONST-04
  - CB-04 / CB-05 / CB-06 / CB-07

CONST-06 depends on:
  - CONST-01
  - CONST-02
  - CONST-03
  - CONST-04
  - CONST-05
  - CB-04 / CB-05 / CB-06 / CB-07
```

---

## 5. Registered Files

建議實際檔名如下：

| Constitution ID | Filename |
|---|---|
| CONST-01 | CONST-01-VETC-Memory-Core-Constitution-v2_0-0714-MEMORY.md |
| CONST-02 | CONST-02-Log-Episode-Boundary-Constitution-v2_2-0714-MEMORY.md |
| CONST-03 | CONST-03-Pattern-Impression-Constitution-v2_2-0714-MEMORY.md |
| CONST-04 | CONST-04-Retrieval-Constitution-v2_1-0714-MEMORY.md |
| CONST-05 | CONST-05-Learning-Mutation-Constitution-v2_1-0714-MEMORY.md |
| CONST-06 | CONST-06-Prediction-Simulation-Constitution-v2_1-0714-MEMORY.md |
| CONST-INDEX | CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md |

---

## 6. Responsibility Registry

| Constitution | Responsibility |
|---|---|
| CONST-01 | 定義 Memory 系統核心階層、namespace 分離、read-only / mutation / hypothetical 的最高原則 |
| CONST-02 | 定義 LogInstance / EpisodeInstance 的成立條件、finalized 語意、observed_atomic_route / basin_route_evidence、endpoint evidence、小循環與 self-transition |
| CONST-03 | 定義 Pattern / Impression 如何由 Episode / Pattern 形成，並要求來源追溯與 Learning Gate |
| CONST-04 | 定義 Retrieval read-only、EpisodeCode sequence primary key、pruning 只裁候選、不刪 Memory |
| CONST-05 | 定義 Learning Gate、Memory mutation、audit trail、rollback、count / confidence update |
| CONST-06 | 定義 Prediction / Simulation / Dreamer / RSSM 皆為 hypothetical，不得直接寫入 Memory |
| CONST-INDEX | 登錄憲法、固定版本、固定讀取順序、固定依賴關係 |

---

## 7. Core Constitutional Principles

目前 6 份憲法共同固定以下核心原則：

```text
1. Codebook = read-only lookup authority.
2. Constitution =不可違反規則。
3. Schema = data structure，不得覆蓋 Constitution。
4. Blueprint = process，不得違反 Constitution。
5. Prompt = implementation instruction，不得覆蓋 Constitution。
6. LogInstance = directed edge。
7. EpisodeInstance = LogSequence。
8. EpisodeCode64 = lossy summary，不得取代 LogSequence。
9. Pattern 必須由 finalized Episode 形成。
10. Impression 必須由 Pattern 形成。
11. Retrieval = read-only。
12. Retrieval pruning 不得刪除 Memory。
13. Retrieval hit 不等於 official count update。
14. Learning Gate = 唯一合法 Memory mutation 入口。
15. Prediction / Simulation = hypothetical。
16. PredictionError 可觸發 LearningCandidate，但不得直接改 Memory。
17. Codebook / Constitution 在 runtime 中不可自動修改。
18. 所有 mutation 必須有 source evidence、audit trail、rollback path。
```

---

## 7.1 Transition Evidence Terminology Registry

自 CONST-02 v2.2 起，LogInstance 不再使用單一模糊的 `observed_atomic_route / basin_route_evidence` 表示所有路徑資料。

正式用語如下：

```text
external_transition = LogCode64 pair 的 lower_bagua external state -> upper_bagua external state
basin_route_evidence = CB-04 route_path 作為 Bagua + Internal Mode 的 basin internal route evidence
observed_atomic_route = 實際觀測或除錯記錄到的 Atomic Five-Element State 序列
transition_validation = LogInstance 對上述資料的檢查結果
```

核心禁止規則：

```text
CB-04 route_path 不得被直接視為 Log pair external_transition。
```

---

## 8. Finalized Semantics Registry

CONST-02 v2.2 對 finalized 與 transition evidence boundary 做出正式定義。

```text
finalized = constitutionally accepted for downstream memory use under current evidence
```

也就是：

```text
finalized 代表目前證據下通過憲法檢查，可被下游記憶流程使用。
```

finalized 不代表：

```text
絕對真理
永遠不可修正
永遠不可 deprecated
```

### 8.1 finalized LogInstance

```text
finalized LogInstance = 可進入 EpisodeInstance.log_sequence 的正式 LogInstance
```

至少需要：

```text
lower_bagua confirmed
upper_bagua confirmed
endpoint evidence confirmed
observed_atomic_route / basin_route_evidence checked by CB-04 v2.2
LogCode64 resolved by CB-05
audit state recorded
```

### 8.2 finalized EpisodeInstance

```text
finalized EpisodeInstance = 可作 Retrieval / PatternCandidate 來源的正式 EpisodeInstance
```

至少需要：

```text
all logs finalized
LogSequence continuity checked
EpisodeCode64 resolved by CB-06
full LogSequence preserved
audit state recorded
```

---

## 9. Namespace Registry

憲法層必須維持下列 namespace 分離：

| Namespace | Owner | Meaning |
|---|---|---|
| BG | CB-01 | Bagua node |
| SX | CB-02 | Sixiang / Internal Mode |
| RT | CB-04 | Route Candidate |
| LOG | CB-05 | LogCode64 type |
| EP | CB-06 | EpisodeCode64 type |
| SEMHEX | CB-07 | SemanticHexagram64 meaning |
| CONST | Constitution | 憲法文件 |
| SCHEMA | Schema | 資料結構文件 |
| BP | Blueprint | 流程藍圖 |
| PROMPT | Prompt | 實作指令 |

重要規則：

```text
LOG-21 != EP-21 != SEMHEX-21
```

即使三者都對應同一組 Bagua pair，也不是同一個物件。

---

## 10. Codebook / Constitution Boundary

Constitution 必須引用 Codebook，不得複製完整 Codebook 表。

例如：

```text
LogCode64 必須查 CB-05。
EpisodeCode64 必須查 CB-06。
SemanticHexagram64 必須查 CB-07。
Atomic transition legality 必須查 CB-04。
```

Constitution 不應該重複列：

```text
完整 64 LogCode 表
完整 64 EpisodeCode 表
完整 64 SemanticHexagram 表
完整 route candidate 表
完整 atomic edge 表
```

若 Constitution 需要這些資訊，必須引用 Codebook。

---

## 11. Constitution / Schema Boundary

Constitution 定義規則，不定義完整欄位。

以下內容應放在 Schema：

```text
LogInstance Schema
EpisodeInstance Schema
Pattern Schema
Impression Schema
Retrieval Query Schema
Retrieval Result Schema
Retrieval Trace Schema
LearningCandidate Schema
MutationRecord Schema
AuditRecord Schema
PredictionCandidate Schema
SimulationTrace Schema
PredictionError Schema
```

Schema 不得違反 Constitution。

---

## 12. Constitution / Blueprint Boundary

Constitution 定義不可違反原則，不定義完整流程算法。

以下內容應放在 Blueprint：

```text
Log-Episode Builder Blueprint
Pattern-Impression Builder Blueprint
Retrieval Blueprint
Learning-Mutation Blueprint
Prediction-Simulation Blueprint
Runtime Port Isolation Blueprint
Web Visualization Blueprint
```

Blueprint 不得違反 Constitution。

---

## 13. Constitution / Prompt Boundary

Prompt 只負責給 Codex / Gemini / GPT 的執行或檢查指令。

Prompt 不得：

```text
覆蓋 Constitution
覆蓋 Codebook
改寫 Schema 欄位語意
繞過 Learning Gate
允許 Retrieval 直接寫入 Memory
允許 Prediction 直接寫入 Memory
```

若 Prompt 與 Constitution 衝突，必須以 Constitution 為準。

---

## 14. Old Document Migration Notes

舊版混在 Codebook 中的內容，現在應改放以下文件類型。

| Old Mixed Content | New Classification |
|---|---|
| LogInstance Codebook | LogInstance Schema + CONST-02 |
| EpisodeInstance Codebook | EpisodeInstance Schema + CONST-02 |
| Pattern Codebook | Pattern Schema + CONST-03 |
| Impression Codebook | Impression Schema + CONST-03 |
| Retrieval Codebook | Retrieval Constitution + Retrieval Blueprint |
| Prediction Candidate Codebook | Prediction Schema + CONST-06 |
| Learning Mutation Codebook | Learning-Mutation Constitution + Mutation Blueprint |
| Web Visual State Codebook | Web Visualization Blueprint |
| Error / Command / File Codebook | ErrorCode Catalog + Engineering Constitution / Prompt |

---

## 15. Required Consistency Checks

每次修改 Constitution 後，至少檢查：

```text
1. CONST-01 是否仍是所有子憲法的最高母憲法。
2. CONST-02 是否沒有違反 CONST-01 的 Memory hierarchy。
3. CONST-02 是否仍依賴 CB-04 v2.2 / CB-05 / CB-06。
4. CONST-03 是否引用 CONST-02 v2.2 的 finalized Episode 與 transition evidence boundary 定義。
5. CONST-04 是否維持 Retrieval read-only。
6. CONST-04 是否禁止 pruning 刪除 MemoryTree。
7. CONST-05 是否維持 Learning Gate 唯一 mutation 入口。
8. CONST-05 是否禁止 runtime 修改 Codebook / Constitution。
9. CONST-06 是否維持 Prediction / Simulation hypothetical 邊界。
10. CONST-06 是否禁止 PredictionError 直接修改 Memory。
11. 所有憲法是否都未複製完整 Codebook 表。
12. 所有憲法是否都未定義完整 Schema 欄位。
13. 所有憲法是否都未寫入具體演算法實作細節。
```

---

## 16. Current Version Matrix

| Document | Current Version | Notes |
|---|---|---|
| CB-INDEX | v2.1 | Codebook registry authority |
| CONST-01 | v2.0 | Parent constitution |
| CONST-02 | v2.1 | Updated finalized semantics |
| CONST-03 | v2.1 | Updated finalized Episode source rule |
| CONST-04 | v2.0 | Retrieval read-only |
| CONST-05 | v2.0 | Learning Gate mutation |
| CONST-06 | v2.0 | Prediction / Simulation hypothetical |
| CONST-INDEX | v2.1 | Constitution registry authority |

---

## 17. Placement Contract

所有 Constitution 建議放置於：

```text
D:\Users\a5201\Desktop\0714-MEMORY\docs\constitution
```

Constitution 檔案不應分散到：

```text
docs\codebooks
docs\schemas
docs\blueprints
prompts
runtime
src
```

---

## 18. Machine-Readable Registry

```yaml
CONST-INDEX:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\constitution"
  version: v2.1

  active_constitutions:
    - id: CONST-01
      version: v2.0
      name: VET-C Memory Core Constitution
      filename: CONST-01-VETC-Memory-Core-Constitution-v2_0-0714-MEMORY.md
      authority_level: parent_constitution
      depends_on:
        - CB-INDEX v2.2
      provides:
        - memory_core_hierarchy
        - codebook_constitution_schema_blueprint_prompt_boundary
        - namespace_separation
        - retrieval_read_only_core_rule
        - learning_gate_core_rule
        - prediction_hypothetical_core_rule

    - id: CONST-02
      version: v2.2
      name: Log-Episode Boundary Constitution
      filename: CONST-02-Log-Episode-Boundary-Constitution-v2_2-0714-MEMORY.md
      authority_level: child_constitution
      depends_on:
        - CONST-01 v2.0
        - CB-04 v2.2
        - CB-05 v2.0
        - CB-06 v2.0
        - CB-07 v2.0
      provides:
        - log_boundary_rules
        - episode_boundary_rules
        - finalized_log_semantics
        - finalized_episode_semantics
        - observed_atomic_route / basin_route_evidence_legality_requirement
        - endpoint_evidence_rule
        - micro_cycle_vs_self_transition_rule

    - id: CONST-03
      version: v2.2
      name: Pattern-Impression Constitution
      filename: CONST-03-Pattern-Impression-Constitution-v2_2-0714-MEMORY.md
      authority_level: child_constitution
      depends_on:
        - CONST-01 v2.0
        - CONST-02 v2.2
        - CB-06 v2.0
        - CB-07 v2.0
      provides:
        - pattern_formation_rule
        - impression_formation_rule
        - finalized_episode_source_rule
        - source_traceability_rule
        - pattern_impression_revalidation_rule

    - id: CONST-04
      version: v2.1
      name: Retrieval Constitution
      filename: CONST-04-Retrieval-Constitution-v2_1-0714-MEMORY.md
      authority_level: child_constitution
      depends_on:
        - CONST-01 v2.0
        - CONST-02 v2.2
        - CONST-03 v2.2
        - CB-04 v2.2
        - CB-05 v2.0
        - CB-06 v2.0
        - CB-07 v2.0
      provides:
        - retrieval_read_only_rule
        - episodecode_sequence_primary_key_rule
        - pruning_candidate_only_rule
        - retrieval_hit_not_memory_update_rule
        - retrieval_trace_requirement

    - id: CONST-05
      version: v2.1
      name: Learning-Mutation Constitution
      filename: CONST-05-Learning-Mutation-Constitution-v2_1-0714-MEMORY.md
      authority_level: child_constitution
      depends_on:
        - CONST-01 v2.0
        - CONST-02 v2.2
        - CONST-03 v2.2
        - CONST-04 v2.1
        - CB-INDEX v2.2
      provides:
        - learning_gate_only_mutation_rule
        - mutation_candidate_requirement
        - audit_trail_rule
        - rollback_rule
        - runtime_codebook_constitution_immutability_rule

    - id: CONST-06
      version: v2.1
      name: Prediction-Simulation Constitution
      filename: CONST-06-Prediction-Simulation-Constitution-v2_1-0714-MEMORY.md
      authority_level: child_constitution
      depends_on:
        - CONST-01 v2.0
        - CONST-02 v2.2
        - CONST-03 v2.2
        - CONST-04 v2.1
        - CONST-05 v2.1
        - CB-04 v2.2
        - CB-05 v2.0
        - CB-06 v2.0
        - CB-07 v2.0
      provides:
        - prediction_hypothetical_rule
        - simulation_trace_requirement
        - prediction_error_handoff_rule
        - rssm_state_not_finalized_episode_rule
        - dreamer_rollout_memory_isolation_rule

  canonical_read_order:
    - CB-INDEX
    - CONST-01
    - CONST-02
    - CONST-03
    - CONST-04
    - CONST-05
    - CONST-06
    - CONST-INDEX
```

---

## 19. Quick Check

目前有效 Constitution：

```text
CONST-01 Memory Core v2.0
CONST-02 Log-Episode Boundary v2.2
CONST-03 Pattern-Impression v2.2
CONST-04 Retrieval v2.1
CONST-05 Learning-Mutation v2.1
CONST-06 Prediction-Simulation v2.1
CONST-INDEX v2.1
```

核心分工：

```text
CONST-01 = 母憲法
CONST-02 = Log / Episode 邊界
CONST-03 = Pattern / Impression
CONST-04 = Retrieval
CONST-05 = Learning / Mutation
CONST-06 = Prediction / Simulation
CONST-INDEX = 憲法登錄與讀取順序
```

最重要的總規則：

```text
Codebook 查表。
Constitution 定規則。
Schema 定欄位。
Blueprint 定流程。
Prompt 下指令。
Runtime 不得繞過 Constitution。
```
