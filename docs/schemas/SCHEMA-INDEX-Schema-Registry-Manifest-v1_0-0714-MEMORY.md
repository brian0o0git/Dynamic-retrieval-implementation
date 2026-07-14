# SCHEMA-INDEX Schema Registry Manifest

```text
Document Type: Schema Registry Manifest
Schema ID: SCHEMA-INDEX
Name: Schema Registry Manifest
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Schema Registry / Data Contract Index
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0
  - CONST-INDEX Constitution Registry Manifest v2.1

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 登錄所有 SCHEMA-01 ~ SCHEMA-08 的正式版本
  - 固定 Schema 讀取順序與依賴關係
  - 固定 Codebook / Constitution / Schema 三層權責分離
  - 固定 Log / Episode / Pattern / Impression / Retrieval / Learning / Prediction 的資料邊界
  - 固定 external_transition / basin_route_evidence / observed_atomic_route / transition_validation 的跨 Schema 語意
  - 作為後續 RFC / Prompt / Codex implementation 的 Schema registry authority
```

---

## 1. SCHEMA-INDEX 是什麼？

SCHEMA-INDEX 是 0714-MEMORY 專案的 Schema 登錄清單。

它負責回答：

```text
目前有哪些 Schema？
每份 Schema 的版本是什麼？
每份 Schema 依賴哪些 Constitution / Codebook / Schema？
實作時應該按照什麼順序讀取？
哪些欄位語意不能混用？
```

SCHEMA-INDEX 不負責定義完整資料欄位。  
完整欄位應回到各 Schema 文件。

---

## 2. Authority Boundary

SCHEMA-INDEX 的權責是：

```text
Schema registry
Schema dependency map
Schema read order
Cross-schema terminology registry
Validation checklist index
```

SCHEMA-INDEX 不是：

```text
Codebook
Constitution
Runtime logic
Implementation RFC
Codex Prompt
```

---

## 3. Three-Layer Governance

本專案固定三層治理：

```text
Codebook = 固定查表 / 命名空間 / code mapping
Constitution = 規則 / 禁止事項 / 邊界
Schema = 資料欄位 / object contract / validation contract
```

任何 Schema 都不得繞過 Constitution。

任何 Schema 欄位若引用 code，必須回到對應 Codebook。

---

## 4. Active Codebook Registry Dependency

SCHEMA-INDEX v1.0 對應以下 Codebook 版本：

| Codebook | Version | Role |
|---|---:|---|
| CB-INDEX Codebook Registry Manifest | v2.2 | Codebook registry authority |
| CB-01 External Bagua 8 Codebook | v2.0 | external_bagua / Bagua bits authority |
| CB-02 Internal Sixiang 4 Codebook | v2.0 | internal_sixiang / Sixiang bits authority |
| CB-03 Bagua Position Internal Mode Codebook | v2.0 | Bagua + position -> internal mode authority |
| CB-04 Route Candidate / Cycle Path Codebook | v2.2 | basin_route_evidence / route_path auxiliary authority |
| CB-05 LogCode64 Codebook | v2.0 | LogCode64 lookup authority |
| CB-06 EpisodeCode64 Codebook | v2.0 | EpisodeCode64 lookup authority |
| CB-07 SemanticHexagram64 Codebook | v2.0 | Semantic meaning reference authority |

---

## 5. Active Constitution Registry Dependency

SCHEMA-INDEX v1.0 對應以下 Constitution 版本：

| Constitution | Version | Role |
|---|---:|---|
| CONST-01 VET-C Memory Core Constitution | v2.0 | Memory core constitution |
| CONST-02 Log-Episode Boundary Constitution | v2.2 | Log / Episode boundary and transition evidence boundary |
| CONST-03 Pattern-Impression Constitution | v2.2 | Pattern / Impression formation boundary |
| CONST-04 Retrieval Constitution | v2.1 | Retrieval read-only boundary |
| CONST-05 Learning-Mutation Constitution | v2.1 | Learning Gate / Mutation boundary |
| CONST-06 Prediction-Simulation Constitution | v2.1 | Prediction / Simulation hypothetical boundary |
| CONST-INDEX Constitution Registry Manifest | v2.1 | Constitution registry authority |

---

## 6. Active Schema Registry

