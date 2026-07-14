# CB-03 Bagua Position Internal Mode Codebook

```text
Document Type: Codebook
Codebook ID: CB-03
Name: Bagua Position Internal Mode Codebook
Version: v2.0
Status: Draft for Full Codebook Regeneration
Codebook Type: Lookup Table
Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\codebooks

Primary Purpose:
  - 快速查閱 Bagua 在 lower / upper 位置時，對應哪一個 Internal Mode / Sixiang
  - 固定 Bagua + Position -> Internal Mode 對照表
  - 提供 CB-04 Route Candidate / Cycle Path Codebook 查詢路徑候選時使用
```

---

## 1. CB-03 是什麼？

CB-03 是「卦象位置對內部四象模式」的查閱表。

它只回答一件事：

```text
Bagua + Position 對應哪一個 Internal Mode？
```

其中 Position 只有兩種：

```text
lower
upper
```

也就是：

```text
下卦位置
上卦位置
```

CB-03 是查表，不是憲法，也不是流程規則。

---

## 2. Dependencies

CB-03 依賴：

```text
CB-01 External Bagua 8 Codebook
CB-02 Internal Sixiang 4 Codebook
```

CB-01 提供 Bagua：

```text
乾、離、坎、坤、巽、艮、震、兌
```

CB-02 提供 Internal Mode：

```text
專家、防守、創造、混亂
```

---

## 3. Position Definition

CB-03 使用兩個固定位置：

| Position | Chinese Meaning |
|---|---|
| lower | 下卦位置 |
| upper | 上卦位置 |

注意：

```text
同一個 Bagua 在 lower 和 upper 位置時，可以對應不同 Internal Mode。
```

例如：

```text
乾 lower = 混亂
乾 upper = 專家
```

---

## 4. Bagua Position Internal Mode Lookup Table

| Bagua | Lower Internal Mode | Upper Internal Mode |
|---|---|---|
| 乾 | 混亂 | 專家 |
| 離 | 混亂 | 創造 |
| 坎 | 防守 | 專家 |
| 坤 | 混亂 | 專家 |
| 巽 | 混亂 | 專家 |
| 艮 | 創造 | 專家 |
| 震 | 混亂 | 專家 |
| 兌 | 混亂 | 防守 |

---

## 5. Expanded Lookup Table

| Bagua | Position | Internal Mode | Sixiang Bits | Literal Internal State |
|---|---|---|---:|---|
| 乾 | lower | 混亂 | 00 | 缺土、缺金 |
| 乾 | upper | 專家 | 11 | 過土、過金 |
| 離 | lower | 混亂 | 00 | 缺土、缺金 |
| 離 | upper | 創造 | 01 | 缺土、過金 |
| 坎 | lower | 防守 | 10 | 過土、缺金 |
| 坎 | upper | 專家 | 11 | 過土、過金 |
| 坤 | lower | 混亂 | 00 | 缺土、缺金 |
| 坤 | upper | 專家 | 11 | 過土、過金 |
| 巽 | lower | 混亂 | 00 | 缺土、缺金 |
| 巽 | upper | 專家 | 11 | 過土、過金 |
| 艮 | lower | 創造 | 01 | 缺土、過金 |
| 艮 | upper | 專家 | 11 | 過土、過金 |
| 震 | lower | 混亂 | 00 | 缺土、缺金 |
| 震 | upper | 專家 | 11 | 過土、過金 |
| 兌 | lower | 混亂 | 00 | 缺土、缺金 |
| 兌 | upper | 防守 | 10 | 過土、缺金 |

---

## 6. Machine-Readable Entries

```yaml
CB-03:
  workspace_name: 0714-MEMORY
  project_lineage: [Five-Element, VET-C]
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  depends_on:
    - CB-01
    - CB-02
  positions:
    - lower
    - upper
  entries:
    乾:
      lower: 混亂
      upper: 專家
    離:
      lower: 混亂
      upper: 創造
    坎:
      lower: 防守
      upper: 專家
    坤:
      lower: 混亂
      upper: 專家
    巽:
      lower: 混亂
      upper: 專家
    艮:
      lower: 創造
      upper: 專家
    震:
      lower: 混亂
      upper: 專家
    兌:
      lower: 混亂
      upper: 防守
```

---

## 7. CB-03 Provides To Other Codebooks

CB-03 提供：

```text
Bagua + Position -> Internal Mode
```

常見依賴：

```text
CB-04 Route Candidate / Cycle Path Codebook
```

CB-04 查詢路徑候選時，可先使用 CB-03 找到該 Bagua 在 lower / upper 位置的 Internal Mode。

例如：

```text
lower_bagua = 坎
CB-03[坎][lower] = 防守

upper_bagua = 乾
CB-03[乾][upper] = 專家
```

---

## 8. Out of Scope

CB-03 不處理：

```text
water/fire/wood bit mapping
earth/metal bit mapping
Route Candidate 詳細路徑
LogCode64
EpisodeCode64
SemanticHexagram64
LogInstance
EpisodeInstance
Pattern
Impression
Retrieval
Learning
小循環處理規則
```

CB-03 只保留查表資訊：

```text
Bagua + lower/upper position -> Internal Mode
```

---

## 9. Quick Check

最容易出錯的是：

```text
乾 lower = 混亂
乾 upper = 專家

坎 lower = 防守
坎 upper = 專家

艮 lower = 創造
艮 upper = 專家

兌 lower = 混亂
兌 upper = 防守
```

CB-03 是位置模式查表，不是路徑規則表。
