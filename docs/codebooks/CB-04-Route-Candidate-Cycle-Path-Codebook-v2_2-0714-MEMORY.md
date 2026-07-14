# CB-04 Route Candidate / Cycle Path Codebook

```text
Document Type: Codebook
Codebook ID: CB-04
Name: Route Candidate / Cycle Path Codebook
Version: v2.2
Status: Draft for Full Codebook Regeneration
Codebook Type: Lookup Table
Supersedes:
  - CB-04-Route-Candidate-Cycle-Path-Codebook-v2_1-0714-MEMORY.md
  - CB-04-Route-Candidate-Cycle-Path-Codebook-v2_0-0714-MEMORY.md
Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\codebooks

Primary Purpose:
  - 快速查閱 Atomic Five-Element State 的合法 outgoing / incoming transition
  - 快速查閱 Bagua + Internal Mode 對應的五行路徑候選
  - 標記路徑候選的穩定性：穩定 / 不穩定一次 / 不穩定兩次 / 不可行 / 待補
  - 提供 LogInstance.basin_route_evidence / observed_atomic_route 的路徑參照與除錯輔助
  - 明確區分 CB-04 route_path 與 LogCode64 pair 的 external_transition
```

---

## 1. CB-04 是什麼？

CB-04 是「五行路徑查閱碼本」。

v2.1 後，CB-04 分成兩層查表：

```text
A. Atomic Five-Element Transition Legality Table
B. Route Candidate Table
```

第一層回答：

```text
某個五行狀態可以走去哪裡？
某個五行狀態可以從哪裡進來？
```

第二層回答：

```text
Bagua + Internal Mode 有哪些可參考的五行循環路徑？
```

CB-04 是碼本 / 查表，不是憲法，也不是 Log 邊界判斷規則。

---

## 1.1 v2.2 Boundary Clarification

v2.2 只修正文字邊界，不更動 Atomic Transition Table，也不更動 Route Candidate Table。

CB-04 的 `route_path` 代表：

```text
Bagua + Internal Mode 的 basin internal route candidate
```

也就是某個卦象在某個內部模式下的五行內部循環路徑候選。

CB-04 的 `route_path` 不代表：

```text
LogCode64 pair 的 lower_bagua -> upper_bagua external_transition
```

因此：

```text
CB-04 route_path = basin_route_evidence / route reference
LogInstance.external_transition = lower_bagua external state -> upper_bagua external state
```

禁止把 CB-04 route_path 直接視為：

```text
Log pair transition
Log boundary evidence finalizer
Episode boundary evidence finalizer
```

CB-04 可以提供：

```text
basin_route_evidence
observed_atomic_route legality check
route candidate similarity reference
debug / audit reference
```

但不得直接決定：

```text
Log boundary
Episode boundary
finalized LogInstance
finalized EpisodeInstance
```

---

## 2. Dependencies

CB-04 依賴：

```text
CB-01 External Bagua 8 Codebook
CB-02 Internal Sixiang 4 Codebook
CB-03 Bagua Position Internal Mode Codebook
```

---

## 3. Atomic Five-Element State Set

CB-04 v2.2 使用十個 Atomic Five-Element State：

```text
過水
缺水
過火
缺火
過木
缺木
過土
缺土
過金
缺金
```

這些狀態是 `route_path`、`basin_route_evidence`、`observed_atomic_route` 中的基本節點。

注意：這裡的 Atomic State 序列屬於 basin route / observed atomic route 的表示，不等同於 LogCode64 pair 的 external_transition。

---

## 4. Atomic Transition Legality Table

這是 CB-04 的核心查表。

| State ID | State | Legal Outgoing States | Legal Incoming States |
|---|---|---|---|
| FE-01 | 過水 | 缺火、過木 | 缺土、過金 |
| FE-02 | 缺水 | 缺木、過火 | 缺金、過土 |
| FE-03 | 過火 | 缺金、過土 | 缺水、過木 |
| FE-04 | 缺火 | 缺土、過金 | 缺木、過水 |
| FE-05 | 過木 | 缺土、過火 | 缺金、過水 |
| FE-06 | 缺木 | 缺火、過土 | 缺水、過金 |
| FE-07 | 過土 | 缺水、過金 | 缺木、過火 |
| FE-08 | 缺土 | 缺金、過水 | 缺火、過木 |
| FE-09 | 過金 | 缺木、過水 | 缺火、過土 |
| FE-10 | 缺金 | 缺水、過木 | 缺土、過火 |

---

## 5. Legal Edge List

