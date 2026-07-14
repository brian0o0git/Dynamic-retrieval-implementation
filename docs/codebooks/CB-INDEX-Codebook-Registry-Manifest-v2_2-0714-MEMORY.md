# CB-INDEX Codebook Registry Manifest

```text
Document Type: Codebook Registry Manifest
Document ID: CB-INDEX
Name: Codebook Index / Registry Manifest
Version: v2.2
Status: Draft for Full Codebook Regeneration
Supersedes:
  - CB-INDEX-Codebook-Registry-Manifest-v2_1-0714-MEMORY.md
  - CB-INDEX-Codebook-Registry-Manifest-v2_0-0714-MEMORY.md
Document Type Note:
  - CB-INDEX 是索引 / 登錄表，不是核心 Codebook 本體
  - CB-INDEX 不新增新的碼表語意，只登錄、排序、檢查 CB-01 ~ CB-07
Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\codebooks

Primary Purpose:
  - 統一登錄 0714-MEMORY 目前採用的核心 Codebook
  - 固定 Codebook 的讀取順序與依賴關係
  - 協助 GPT / Gemini / Codex 快速確認目前哪些 Codebook 是權威版本
  - 更新 CB-04 至 v2.2，登錄 basin_route_evidence / external_transition 邊界澄清
```

---

## 1. CB-INDEX 是什麼？

CB-INDEX 是 Codebook Registry Manifest。

它的角色是：

```text
登錄目前有效的 Codebook
說明每個 Codebook 的用途
固定讀取順序
標示依賴關係
標示 namespace
標示哪些內容不再屬於 Codebook
```

CB-INDEX 不是新的碼本。

它不定義：

```text
Bagua mapping
Sixiang mapping
Atomic Five-Element transition rules
Route path
LogCode64
EpisodeCode64
SemanticHexagram64
```

這些內容都由 CB-01 ~ CB-07 各自負責。

---

## 2. Change Log from v2.0 to v2.1

| Change | Description |
|---|---|
| Updated CB-04 version | CB-04 從 v2.0 更新為 v2.1 |
| Updated CB-04 filename | 登錄 `CB-04-Route-Candidate-Cycle-Path-Codebook-v2_1-0714-MEMORY.md` |
| Added atomic transition capability | CB-04 now provides `atomic_state_transition_legality` |
| Clarified CB-04 role | CB-04 同時提供 Atomic State 合法出入邊查表與 Route Candidate 查表 |
| Updated dependency / consistency checks | 新增 observed_atomic_route / basin_route_evidence 可使用 CB-04 atomic legality table 進行單步合法性檢查 |
| Kept responsibility boundary | CB-04 不決定 Log boundary / Episode boundary / 小循環是否建立新 Log |

---

## 2.1 Change Log from v2.1 to v2.2

| Change | Description |
|---|---|
| Updated CB-04 version | CB-04 從 v2.1 更新為 v2.2 |
| Updated CB-04 filename | 登錄 `CB-04-Route-Candidate-Cycle-Path-Codebook-v2_2-0714-MEMORY.md` |
| Clarified route_path boundary | CB-04 `route_path` 代表 `basin_route_evidence` / `observed_atomic_route`，不是 LogCode64 pair 的 `external_transition` |
| No table change | CB-04 v2.2 不更動 Atomic Transition Table 與 Route Candidate Table |
| Updated terminology | 將模糊的 `observed_atomic_route / basin_route_evidence` 用語改為 `basin_route_evidence` / `observed_atomic_route` / `route_path` |
| Kept boundary rule | CB-04 仍不決定 Log boundary / Episode boundary / finalized Log / finalized Episode |

---

## 3. Active Codebook Set

0714-MEMORY 目前採用 7 份核心 Codebook：