| Schema | Version | Object Type | File |
|---|---:|---|---|
| SCHEMA-01 | v1.0 | RegimeObservation | `SCHEMA-01-RegimeObservation-Schema-v1_0-0714-MEMORY.md` |
| SCHEMA-02 | v1.0 | LogInstance | `SCHEMA-02-LogInstance-Schema-v1_0-0714-MEMORY.md` |
| SCHEMA-03 | v1.0 | EpisodeInstance | `SCHEMA-03-EpisodeInstance-Schema-v1_0-0714-MEMORY.md` |
| SCHEMA-04 | v1.0 | Pattern | `SCHEMA-04-Pattern-Schema-v1_0-0714-MEMORY.md` |
| SCHEMA-05 | v1.0 | Impression | `SCHEMA-05-Impression-Schema-v1_0-0714-MEMORY.md` |
| SCHEMA-06 | v1.0 | RetrievalQuery / RetrievalResult / RetrievalTrace | `SCHEMA-06-Retrieval-Query-Result-Trace-Schema-v1_0-0714-MEMORY.md` |
| SCHEMA-07 | v1.0 | LearningCandidate / MutationRecord / AuditRecord | `SCHEMA-07-LearningCandidate-MutationRecord-AuditRecord-Schema-v1_0-0714-MEMORY.md` |
| SCHEMA-08 | v1.0 | PredictionCandidate / SimulationTrace / PredictionErrorRecord | `SCHEMA-08-PredictionCandidate-SimulationTrace-PredictionErrorRecord-Schema-v1_0-0714-MEMORY.md` |
| SCHEMA-INDEX | v1.0 | Schema Registry Manifest | `SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md` |

---

## 7. Required Read Order

實作前建議讀取順序：

```text
1. CB-INDEX v2.2
2. CONST-INDEX v2.1
3. CONST-01 v2.0
4. CONST-02 v2.2
5. CONST-03 v2.2
6. CONST-04 v2.1
7. CONST-05 v2.1
8. CONST-06 v2.1
9. SCHEMA-INDEX v1.0
10. SCHEMA-01 v1.0
11. SCHEMA-02 v1.0
12. SCHEMA-03 v1.0
13. SCHEMA-04 v1.0
14. SCHEMA-05 v1.0
15. SCHEMA-06 v1.0
16. SCHEMA-07 v1.0
17. SCHEMA-08 v1.0
```

若只實作某個模組，仍須至少讀取：

```text
CB-INDEX
CONST-INDEX
對應 Constitution
對應 Schema
SCHEMA-INDEX
```

---

## 8. Schema Dependency Map

### 8.1 SCHEMA-01 RegimeObservation

```yaml
SCHEMA-01:
  object_type: RegimeObservation
  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-01 v2.0
      - CB-02 v2.0
```

SCHEMA-01 是單點觀測資料。  
它不得包含 Log / Episode 欄位。

---

### 8.2 SCHEMA-02 LogInstance

```yaml
SCHEMA-02:
  object_type: LogInstance
  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-01 v2.0
      - CB-03 v2.0
      - CB-04 v2.2
      - CB-05 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-01 v1.0
```

SCHEMA-02 是 Log occurrence。  
它不是 LogCode type。

固定核心欄位：

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
```

---

### 8.3 SCHEMA-03 EpisodeInstance

```yaml
SCHEMA-03:
  object_type: EpisodeInstance
  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-03 v2.2
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-01 v2.0
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-02 v1.0
```

SCHEMA-03 是 ordered LogSequence。  
EpisodeCode64 是摘要，不得取代 LogSequence。

---

### 8.4 SCHEMA-04 Pattern

```yaml
SCHEMA-04:
  object_type: Pattern
  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-03 v2.2
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-03 v1.0
```

SCHEMA-04 是多個 finalized Episode 的 recurring structure。  
Pattern signature 是摘要，不得取代 source_episode_refs。

---

### 8.5 SCHEMA-05 Impression

```yaml
SCHEMA-05:
  object_type: Impression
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
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-04 v1.0
```

SCHEMA-05 是多個 approved Pattern 收斂出的長期抽象。  
Impression signature 是長期抽象，不得取代 source_pattern_refs。

---

### 8.6 SCHEMA-06 Retrieval

```yaml
SCHEMA-06:
  object_types:
    - RetrievalQuery
    - RetrievalResult
    - RetrievalTrace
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
```

SCHEMA-06 是 read-only 檢索資料契約。  
RetrievalResult 不得直接修改 Memory。

---

### 8.7 SCHEMA-07 Learning / Mutation

```yaml
SCHEMA-07:
  object_types:
    - LearningCandidate
    - MutationRecord
    - AuditRecord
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
```

SCHEMA-07 是正式 Memory mutation governance。  
MutationRecord 必須由 approved LearningCandidate 產生。

---

### 8.8 SCHEMA-08 Prediction / Simulation

```yaml
SCHEMA-08:
  object_types:
    - PredictionCandidate
    - SimulationTrace
    - PredictionErrorRecord
  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-03 v2.2
      - CONST-04 v2.1
      - CONST-05 v2.1
      - CONST-06 v2.1
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-04 v2.2
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-01 v1.0
      - SCHEMA-02 v1.0
      - SCHEMA-03 v1.0
      - SCHEMA-04 v1.0
      - SCHEMA-05 v1.0
      - SCHEMA-06 v1.0
      - SCHEMA-07 v1.0