以下是 Atomic Transition 的合法有向邊列表。

| Edge No. | Legal Transition |
|---:|---|
| 01 | 過水 -> 缺火 |
| 02 | 過水 -> 過木 |
| 03 | 缺水 -> 缺木 |
| 04 | 缺水 -> 過火 |
| 05 | 過火 -> 缺金 |
| 06 | 過火 -> 過土 |
| 07 | 缺火 -> 缺土 |
| 08 | 缺火 -> 過金 |
| 09 | 過木 -> 缺土 |
| 10 | 過木 -> 過火 |
| 11 | 缺木 -> 缺火 |
| 12 | 缺木 -> 過土 |
| 13 | 過土 -> 缺水 |
| 14 | 過土 -> 過金 |
| 15 | 缺土 -> 缺金 |
| 16 | 缺土 -> 過水 |
| 17 | 過金 -> 缺木 |
| 18 | 過金 -> 過水 |
| 19 | 缺金 -> 缺水 |
| 20 | 缺金 -> 過木 |

注意：

```text
此表只表示 observed_atomic_route / basin_route_evidence 中的單步合法性。
它不決定 Log boundary。
它不決定 Episode boundary。
它不決定小循環是否建立新 Log。
```

例如：

```text
缺水 -> 缺木 合法
缺水 -> 過火 合法
```

並且：

```text
缺金 -> 缺水 合法
過土 -> 缺水 合法
```

因此可以快速查閱：

```text
缺水 only outgoing = 缺木, 過火
缺水 only incoming = 缺金, 過土
```

---

## 6. Route Candidate Table

CB-04 的第二層查詢鍵：

```text
bagua
internal_mode
```

輸出：

```text
route_candidates
stability_class
route_path
route_notes
```

### Stability Class

| Stability Class | Meaning |
|---|---|
| 穩定 | 未經過水 / 火相反狀態，或符合原卦主要狀態 |
| 不穩定一次 | 經過一個水 / 火相反狀態 |
| 不穩定兩次 | 同時經過水與火的相反狀態 |
| 不可行 | 目前判定無合法閉合路徑，或違反既有路徑限制 |
| 待補 | 知道有變體，但尚未補完整 canonical route path |

注意：

```text
CB-04 只標記 route candidate 穩定性。
observed_atomic_route / basin_route_evidence 如何通過合法性檢查，應由 LogInstance Schema / Memory Constitution 使用 CB-04 來執行。
CB-04 route_path 不得被直接視為 LogInstance.external_transition。
```

---

### 6.1 乾

Native external state:

```text
乾 = 過水、過火、過木
```

| Route ID | Bagua | Internal Mode | Stability | Route Path | Notes |
|---|---|---|---|---|---|
| RT-乾-專家-01 | 乾 | 專家 | 穩定 | 過水 -> 過木 -> 過火 -> 過土 -> 過金 -> 過水 | canonical known |
| RT-乾-混亂-01 | 乾 | 混亂 | 穩定 | 過水 -> 過木 -> 過火 -> 缺金 -> 過木 -> 缺土 -> 過水 | canonical known |
| RT-乾-防守-00 | 乾 | 防守 | 不可行 | N/A | no legal route reference |
| RT-乾-創造-00 | 乾 | 創造 | 不可行 | N/A | no legal route reference |
| RT-乾-變體-01 | 乾 | 專家 / 混亂 | 待補 | variant family: 缺火 / 缺水 / 缺火+缺水 | variant family exists; exact canonical path pending |

---

### 6.2 離

Native external state:

```text
離 = 過水、缺火、過木
```

| Route ID | Bagua | Internal Mode | Stability | Route Path | Notes |
|---|---|---|---|---|---|
| RT-離-創造-01 | 離 | 創造 | 穩定 | 過水 -> 缺火 -> 過金 -> 過水 -> 過木 -> 缺土 -> 過水 | canonical known |
| RT-離-混亂-01 | 離 | 混亂 | 穩定 | 過水 -> 缺火 -> 缺土 -> 缺金 -> 過木 -> 缺土 -> 過水 | canonical known |
| RT-離-防守-00 | 離 | 防守 | 不可行 | N/A | no legal route reference |
| RT-離-專家-01 | 離 | 專家 | 待補 | variant family | variant family exists; exact canonical path pending |
| RT-離-混亂-02 | 離 | 混亂 | 待補 | variant family | additional variant family exists; exact canonical path pending |

---

### 6.3 坎

Native external state:

```text
坎 = 缺水、過火、缺木
```

