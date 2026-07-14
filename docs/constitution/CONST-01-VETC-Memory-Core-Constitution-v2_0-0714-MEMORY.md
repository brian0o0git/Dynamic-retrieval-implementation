# CONST-01 VET-C Memory Core Constitution

```text
Document Type: Constitution
Constitution ID: CONST-01
Name: VET-C Memory Core Constitution
Version: v2.0
Status: Draft for Constitution Regeneration
Authority Level: Core / Parent Constitution

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\constitution

Primary Purpose:
  - 定義 VET-C Memory 系統不可違反的核心記憶規則
  - 固定 Codebook / Constitution / Schema / Blueprint / Prompt 的責任邊界
  - 固定 Log / Episode / Pattern / Impression 的層級關係
  - 固定 LOG / EP / SEMHEX namespace 不可混用
  - 固定 Retrieval / Prediction 不得直接修改 Memory
  - 固定 Learning Gate 是唯一合法 Memory mutation 入口
```

---

## 1. Purpose

CONST-01 是 VET-C Memory 系統的母憲法。

它不負責列出完整 64-code 表，也不負責定義 Python class 欄位。

它只負責定義：

```text
哪些核心概念不可混淆
哪些資料層級不可跳過
哪些動作可以做
哪些動作禁止做
哪些文件是查表權威
哪些規則必須交給子憲法、Schema、Blueprint 處理
```

---

## 2. Authority Boundary

### 2.1 Codebook

Codebook 只負責查表。

例如：

```text
bits -> Bagua
bits -> Sixiang
Bagua + Position -> Internal Mode
Atomic State -> legal incoming / outgoing
Bagua + Internal Mode -> Route Candidate
Bagua pair -> LOG-xx
Bagua pair -> EP-xx
Bagua pair -> SEMHEX-xx
```

Codebook 不得定義 runtime 寫入規則。

---

### 2.2 Constitution

Constitution 負責不可違反規則。

例如：

```text
EpisodeCode 不得取代 LogSequence
SemanticHexagram 不得被當成 LogInstance
Retrieval 不得直接修改 Memory
Prediction 不得直接寫入 Memory
Learning Gate 是唯一合法 Memory mutation 入口
```

---

### 2.3 Schema

Schema 負責資料結構。

例如：

```text
LogInstance 欄位
EpisodeInstance 欄位
Pattern 欄位
Impression 欄位
AuditRecord 欄位
```

Schema 不得改寫 Constitution。

---

### 2.4 Blueprint

Blueprint 負責流程。

例如：

```text
如何從 observation 建立 LogInstance
如何從 LogSequence 建立 EpisodeInstance
如何執行 Retrieval pruning
如何執行 Learning mutation
```

Blueprint 不得違反 Constitution。

---

### 2.5 Prompt

Prompt 負責實作指令。

例如：

```text
Codex 實作 prompt
Gemini inspection prompt
GPT generation prompt
```

Prompt 不得覆蓋 Constitution / Codebook / Schema / Blueprint。

---

## 3. Required Codebook Dependencies

Memory-Core 必須依賴目前有效的 Codebook Registry：

```text
CB-INDEX-Codebook-Registry-Manifest-v2_1-0714-MEMORY.md
```

目前核心 Codebook：

```text
CB-01 External Bagua 8 v2.0
CB-02 Internal Sixiang 4 v2.0
CB-03 Bagua Position Internal Mode v2.0
CB-04 Route Candidate / Cycle Path v2.1
CB-05 LogCode64 v2.0
CB-06 EpisodeCode64 v2.0
CB-07 SemanticHexagram64 v2.0
```

Constitution 不得複製完整 Codebook 表。

Constitution 只能引用 Codebook 的權威查表結果。

---

## 4. Core Memory Hierarchy

VET-C Memory 的核心層級為：

```text
RegimeObservation
  -> LogInstance
    -> EpisodeInstance
      -> Pattern
        -> Impression
```

此層級不可跳過。

禁止：