```

SCHEMA-08 是 hypothetical prediction / simulation data contract。  
PredictionErrorRecord 只能產生 LearningCandidate，不得直接產生 MutationRecord。

---

## 9. Cross-Schema Terminology Registry

### 9.1 RegimeObservation

```text
RegimeObservation = 單點五行 / 八卦觀測
```

不得等同於：

```text
LogInstance
EpisodeInstance
```

---

### 9.2 LogInstance

```text
LogInstance = lower_bagua -> upper_bagua 的實際 occurrence
```

不得等同於：

```text
LogCode64
```

---

### 9.3 LogCode64

```text
LogCode64 = CB-05 中 lower_bagua + upper_bagua 的 type code
```

例如：

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
```

---

### 9.4 EpisodeInstance

```text
EpisodeInstance = ordered LogSequence
```

不得等同於：

```text
EpisodeCode64
```

---

### 9.5 EpisodeCode64

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

例如：

```text
坎 -> 乾 = EP-17
```

EpisodeCode64 是 lossy summary，不得取代 LogSequence。

---

### 9.6 Pattern

```text
Pattern = 多個 finalized EpisodeInstance 的 recurring structure
```

Pattern signature 是摘要，不得取代 source_episode_refs。

---

### 9.7 Impression

```text
Impression = 多個 approved Pattern 收斂出的長期抽象記憶
```

Impression signature 是抽象，不得取代 source_pattern_refs。

---

### 9.8 Retrieval

```text
Retrieval = read-only memory access
```

Retrieval 可以產生 LearningCandidate reference，但不得直接產生 MutationRecord。

---

### 9.9 Learning / Mutation

```text
LearningCandidate = 可能要改的提案
MutationRecord = 正式改了什麼的紀錄
AuditRecord = 為什麼改、誰批准、何時改、能否回滾的紀錄
```

MutationRecord 必須來自 approved LearningCandidate。

---

### 9.10 Prediction / Simulation

```text
PredictionCandidate = 預測候選
SimulationTrace = 模擬過程
PredictionErrorRecord = 預測與實際觀測的誤差紀錄
```

Prediction / Simulation 是 hypothetical，不得直接寫入 finalized Memory。

---

## 10. Transition Evidence Terminology Registry

自 CONST-02 v2.2 起，所有 Schema 必須遵守以下術語分離。

### 10.1 external_transition

```text
external_transition =
LogCode64 pair 的 lower_bagua external state -> upper_bagua external state
```

例如：

```text
坎 -> 巽
缺水過火缺木 -> 過水過火缺木
changed_axes = [水]
```

---

### 10.2 basin_route_evidence

```text
basin_route_evidence =
CB-04 route_path 作為 Bagua + Internal Mode 的 basin internal route evidence
```

例如：

```text
坎 + 防守
缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

---

### 10.3 observed_atomic_route

```text
observed_atomic_route =
實際觀測或除錯記錄到的 Atomic Five-Element State 序列
```

它可以用 CB-04 v2.2 檢查 legality，但不得直接決定 boundary。

---

### 10.4 transition_validation

```text
transition_validation =
LogInstance 對 external_transition / basin_route_evidence / observed_atomic_route 的檢查結果
```

其中固定：

```text
route_evidence_is_boundary_decider = false
semantic_hexagram_is_boundary_decider = false
micro_cycle_is_boundary_decider = false
```

---

### 10.5 Cross-Schema Forbidden Mixing

所有 Schema 都必須遵守：

```text
external_transition != basin_route_evidence
basin_route_evidence != observed_atomic_route
observed_atomic_route != Log boundary
CB-04 route_path != Log pair external_transition
```

尤其禁止：

```text
坎 + 防守 route_path
=
坎 -> 巽 external_transition
```

---

## 11. Memory Pipeline Schema Map

### 11.1 Observation to Log

```text
SCHEMA-01 RegimeObservation
  -> SCHEMA-02 LogInstance candidate
    -> finalized LogInstance