| Codebook ID | Name | Version | Type | Namespace | Role |
|---|---|---|---|---|---|
| CB-01 | External Bagua 8 Codebook | v2.0 | Lookup Table | BG | water/fire/wood -> Bagua |
| CB-02 | Internal Sixiang 4 Codebook | v2.0 | Lookup Table | SX | earth/metal -> Sixiang |
| CB-03 | Bagua Position Internal Mode Codebook | v2.0 | Lookup Table | N/A | Bagua + position -> Internal Mode |
| CB-04 | Route Candidate / Cycle Path Codebook | v2.2 | Lookup Table | RT | Atomic transition legality + route candidates |
| CB-05 | LogCode64 Codebook | v2.0 | Lookup Table | LOG | lower_bagua + upper_bagua -> LogCode64 |
| CB-06 | EpisodeCode64 Codebook | v2.0 | Lookup Table | EP | episode_start_bagua + episode_end_bagua -> EpisodeCode64 |
| CB-07 | SemanticHexagram64 Codebook | v2.0 | Lookup Table | SEMHEX | Bagua pair -> fused semantic meaning |

---

## 4. Canonical Read Order

建議讀取順序：

```text
CB-01
CB-02
CB-03
CB-04
CB-07
CB-05
CB-06
CB-INDEX
```

理由：

```text
CB-01 定義 Bagua 節點。
CB-02 定義 Sixiang / Internal Mode。
CB-03 使用 CB-01 + CB-02。
CB-04 使用 CB-01 + CB-02 + CB-03，並提供 Atomic Transition Legality + Route Candidate。
CB-07 使用 CB-01 + CB-03 形成語意層。
CB-05 使用 CB-01 + CB-07 形成 LogCode64。
CB-06 使用 CB-01 + CB-07 形成 EpisodeCode64。
CB-INDEX 最後檢查整體註冊與依賴。
```

---

## 5. Dependency Graph

```text
CB-01 External Bagua 8
 ├─> CB-03 Bagua Position Internal Mode
 ├─> CB-05 LogCode64
 ├─> CB-06 EpisodeCode64
 └─> CB-07 SemanticHexagram64

CB-02 Internal Sixiang 4
 └─> CB-03 Bagua Position Internal Mode
      ├─> CB-04 Route Candidate / Cycle Path
      └─> CB-07 SemanticHexagram64

CB-04 Route Candidate / Cycle Path
 ├─> Provides Atomic State Transition Legality
 ├─> Provides Bagua + Internal Mode Route Candidates
 └─> Used by LogInstance Schema / Memory Constitution as route reference only

CB-07 SemanticHexagram64
 ├─> CB-05 LogCode64
 └─> CB-06 EpisodeCode64
```

---

## 6. Registered Files

建議實際檔名如下：

| Codebook ID | Filename |
|---|---|
| CB-01 | CB-01-External-Bagua-8-Codebook-v2_0-0714-MEMORY.md |
| CB-02 | CB-02-Internal-Sixiang-4-Codebook-v2_0-0714-MEMORY.md |
| CB-03 | CB-03-Bagua-Position-Internal-Mode-Codebook-v2_0-0714-MEMORY.md |
| CB-04 | CB-04-Route-Candidate-Cycle-Path-Codebook-v2_2-0714-MEMORY.md |
| CB-05 | CB-05-LogCode64-Codebook-v2_0-0714-MEMORY.md |
| CB-06 | CB-06-EpisodeCode64-Codebook-v2_0-0714-MEMORY.md |
| CB-07 | CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md |
| CB-INDEX | CB-INDEX-Codebook-Registry-Manifest-v2_1-0714-MEMORY.md |

---

## 7. Namespace Registry

| Namespace | Owner | Meaning | Example |
|---|---|---|---|
| BG | CB-01 | Bagua node | BG-03 = 坎 |
| SX | CB-02 | Sixiang / Internal Mode | SX-01 = 專家 |
| RT | CB-04 | Route Candidate | RT-坎-防守-01 |
| LOG | CB-05 | LogCode64 type | LOG-21 = 坎巽 |
| EP | CB-06 | EpisodeCode64 type | EP-21 = 坎巽 |
| SEMHEX | CB-07 | SemanticHexagram64 meaning | SEMHEX-21 = 坎巽 |

重要規則：

```text
LOG-21 != EP-21 != SEMHEX-21
```

三者可以對應同一組 Bagua pair，但屬於不同 namespace。

---

## 8. Codebook Responsibility Boundary

### 8.1 Codebook 應該負責

Codebook 只負責：

```text
固定碼表
快速查閱
穩定對照
降低記憶負擔
降低除錯成本
```

例如：

