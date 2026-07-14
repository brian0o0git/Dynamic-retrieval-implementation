# CB-01 External Bagua 8 Codebook

```text
Document Type: Codebook
Codebook ID: CB-01
Name: External Bagua 8 Codebook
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
  - 快速查閱 water/fire/wood 三個外部五行 bit 對應哪一個 Bagua / Meta-Regime
  - 固定八卦 bit mapping，避免兌 / 巽、坎 / 艮等 mapping 混淆
  - 提供 CB-03、CB-05、CB-06、CB-07 的 Bagua 基礎節點
```

---

## 1. CB-01 是什麼？

CB-01 是外部八卦查閱表。

它只回答一件事：

```text
water_bit + fire_bit + wood_bit 對應哪一個 Bagua？
```

也就是：

```text
外部三軸：水、火、木
-> 3-bit external regime code
-> Bagua / Meta-Regime node
```

CB-01 是「碼本 / 查表」，不是憲法，也不是流程規則。

---

## 2. Bit Order

CB-01 固定使用以下 bit order：

```text
water_bit + fire_bit + wood_bit
```

簡寫：

```text
水 + 火 + 木
```

---

## 3. Bit Meaning

CB-01 固定使用以下 bit meaning：

```text
1 = 過
0 = 缺
```

因此：

```text
water_bit = 1 -> 過水
water_bit = 0 -> 缺水

fire_bit = 1 -> 過火
fire_bit = 0 -> 缺火

wood_bit = 1 -> 過木
wood_bit = 0 -> 缺木
```

---

## 4. Canonical Bagua Enumeration Order

後續 64-code 類 Codebook 若需要使用 8×8 排列，預設使用以下 Bagua enumeration order：

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

此順序用於維持下列類型的 ID 穩定：

```text
LOG-xx
EP-xx
SEMHEX-xx
```

例如：

```text
坎 -> 巽 = 第 21 組
LOG-21 / EP-21 / SEMHEX-21 的名稱都可以是「坎巽」
```

但三者屬於不同 namespace：

```text
LOG-21 != EP-21 != SEMHEX-21
```

---

## 5. External Bagua Lookup Table

| Bagua ID | Bagua | Bits | Water | Fire | Wood | Literal External State |
|---|---|---:|---|---|---|---|
| BG-01 | 乾 | 111 | 過水 | 過火 | 過木 | 過水、過火、過木 |
| BG-02 | 離 | 101 | 過水 | 缺火 | 過木 | 過水、缺火、過木 |
| BG-03 | 坎 | 010 | 缺水 | 過火 | 缺木 | 缺水、過火、缺木 |
| BG-04 | 坤 | 000 | 缺水 | 缺火 | 缺木 | 缺水、缺火、缺木 |
| BG-05 | 巽 | 110 | 過水 | 過火 | 缺木 | 過水、過火、缺木 |
| BG-06 | 艮 | 100 | 過水 | 缺火 | 缺木 | 過水、缺火、缺木 |
| BG-07 | 震 | 001 | 缺水 | 缺火 | 過木 | 缺水、缺火、過木 |
| BG-08 | 兌 | 011 | 缺水 | 過火 | 過木 | 缺水、過火、過木 |

---

## 6. Direct Bit Lookup

| Bits | Bagua | Literal External State |
|---:|---|---|
| 111 | 乾 | 過水、過火、過木 |
| 110 | 巽 | 過水、過火、缺木 |
| 101 | 離 | 過水、缺火、過木 |
| 100 | 艮 | 過水、缺火、缺木 |
| 011 | 兌 | 缺水、過火、過木 |
| 010 | 坎 | 缺水、過火、缺木 |
| 001 | 震 | 缺水、缺火、過木 |
| 000 | 坤 | 缺水、缺火、缺木 |

---

## 7. Machine-Readable Entries

```yaml
CB-01:
  workspace_name: 0714-MEMORY
  project_lineage: [Five-Element, VET-C]
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  bit_order: [water, fire, wood]
  bit_meaning:
    "1": 過
    "0": 缺
  canonical_enumeration_order:
    - 乾
    - 離
    - 坎
    - 坤
    - 巽
    - 艮
    - 震
    - 兌
  entries:
    - bagua_id: BG-01
      bagua: 乾
      bits: "111"
      water: 過水
      fire: 過火
      wood: 過木
      literal_external_state: 過水、過火、過木
    - bagua_id: BG-02
      bagua: 離
      bits: "101"
      water: 過水
      fire: 缺火
      wood: 過木
      literal_external_state: 過水、缺火、過木
    - bagua_id: BG-03
      bagua: 坎
      bits: "010"
      water: 缺水
      fire: 過火
      wood: 缺木
      literal_external_state: 缺水、過火、缺木
    - bagua_id: BG-04
      bagua: 坤
      bits: "000"
      water: 缺水
      fire: 缺火
      wood: 缺木
      literal_external_state: 缺水、缺火、缺木
    - bagua_id: BG-05
      bagua: 巽
      bits: "110"
      water: 過水
      fire: 過火
      wood: 缺木
      literal_external_state: 過水、過火、缺木
    - bagua_id: BG-06
      bagua: 艮
      bits: "100"
      water: 過水
      fire: 缺火
      wood: 缺木
      literal_external_state: 過水、缺火、缺木
    - bagua_id: BG-07
      bagua: 震
      bits: "001"
      water: 缺水
      fire: 缺火
      wood: 過木
      literal_external_state: 缺水、缺火、過木
    - bagua_id: BG-08
      bagua: 兌
      bits: "011"
      water: 缺水
      fire: 過火
      wood: 過木
      literal_external_state: 缺水、過火、過木
```

---

## 8. CB-01 Provides To Other Codebooks

CB-01 提供八個 Bagua / Meta-Regime 節點給其他 Codebook 使用：

```text
乾
離
坎
坤
巽
艮
震
兌
```

常見依賴：

```text
CB-03 Bagua Position Internal Mode Codebook
CB-05 LogCode64 Codebook
CB-06 EpisodeCode64 Codebook
CB-07 SemanticHexagram64 Codebook
```

---

## 9. Out of Scope

CB-01 不處理：

```text
土 / 金 / 四象
Internal Mode
LogInstance
EpisodeInstance
Pattern
Impression
Retrieval
Learning
SemanticHexagram 卦辭
五行路徑候選
小循環
Encoder delta 計算
```

---

## 10. Quick Check

```text
110 = 巽
011 = 兌
```

不可交換。