```

單一 RegimeObservation 不得直接建立 finalized LogInstance。

---

### 11.2 Log to Episode

```text
SCHEMA-02 finalized LogInstance
  -> SCHEMA-03 EpisodeInstance
```

Episode 必須保存 ordered LogSequence。

---

### 11.3 Episode to Pattern

```text
SCHEMA-03 finalized EpisodeInstance
  -> SCHEMA-04 PatternCandidate
    -> SCHEMA-04 approved Pattern
```

Pattern 必須保留 source_episode_refs。

---

### 11.4 Pattern to Impression

```text
SCHEMA-04 approved Pattern
  -> SCHEMA-05 ImpressionCandidate
    -> SCHEMA-05 approved / consolidated Impression
```

Impression 必須保留 source_pattern_refs。

---

### 11.5 Retrieval

```text
SCHEMA-06 RetrievalQuery
  -> SCHEMA-06 RetrievalResult
    -> SCHEMA-06 RetrievalTrace
```

若發現新規律：

```text
RetrievalResult
  -> SCHEMA-07 LearningCandidate
```

不得直接 mutation。

---

### 11.6 Learning / Mutation

```text
SCHEMA-07 LearningCandidate
  -> Learning Gate
    -> SCHEMA-07 MutationRecord
      -> SCHEMA-07 AuditRecord
```

---

### 11.7 Prediction / Simulation

```text
SCHEMA-08 PredictionCandidate / SimulationTrace
  -> actual observation
    -> SCHEMA-08 PredictionErrorRecord
      -> SCHEMA-07 LearningCandidate
        -> Learning Gate
          -> MutationRecord
```

PredictionErrorRecord 不得直接產生 MutationRecord。

---

## 12. Canonical Example Registry

本 Schema 系列固定使用下列 canonical example 作為跨文件一致性檢查：

```text
Meta-Regime path:
  坎 -> 巽 -> 乾

External state path:
  缺水過火缺木 -> 過水過火缺木 -> 過水過火過木

LogSequence:
  坎 -> 巽 = LOG-21
  巽 -> 乾 = LOG-33

EpisodeCode:
  坎 -> 乾 = EP-17