| Route ID | Bagua | Internal Mode | Stability | Route Path | Notes |
|---|---|---|---|---|---|
| RT-坎-專家-01 | 坎 | 專家 | 穩定 | 缺水 -> 過火 -> 過土 -> 過金 -> 缺木 -> 過土 -> 缺水 | canonical known |
| RT-坎-防守-01 | 坎 | 防守 | 穩定 | 缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水 | canonical known |
| RT-坎-防守-02 | 坎 | 防守 | 穩定 | 缺水 -> 過火 -> 缺金 -> 缺水 -> 缺木 -> 過土 -> 缺水 | equivalent known route |
| RT-坎-創造-00 | 坎 | 創造 | 不可行 | N/A | no legal route reference |
| RT-坎-混亂-01 | 坎 | 混亂 | 待補 | variant family | variant family exists; exact canonical path pending |

---

### 6.4 坤

Native external state:

```text
坤 = 缺水、缺火、缺木
```

| Route ID | Bagua | Internal Mode | Stability | Route Path | Notes |
|---|---|---|---|---|---|
| RT-坤-專家-01 | 坤 | 專家 | 穩定 | 缺水 -> 缺木 -> 缺火 -> 過金 -> 缺木 -> 過土 -> 缺水 | canonical known |
| RT-坤-混亂-01 | 坤 | 混亂 | 穩定 | 缺水 -> 缺木 -> 缺火 -> 缺土 -> 缺金 -> 缺水 | canonical known |
| RT-坤-防守-00 | 坤 | 防守 | 不可行 | N/A | no legal route reference |
| RT-坤-創造-00 | 坤 | 創造 | 不可行 | N/A | no legal route reference |

---

### 6.5 巽

Native external state:

```text
巽 = 過水、過火、缺木
```

| Route ID | Bagua | Internal Mode | Stability | Route Path | Notes |
|---|---|---|---|---|---|
| RT-巽-專家-01 | 巽 | 專家 | 不穩定兩次 | 過水 -> 缺火 -> 過金 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 過土 -> 過金 -> 過水 | canonical known |
| RT-巽-混亂-01 | 巽 | 混亂 | 不穩定兩次 | 過水 -> 缺火 -> 缺土 -> 缺金 -> 缺水 -> 過火 -> 缺金 -> 缺水 -> 缺木 -> 缺火 -> 缺土 -> 過水 | canonical known |
| RT-巽-防守-00 | 巽 | 防守 | 不可行 | N/A | no legal route reference |
| RT-巽-創造-00 | 巽 | 創造 | 不可行 | N/A | no legal route reference |

---

### 6.6 艮

Native external state:

```text
艮 = 過水、缺火、缺木
```

| Route ID | Bagua | Internal Mode | Stability | Route Path | Notes |
|---|---|---|---|---|---|
| RT-艮-專家-01 | 艮 | 專家 | 穩定 | 過水 -> 缺火 -> 過金 -> 缺木 -> 過土 -> 過金 -> 過水 | canonical known |
| RT-艮-創造-01 | 艮 | 創造 | 穩定 | 過水 -> 缺火 -> 過金 -> 缺木 -> 缺火 -> 缺土 -> 過水 | canonical known |
| RT-艮-防守-00 | 艮 | 防守 | 不可行 | N/A | no legal route reference |
| RT-艮-混亂-01 | 艮 | 混亂 | 待補 | variant family | variant family exists; exact canonical path pending |

---

### 6.7 震

Native external state:

```text
震 = 缺水、缺火、過木
```

| Route ID | Bagua | Internal Mode | Stability | Route Path | Notes |
|---|---|---|---|---|---|
| RT-震-專家-01 | 震 | 專家 | 不穩定兩次 | 缺水 -> 過火 -> 過土 -> 過金 -> 過水 -> 缺火 -> 過金 -> 過水 -> 過木 -> 過火 -> 過土 -> 缺水 | canonical known |
| RT-震-混亂-01 | 震 | 混亂 | 不穩定兩次 | 缺水 -> 過火 -> 缺金 -> 過木 -> 缺土 -> 過水 -> 缺火 -> 缺土 -> 缺金 -> 缺水 | canonical known |
| RT-震-防守-00 | 震 | 防守 | 不可行 | N/A | no legal route reference |
| RT-震-創造-00 | 震 | 創造 | 不可行 | N/A | no legal route reference |

---

### 6.8 兌

Native external state:

```text
兌 = 缺水、過火、過木
```

