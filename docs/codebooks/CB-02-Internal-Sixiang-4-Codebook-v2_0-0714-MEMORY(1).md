# CB-02 Internal Sixiang 4 Codebook

```text
Document Type: Codebook
Codebook ID: CB-02
Name: Internal Sixiang 4 Codebook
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
  - 快速查閱 earth/metal 兩個內部五行 bit 對應哪一個 Sixiang / Internal Mode
  - 固定四象 bit mapping，避免專家 / 混亂、防守 / 創造混淆
  - 提供 CB-03 Bagua Position Internal Mode Codebook 的 internal mode 基礎
```

---

## 1. CB-02 是什麼？

CB-02 是內部四象查閱表。

它只回答一件事：

```text
earth_bit + metal_bit 對應哪一個 Sixiang / Internal Mode？
```

也就是：

```text
內部兩軸：土、金
-> 2-bit internal regime code
-> Sixiang / Internal Mode
```

CB-02 是「碼本 / 查表」，不是憲法，也不是流程規則。

---

## 2. Bit Order

CB-02 固定使用以下 bit order：

```text
earth_bit + metal_bit
```

簡寫：

```text
土 + 金
```

---

## 3. Bit Meaning

CB-02 固定使用以下 bit meaning：

```text
1 = 過
0 = 缺
```

因此：

```text
earth_bit = 1 -> 過土
earth_bit = 0 -> 缺土

metal_bit = 1 -> 過金
metal_bit = 0 -> 缺金
```

---

## 4. Internal Sixiang Lookup Table

| Sixiang ID | Sixiang / Internal Mode | Bits | Earth | Metal | Literal Internal State |
|---|---|---:|---|---|---|
| SX-01 | 專家 | 11 | 過土 | 過金 | 過土、過金 |
| SX-02 | 防守 | 10 | 過土 | 缺金 | 過土、缺金 |
| SX-03 | 創造 | 01 | 缺土 | 過金 | 缺土、過金 |
| SX-04 | 混亂 | 00 | 缺土 | 缺金 | 缺土、缺金 |

---

## 5. Direct Bit Lookup

| Bits | Sixiang / Internal Mode | Literal Internal State |
|---:|---|---|
| 11 | 專家 | 過土、過金 |
| 10 | 防守 | 過土、缺金 |
| 01 | 創造 | 缺土、過金 |
| 00 | 混亂 | 缺土、缺金 |

---

## 6. Mode Meaning Notes

以下語意只作快速查閱輔助，不作為憲法規則。

| Sixiang | Basic Meaning |
|---|---|
| 專家 | 高結構、高收斂、高執行穩定性 |
| 防守 | 高穩定、低變通，偏保守維持 |
| 創造 | 高變通、低穩定，偏探索生成 |
| 混亂 | 低結構、低收斂，偏不穩定與重組 |

---

## 7. Machine-Readable Entries

```yaml
CB-02:
  workspace_name: 0714-MEMORY
  project_lineage: [Five-Element, VET-C]
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  bit_order: [earth, metal]
  bit_meaning:
    "1": 過
    "0": 缺
  entries:
    - sixiang_id: SX-01
      sixiang: 專家
      bits: "11"
      earth: 過土
      metal: 過金
      literal_internal_state: 過土、過金
      basic_meaning: 高結構、高收斂、高執行穩定性
    - sixiang_id: SX-02
      sixiang: 防守
      bits: "10"
      earth: 過土
      metal: 缺金
      literal_internal_state: 過土、缺金
      basic_meaning: 高穩定、低變通，偏保守維持
    - sixiang_id: SX-03
      sixiang: 創造
      bits: "01"
      earth: 缺土
      metal: 過金
      literal_internal_state: 缺土、過金
      basic_meaning: 高變通、低穩定，偏探索生成
    - sixiang_id: SX-04
      sixiang: 混亂
      bits: "00"
      earth: 缺土
      metal: 缺金
      literal_internal_state: 缺土、缺金
      basic_meaning: 低結構、低收斂，偏不穩定與重組
```

---

## 8. CB-02 Provides To Other Codebooks

CB-02 提供四個 Sixiang / Internal Mode 給其他 Codebook 使用：

```text
專家
防守
創造
混亂
```

常見依賴：

```text
CB-03 Bagua Position Internal Mode Codebook
CB-04 Route Candidate / Cycle Path Codebook
```

---

## 9. Out of Scope

CB-02 不處理：

```text
水 / 火 / 木 / 八卦
Bagua Position
LogCode64
EpisodeCode64
SemanticHexagram64
LogInstance
EpisodeInstance
Pattern
Impression
Retrieval
Learning
五行路徑候選
小循環
Encoder delta 計算
```

---

## 10. Quick Check

```text
11 = 專家 = 過土、過金
00 = 混亂 = 缺土、缺金
10 = 防守 = 過土、缺金
01 = 創造 = 缺土、過金
```

不可把 `11` 與 `00` 顛倒。
不可把 `10` 與 `01` 顛倒。