```text
RegimeObservation 直接變成 Pattern
LogInstance 直接變成 Impression
EpisodeCode 直接取代 EpisodeInstance
SemanticHexagram 直接取代 LogInstance 或 EpisodeInstance
```

---

## 5. Bagua / Meta-Regime Rule

Bagua / Meta-Regime 是節點。

```text
Bagua = node
Meta-Regime = node
```

例如：

```text
坎
巽
乾
```

這些是狀態節點，不是 transition 本身。

---

## 6. LogInstance Core Rule

LogInstance 是有方向的 transition event。

```text
LogInstance = directed edge
```

其最小語意為：

```text
lower_bagua -> upper_bagua
```

例如：

```text
坎 -> 巽
```

此 transition 的 LogCode64 必須查 CB-05：

```text
坎 -> 巽 = LOG-21
```

但：

```text
LOG-21 只是 LogCode type
LogInstance 是實際發生的一筆 Log event
```

兩者不可混淆。

---

## 7. LogCode64 Usage Rule

LogCode64 只能用於標記單一 Log transition type。

```text
LogCode64 = lower_bagua + upper_bagua
```

禁止將多段 LogSequence 壓扁成單一 LogCode。

例如：

```text
坎 -> 巽 -> 乾
```

必須是：

```text
LOG-21 坎巽
LOG-37 巽乾
```

不得直接宣稱整段是：

```text
LOG-17 坎乾
```

除非真的存在一筆獨立 LogInstance：

```text
坎 -> 乾
```

---

## 8. Transition Path Core Rule

LogInstance 可以包含 transition_path。

transition_path 是 Atomic Five-Element State 序列。

例如：

```text
缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

transition_path 的單步合法性必須可由 CB-04 v2.1 的 atomic transition legality table 檢查。

例如：

```text
缺水 -> 缺木
缺水 -> 過火
缺金 -> 缺水
過土 -> 缺水
```

是否合法，必須查 CB-04。

本憲法只規定「必須可檢查」，詳細驗證流程由 CONST-02 與 LogInstance Schema 定義。

---

## 9. Endpoint Evidence Core Rule

沒有 endpoint evidence，不得 finalized upper_bagua。

例如：

```text
candidate transition = 坎 -> 乾
endpoint_confirmed = false
```

此時不得 finalized 為：

```text
LOG-17 坎乾
```

只能保留為 candidate / pending / partial observation。

Endpoint evidence 的詳細欄位與驗證流程由 CONST-02 與 LogInstance Schema 定義。

---

## 10. Intra-Path Micro-Cycle Core Rule

內部五行小循環不自動建立新 Log。

例如：

```text
缺水 -> 過火 -> 過土 -> 缺水
```

這是 transition_path 內部的 micro-cycle motif。

它不是：

```text
坎 -> 坎
```

除非 Log boundary 成立，且 lower_bagua 與 upper_bagua 都被 endpoint evidence 確認為坎，才可以建立 self-transition LogCode。

因此：

```text
intra_path_micro_cycle != self-transition LogCode
```

詳細 micro-cycle 判斷由 CONST-02 定義。

---

## 11. EpisodeInstance Core Rule

EpisodeInstance 是 LogSequence。

```text
EpisodeInstance = ordered LogSequence
```

例如：

```text
LogSequence:
  LOG-21 坎巽
  LOG-37 巽乾
```

EpisodeInstance 必須保留 LogSequence。

不得只留下 EpisodeCode。

---

## 12. EpisodeCode64 Usage Rule

EpisodeCode64 是 Episode 的摘要碼。

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

例如：

```text
LogSequence:
  坎 -> 巽
  巽 -> 乾