```text
bits -> Bagua
bits -> Sixiang
Bagua + position -> Internal Mode
Atomic State -> legal incoming / outgoing
Bagua + Internal Mode -> Route Candidate
Bagua pair -> LOG-xx
Bagua pair -> EP-xx
Bagua pair -> SEMHEX-xx
```

---

### 8.2 Codebook 不應該負責

Codebook 不應該負責：

```text
LogInstance 如何建立
EpisodeInstance 如何切分
Log boundary 是否成立
Episode boundary 是否成立
observed_atomic_route / basin_route_evidence 如何驗證後是否 finalized
內部五行小循環是否產生新 Log
Retrieval pruning rule
Learning mutation rule
Web visualization layout
Codex implementation workflow
```

這些應該放到：

```text
Constitution
Schema
Blueprint
Implementation Prompt
```

---

## 9. CB-04 v2.2 Capability Registry

CB-04 v2.2 提供兩種查表能力。

### 9.1 Atomic State Transition Legality

```text
Atomic State -> legal outgoing / incoming
```

例如：

```text
缺水 outgoing = 缺木, 過火
缺水 incoming = 缺金, 過土
```

用途：

```text
observed_atomic_route / basin_route_evidence 單步合法性檢查
route debug
micro-cycle path audit
```

---

### 9.2 Route Candidate Lookup

```text
Bagua + Internal Mode -> route candidates
```

例如：