```

其中：

```text
LOG-21 = 坎巽
LOG-33 = 巽乾
EP-17 = 坎乾
```

禁止使用錯誤代碼：

```text
巽乾 != LOG-37
```

---

## 13. Code Namespace Registry

| Namespace | Meaning | Source |
|---|---|---|
| RO-* | RegimeObservation instance | SCHEMA-01 |
| LOGI-* | LogInstance occurrence | SCHEMA-02 |
| LOG-* | LogCode64 type | CB-05 |
| EPI-* | EpisodeInstance occurrence | SCHEMA-03 |
| EP-* | EpisodeCode64 type | CB-06 |
| PAT-* | Pattern instance | SCHEMA-04 |
| IMP-* | Impression instance | SCHEMA-05 |
| RQ-* | RetrievalQuery | SCHEMA-06 |
| RR-* | RetrievalResult | SCHEMA-06 |
| RT-* | RetrievalTrace | SCHEMA-06 |
| LC-* | LearningCandidate | SCHEMA-07 |
| MUT-* | MutationRecord | SCHEMA-07 |
| AUD-* | AuditRecord | SCHEMA-07 |
| PC-* | PredictionCandidate | SCHEMA-08 |
| ST-* | SimulationTrace | SCHEMA-08 |
| PE-* | PredictionErrorRecord | SCHEMA-08 |
| SEMHEX-* | SemanticHexagram64 reference | CB-07 |

---

## 14. Global Forbidden Behavior Registry

所有 Schema 共同禁止：

```text
1. Runtime 繞過 Constitution。
2. Schema 自行創造 codebook mapping。
3. 使用 EpisodeCode64 取代 LogSequence。
4. 使用 SemanticHexagram 取代 evidence。
5. 使用 CB-04 route_path 取代 Log pair external_transition。
6. 使用 RetrievalResult 直接修改 Memory。
7. 使用 PredictionErrorRecord 直接修改 Memory。
8. 沒有 approved LearningCandidate 就產生 MutationRecord。
9. 無 AuditRecord 地套用 Memory mutation。
10. 無痕修改 finalized / approved / consolidated object。
11. 使用 transition_path 作為正式欄位名稱。
12. 把 candidate / pending object 偽裝成 finalized / approved / consolidated object。
```

---

## 15. State Vocabulary Registry

### 15.1 RegimeObservation

```text
raw
encoded
validated
rejected
anomalous
```

RegimeObservation 不使用 finalized。

---

### 15.2 LogInstance / EpisodeInstance

```text
candidate
pending
finalized
rejected
anomalous
deprecated
superseded
```

finalized 只屬於 Log / Episode 層級。

---

### 15.3 Pattern

```text
candidate
approved
rejected
anomalous
deprecated
superseded
needs_revalidation
```

Pattern 使用 approved，不使用 finalized。

---

### 15.4 Impression

```text
candidate
approved
consolidated
rejected
anomalous
deprecated
superseded
needs_revalidation
```

Impression 使用 consolidated 表示長期抽象已建立。

---

### 15.5 Retrieval

```text
created
normalized
executed
completed
failed
anomalous
```

Retrieval 不得有 mutation state。

---

### 15.6 Learning / Mutation

LearningCandidate:

```text
proposed
under_review
approved
rejected
deferred
anomalous
superseded
```

MutationRecord:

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

### 15.7 Prediction / Simulation

PredictionCandidate:

```text
created
simulated
awaiting_observation
matched
mismatched
expired
rejected
anomalous
```

SimulationTrace:

```text
created
running
completed
failed
anomalous
discarded
```

PredictionErrorRecord:

```text
created
evaluated
learning_candidate_created
ignored
resolved
anomalous
```

---

## 16. Minimal Implementation Checklist

實作任一 Schema 前，必須確認：

```text
1. 已讀 CB-INDEX v2.2。
2. 已讀 CONST-INDEX v2.1。
3. 已讀目標 Schema 對應的 Constitution。
4. 已讀 SCHEMA-INDEX v1.0。
5. 已讀目標 Schema。
6. 若目標 Schema 依賴其他 Schema，已讀被依賴 Schema。
7. Code namespace 沒有混用。
8. external_transition / basin_route_evidence / observed_atomic_route / transition_validation 沒有混用。
9. Retrieval / Prediction / Simulation 沒有直接 mutation。
10. MutationRecord 必須有 approved LearningCandidate。
11. AuditRecord 必須 append-only。
```

---

## 17. Machine-Readable Schema Registry Summary

```yaml
SCHEMA-INDEX:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  authority_level: schema_registry_manifest

  active_codebook_registry:
    CB-INDEX: v2.2
    CB-01: v2.0
    CB-02: v2.0
    CB-03: v2.0
    CB-04: v2.2
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0

  active_constitution_registry:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-03: v2.2
    CONST-04: v2.1
    CONST-05: v2.1
    CONST-06: v2.1
    CONST-INDEX: v2.1

  active_schema_registry:
    SCHEMA-01: v1.0
    SCHEMA-02: v1.0
    SCHEMA-03: v1.0
    SCHEMA-04: v1.0
    SCHEMA-05: v1.0
    SCHEMA-06: v1.0
    SCHEMA-07: v1.0
    SCHEMA-08: v1.0
    SCHEMA-INDEX: v1.0

  canonical_example:
    log_sequence:
      - LOG-21 坎巽
      - LOG-33 巽乾
    episode_code:
      - EP-17 坎乾

  global_immutable_rules:
    - codebook_is_lookup_authority
    - constitution_is_rule_authority
    - schema_is_data_contract_authority
    - external_transition_must_be_separated_from_basin_route_evidence
    - cb04_route_path_must_not_be_treated_as_log_pair_external_transition
    - episodecode_must_not_replace_logsequence
    - semantic_hexagram_is_meaning_reference_only
    - retrieval_is_read_only
    - prediction_and_simulation_are_hypothetical
    - mutation_requires_approved_learning_candidate
    - audit_record_is_append_only
```

---

## 18. Quick Check

SCHEMA-INDEX 是：

```text
Schema 登錄表
Schema 讀取順序表
Schema 依賴關係表
跨 Schema 術語邊界表
```

不是：

```text
Codebook
Constitution
Runtime implementation
Prompt
```

目前 Schema 系列完整版本：

```text
SCHEMA-01 v1.0 RegimeObservation
SCHEMA-02 v1.0 LogInstance
SCHEMA-03 v1.0 EpisodeInstance
SCHEMA-04 v1.0 Pattern
SCHEMA-05 v1.0 Impression
SCHEMA-06 v1.0 Retrieval Query / Result / Trace
SCHEMA-07 v1.0 LearningCandidate / MutationRecord / AuditRecord
SCHEMA-08 v1.0 PredictionCandidate / SimulationTrace / PredictionErrorRecord
SCHEMA-INDEX v1.0 Schema Registry Manifest
```

後續 RFC / Prompt / Codex implementation 應以本 SCHEMA-INDEX 作為 Schema registry authority。