```

EpisodeCode64 是：

```text
坎 -> 乾 = EP-17
```

但：

```text
EP-17 不等於完整 EpisodeInstance
EP-17 不可取代 LogSequence
```

EpisodeCode 是 lossy summary，不是完整記憶。

---

## 13. Pattern Core Rule

Pattern 是 Episode sequence 的穩定重複或可辨識結構。

```text
Pattern = Episode sequence / Episode structure
```

Pattern 不得直接從單一 raw observation 生成。

Pattern 必須能追溯來源 Episode。

Pattern 的 promotion / demotion / confidence / frequency 由 CONST-03 定義。

---

## 14. Impression Core Rule

Impression 是 Pattern 層級之上的記憶印象、發生統計或 Pattern tree 收斂結果。

```text
Impression = Pattern occurrence / Pattern tree / high-level memory impression
```

Impression 不得修改原始 Episode。

Impression 必須能追溯來源 Pattern 與 Episode。

Impression 的建立與更新由 CONST-03 與 Learning-Mutation Constitution 定義。

---

## 15. SemanticHexagram Core Rule

SemanticHexagram64 是語意參照層。

```text
SEMHEX-xx = meaning reference
```

它可以用於：

```text
UI 顯示
retrieval explanation
debug
semantic summary
human-readable interpretation
```

它不得被當成：

```text
LogCode64
EpisodeCode64
LogInstance
EpisodeInstance
Pattern
Impression
```

例如：

```text
SEMHEX-21 = 坎巽 的語意
LOG-21 = 坎巽 的 LogCode type
EP-21 = 坎巽 的 EpisodeCode type
```

三者不可混用。

---

## 16. Namespace Separation Rule

以下 namespace 必須保持分離：

```text
BG
SX
RT
LOG
EP
SEMHEX
```

核心規則：

```text
LOG-21 != EP-21 != SEMHEX-21
```

即使三者都對應：

```text
坎巽
```

也不是同一個物件。

---

## 17. Retrieval Core Rule

Retrieval 是 read-only operation。

Retrieval 可以產生：

```text
candidate
ranking
score
explanation
matched Pattern
matched Impression
retrieval trace
```

Retrieval 不得直接執行：

```text
新增 Episode
修改 Pattern
提升 Impression
改寫 MemoryTree
改寫 Codebook
改寫 Constitution
```

Retrieval 若發現新規律，只能提交：

```text
LearningCandidate
MutationCandidate
PatternCandidate
```

是否寫入必須經過 Learning Gate。

詳細 Retrieval 規則由 CONST-04 定義。

---

## 18. Prediction / Simulation Core Rule

Prediction / Simulation / Dreamer rollout 產生的是 hypothetical data。

它不得被標記為真實記憶。

Prediction 可以產生：

```text
PredictionCandidate
HypotheticalEpisode
SimulatedLogSequence
ExpectedOutcome
PredictionError
```

Prediction 不得直接寫入 Memory。

Prediction Error 可以觸發 Learning Gate，但不能繞過 Learning Gate。

詳細規則由 CONST-06 定義。

---

## 19. Learning / Mutation Core Rule

Learning Mode 預設關閉。

Memory mutation 的唯一合法入口是：

```text
Learning Gate
```

任何寫入 Memory 的行為都必須具備：

```text
source evidence
mutation reason
affected target
audit record
rollback possibility
```

禁止：

```text
Retrieval 直接寫入 Memory
Prediction 直接寫入 Memory
Runtime 自動改寫 Codebook
Runtime 自動改寫 Constitution
無 audit trail 的 Pattern / Impression 更新
```

詳細 Learning / Mutation 規則由 CONST-05 定義。

---

## 20. Codebook Immutability Rule

在 runtime 中，Codebook 視為 read-only authority。

禁止 runtime 自動修改：

```text
CB-01
CB-02
CB-03
CB-04
CB-05
CB-06
CB-07
CB-INDEX
```

Codebook 若要修改，必須透過人工版本治理。

例如：

```text
CB-04 v2.0 -> CB-04 v2.1
```

必須留下版本、原因、變更內容與依賴更新。

---

## 21. Constitution Extension Rule

CONST-01 是母憲法。

子憲法不得違反 CONST-01。

預定子憲法：

```text
CONST-02 Log-Episode Boundary Constitution
CONST-03 Pattern-Impression Constitution
CONST-04 Retrieval Constitution
CONST-05 Learning-Mutation Constitution
CONST-06 Prediction-Simulation Constitution
CONST-INDEX Constitution Registry Manifest
```

子憲法可以細化規則，但不得推翻母憲法。

---

## 22. Forbidden Mappings

以下映射禁止成立：

```text
SemanticHexagram = LogInstance
SemanticHexagram = EpisodeInstance
EpisodeCode = EpisodeInstance
LogCode = LogInstance
RouteCandidate = Log boundary
Intra-path micro-cycle = self-transition LogCode
RetrievalResult = MemoryMutation
PredictionCandidate = MemoryFact
```

若系統或實作產生上述映射，必須視為 constitutional violation。

---

## 23. Minimal Validation Requirements

任何 Memory 相關實作至少必須通過下列檢查：

```text
1. 所有 Bagua mapping 必須查 CB-01。
2. 所有 Sixiang mapping 必須查 CB-02。
3. 所有 Bagua + Position -> Internal Mode 必須查 CB-03。
4. 所有 transition_path atomic legality 必須可查 CB-04 v2.1。
5. 所有 LogCode64 必須查 CB-05。
6. 所有 EpisodeCode64 必須查 CB-06。
7. 所有 SemanticHexagram64 必須查 CB-07。
8. LOG / EP / SEMHEX namespace 不可混用。
9. EpisodeInstance 必須保留 LogSequence。
10. Retrieval / Prediction 不得直接修改 Memory。
```

---

## 24. Out of Scope

CONST-01 不處理：

```text
完整 LogInstance Schema
完整 EpisodeInstance Schema
完整 Pattern Schema
完整 Impression Schema
完整 Retrieval Algorithm
完整 Learning Mutation Algorithm
完整 Prediction / Dreamer Algorithm
Web Visualization Layout
Codex Prompt
Python class implementation details
```

這些會由子憲法、Schema、Blueprint、Prompt 處理。

---

## 25. Machine-Readable Constitution Summary

```yaml
CONST-01:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\constitution"
  version: v2.0
  authority_level: core_parent_constitution

  depends_on:
    - CB-INDEX v2.1
    - CB-01 v2.0
    - CB-02 v2.0
    - CB-03 v2.0
    - CB-04 v2.1
    - CB-05 v2.0
    - CB-06 v2.0
    - CB-07 v2.0

  core_hierarchy:
    - RegimeObservation
    - LogInstance
    - EpisodeInstance
    - Pattern
    - Impression

  namespace_separation:
    - BG
    - SX
    - RT
    - LOG
    - EP
    - SEMHEX

  immutable_rules:
    - codebook_is_lookup_only
    - constitution_is_rule_authority
    - schema_is_data_structure
    - blueprint_is_process
    - prompt_is_implementation_instruction
    - log_instance_is_directed_edge
    - episode_instance_is_log_sequence
    - episode_code_is_lossy_summary
    - semantic_hexagram_is_meaning_reference_only
    - intra_path_micro_cycle_is_not_self_transition_logcode
    - retrieval_is_read_only
    - prediction_is_hypothetical_until_validated
    - learning_gate_is_only_memory_mutation_entry
    - runtime_must_not_modify_codebooks
    - runtime_must_not_modify_constitutions

  child_constitutions:
    - CONST-02 Log-Episode Boundary Constitution
    - CONST-03 Pattern-Impression Constitution
    - CONST-04 Retrieval Constitution
    - CONST-05 Learning-Mutation Constitution
    - CONST-06 Prediction-Simulation Constitution
    - CONST-INDEX Constitution Registry Manifest
```

---

## 26. Quick Check

最重要的核心規則：

```text
Log = directed edge
Episode = LogSequence
EpisodeCode = lossy summary
SemanticHexagram = meaning reference
Micro-cycle != self-transition LogCode
Retrieval = read-only
Prediction = hypothetical
Learning Gate = only mutation entry
Codebook = read-only lookup authority
```