```text
坎 + 防守
-> 缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

用途：

```text
canonical route reference
stability reference
route candidate comparison
```

---

### 9.3 CB-04 Boundary

CB-04 不決定：

```text
Log boundary
Episode boundary
小循環是否建立新 Log
endpoint evidence 是否足夠 finalized
```

它只提供查表資料。

---

## 10. Old Codebook Migration Notes

本次 v2.x 重整後，舊版 CB 編號需要注意：

| Old Document | New Classification |
|---|---|
| 舊 CB-06 LogInstance Codebook | 移至 LogInstance Schema / Memory Constitution |
| 舊 CB-07 EpisodeCode64 Codebook | 新版改為 CB-06 EpisodeCode64 Codebook |
| 舊 CB-08 EpisodeInstance Codebook | 移至 EpisodeInstance Schema / Memory Constitution |
| 舊 CB-09 Pattern Codebook | 移至 Pattern Schema / Memory Constitution |
| 舊 CB-10 Impression Codebook | 移至 Impression Schema / Memory Constitution |
| 舊 CB-11 Retrieval Codebook | 移至 Retrieval Blueprint / Retrieval Constitution |
| 舊 CB-12 Prediction Candidate Codebook | 移至 Prediction Schema / Retrieval Blueprint |
| 舊 CB-13 Web Visual State Codebook | 移至 Web Visualization Blueprint |
| 舊 CB-14 Learning Mutation Codebook | 移至 Learning Constitution / Mutation Blueprint |
| 舊 CB-15 Error Command File Codebook | 拆分為 ErrorCode Catalog / Engineering Constitution |
| 舊 CB-16 Codebook Index | 新版為 CB-INDEX |
| 舊 CB-17 SemanticHexagram64 | 新版改為 CB-07 SemanticHexagram64 Codebook |

---

## 11. Required Consistency Checks

每次修改或重新生成 Codebook 後，至少檢查：

```text
1. CB-01 的 Bagua bit mapping 是否一致。
2. CB-02 的 Sixiang bit mapping 是否一致。
3. CB-03 的 Bagua + position -> Internal Mode 是否一致。
4. CB-04 不可覆蓋 CB-03 的 Internal Mode 權威。
5. CB-04 atomic legal_edges 必須與 legal outgoing / incoming table 互相一致。
6. CB-04 route candidate 中每一步 transition 應可被 atomic legality table 檢查。
7. CB-05 的 LOG-xx 排列順序必須與 CB-01 canonical order 一致。
8. CB-06 的 EP-xx 排列順序必須與 CB-01 canonical order 一致。
9. CB-07 的 SEMHEX-xx 排列順序必須與 CB-01 canonical order 一致。
10. LOG-xx / EP-xx / SEMHEX-xx namespace 不可混用。
11. CB-05 與 CB-06 只能保存 semantic_hexagram_ref，不應複製完整 CB-07 語意。
12. CB-07 不得定義 LOG-xx 或 EP-xx。
```

---

## 12. Canonical Enumeration Order

所有 64-code 類 Codebook 必須使用：

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

並採用 row-major 排列：

```text
first / lower / start Bagua 先固定
second / upper / end Bagua 依序排列
```

因此：

```text
01 = 乾乾
02 = 乾離
03 = 乾坎
04 = 乾坤
05 = 乾巽
06 = 乾艮
07 = 乾震
08 = 乾兌
09 = 離乾
...
21 = 坎巽
...
64 = 兌兌
```

此順序同時適用：

```text
LOG-xx
EP-xx
SEMHEX-xx
```

---

## 13. Placement Contract

所有 Codebook 建議放置於：

```text
D:\Users\a5201\Desktop\0714-MEMORY\docs\codebooks
```

Codebook 檔案不應分散到：

```text
docs\constitution
docs\blueprints
prompts
runtime
src
```

---

## 14. Machine-Readable Registry

```yaml
CB-INDEX:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\codebooks"
  version: v2.2
  active_codebooks:
    - id: CB-01
      version: v2.0
      name: External Bagua 8 Codebook
      filename: CB-01-External-Bagua-8-Codebook-v2_0-0714-MEMORY.md
      namespace: BG
      depends_on: []
      provides:
        - water_fire_wood_to_bagua
        - bagua_bits
        - canonical_bagua_enumeration_order

    - id: CB-02
      version: v2.0
      name: Internal Sixiang 4 Codebook
      filename: CB-02-Internal-Sixiang-4-Codebook-v2_0-0714-MEMORY.md
      namespace: SX
      depends_on: []
      provides:
        - earth_metal_to_sixiang
        - internal_mode_bits

    - id: CB-03
      version: v2.0
      name: Bagua Position Internal Mode Codebook
      filename: CB-03-Bagua-Position-Internal-Mode-Codebook-v2_0-0714-MEMORY.md
      namespace: null
      depends_on:
        - CB-01
        - CB-02
      provides:
        - bagua_position_to_internal_mode

    - id: CB-04
      version: v2.2
      name: Route Candidate / Cycle Path Codebook
      filename: CB-04-Route-Candidate-Cycle-Path-Codebook-v2_2-0714-MEMORY.md
      namespace: RT
      depends_on:
        - CB-01
        - CB-02
        - CB-03
      provides:
        - atomic_state_transition_legality
        - legal_incoming_outgoing_lookup
        - bagua_internal_mode_to_route_candidates

    - id: CB-05
      version: v2.0
      name: LogCode64 Codebook
      filename: CB-05-LogCode64-Codebook-v2_0-0714-MEMORY.md
      namespace: LOG
      depends_on:
        - CB-01
        - CB-07
      provides:
        - bagua_pair_to_logcode64
        - logcode64_to_semantic_hexagram_ref

    - id: CB-06
      version: v2.0
      name: EpisodeCode64 Codebook
      filename: CB-06-EpisodeCode64-Codebook-v2_0-0714-MEMORY.md
      namespace: EP
      depends_on:
        - CB-01
        - CB-07
      provides:
        - bagua_pair_to_episodecode64
        - episodecode64_to_semantic_hexagram_ref

    - id: CB-07
      version: v2.0
      name: SemanticHexagram64 Codebook
      filename: CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md
      namespace: SEMHEX
      depends_on:
        - CB-01
        - CB-03
      provides:
        - bagua_pair_to_semantic_hexagram64
        - fused_regime_hexagram_text
        - fused_semantic_summary
        - yi_hexagram_reference
```

---

## 15. Quick Check

目前有效核心 Codebook：

```text
CB-01 External Bagua 8 v2.0
CB-02 Internal Sixiang 4 v2.0
CB-03 Bagua Position Internal Mode v2.0
CB-04 Route Candidate / Cycle Path v2.2
CB-05 LogCode64 v2.0
CB-06 EpisodeCode64 v2.0
CB-07 SemanticHexagram64 v2.0
```

目前有效索引：

```text
CB-INDEX Codebook Registry Manifest v2.2
```

不再把 LogInstance / EpisodeInstance / Pattern / Impression / Retrieval / Learning 當作核心 Codebook。