| Route ID | Bagua | Internal Mode | Stability | Route Path | Notes |
|---|---|---|---|---|---|
| RT-兌-防守-01 | 兌 | 防守 | 穩定 | 缺水 -> 過火 -> 缺金 -> 過木 -> 過火 -> 過土 -> 缺水 | canonical known |
| RT-兌-混亂-01 | 兌 | 混亂 | 穩定 | 缺水 -> 過火 -> 缺金 -> 過木 -> 缺土 -> 缺金 -> 缺水 | canonical known |
| RT-兌-創造-00 | 兌 | 創造 | 不可行 | N/A | no legal route reference |
| RT-兌-專家-01 | 兌 | 專家 | 待補 | variant family | variant family exists; exact canonical path pending |


---

## 7. Machine-Readable Index

```yaml
CB-04:
  workspace_name: 0714-MEMORY
  project_lineage: [Five-Element, VET-C]
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  version: v2.2
  depends_on:
    - CB-01
    - CB-02
    - CB-03

  atomic_states:
    - 過水
    - 缺水
    - 過火
    - 缺火
    - 過木
    - 缺木
    - 過土
    - 缺土
    - 過金
    - 缺金

  legal_edges:
    - from: 過水
      to: 缺火
    - from: 過水
      to: 過木
    - from: 缺水
      to: 缺木
    - from: 缺水
      to: 過火
    - from: 過火
      to: 缺金
    - from: 過火
      to: 過土
    - from: 缺火
      to: 缺土
    - from: 缺火
      to: 過金
    - from: 過木
      to: 缺土
    - from: 過木
      to: 過火
    - from: 缺木
      to: 缺火
    - from: 缺木
      to: 過土
    - from: 過土
      to: 缺水
    - from: 過土
      to: 過金
    - from: 缺土
      to: 缺金
    - from: 缺土
      to: 過水
    - from: 過金
      to: 缺木
    - from: 過金
      to: 過水
    - from: 缺金
      to: 缺水
    - from: 缺金
      to: 過木

  route_lookup_key:
    - bagua
    - internal_mode

  stability_classes:
    - 穩定
    - 不穩定一次
    - 不穩定兩次
    - 不可行
    - 待補

  output_fields:
    - route_id
    - bagua
    - internal_mode
    - stability
    - route_path
    - notes

  boundary_clarification:
    route_path_represents: basin_internal_route_candidate
    route_path_does_not_represent: log_pair_external_transition
    may_be_used_as:
      - basin_route_evidence
      - observed_atomic_route_legality_reference
      - debug_audit_reference
    must_not_decide:
      - log_boundary
      - episode_boundary
      - finalized_log_instance
      - finalized_episode_instance
```

---

## 8. CB-04 Provides To Other Documents

CB-04 提供兩種查表能力：

```text
1. Atomic state transition legality lookup
2. Bagua + Internal Mode -> route_candidates
```

常見依賴：

```text
Memory Constitution
LogInstance Schema
Debug / Audit Tooling
```

用途：

```text
1. 查詢 observed_atomic_route / basin_route_evidence 中每一步是否在合法有向邊表內。
2. 查詢某卦某四象模式下的候選五行循環路徑。
3. 協助判斷 observed_atomic_route 是否與已知 route candidate 接近。
4. 協助標記 route candidate 的穩定 / 不穩定 / 不可行。
5. 協助除錯時快速定位路徑矛盾。
6. 作為 LogInstance 的 route evidence / audit evidence，不作為 Log pair external_transition 本體。
```

---

## 9. Out of Scope

CB-04 不處理：

```text
Log boundary 是否成立
Episode boundary 是否成立
小循環是否建立新 Log
LogInstance 欄位結構
EpisodeInstance 欄位結構
Retrieval pruning rule
Learning mutation rule
SemanticHexagram 卦辭
```

CB-04 只保留查表資訊：

```text
Atomic State -> legal incoming / outgoing
Bagua + Internal Mode -> route candidates
```

---

## 10. Quick Check

CB-04 v2.2 保留：

```text
缺水 outgoing = 缺木, 過火
缺水 incoming = 缺金, 過土
```

CB-04 不可覆蓋 CB-03。

```text
CB-03 決定 Bagua + Position -> Internal Mode
CB-04 只根據 Bagua + Internal Mode 查 route candidates
```

CB-04 也不決定：

```text
小循環是否產生新 Log
```

CB-04 route_path 也不等同於：

```text
LogCode64 pair 的 lower_bagua -> upper_bagua external_transition
```

那是 Memory Constitution / LogInstance Schema 的職責。
