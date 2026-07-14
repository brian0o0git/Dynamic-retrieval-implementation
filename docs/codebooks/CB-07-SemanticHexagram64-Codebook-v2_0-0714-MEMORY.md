# CB-07 SemanticHexagram64 Codebook

```text
Document Type: Codebook
Codebook ID: CB-07
Name: SemanticHexagram64 Codebook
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
  - 快速查閱 lower_bagua + upper_bagua 對應的 SemanticHexagram64
  - 提供 LOG-xx 與 EP-xx 共用的語意參照層
  - 保存上下卦融合 Regime 卦辭、融合語意摘要、易象參考名與白話說明
  - 降低 LogCode64 / EpisodeCode64 除錯與解釋時的語意查找成本
```

---

## 1. CB-07 是什麼？

CB-07 是 SemanticHexagram64 查閱表。

它只回答一件事：

```text
lower_bagua + upper_bagua 對應哪一個融合語意？
```

也就是：

```text
Bagua pair -> SemanticHexagram64
```

CB-07 是語意碼本，不是 LogCode，也不是 EpisodeCode。

---

## 2. Dependencies

CB-07 依賴：

```text
CB-01 External Bagua 8 Codebook
CB-03 Bagua Position Internal Mode Codebook
```

CB-01 提供：

```text
Bagua name
Bagua bits
外部五行狀態
Canonical Bagua enumeration order
```

CB-03 提供：

```text
lower position internal mode
upper position internal mode
```

CB-07 使用這些資訊形成：

```text
lower_regime_phrase
upper_regime_phrase
fused_regime_hexagram_text
```

---

## 3. SemanticHexagram 的定位

CB-07 的 namespace 是：

```text
SEMHEX-xx
```

它是語意參照層。

它可以被下列 Codebook 引用：

```text
CB-05 LogCode64 Codebook
CB-06 EpisodeCode64 Codebook
```

但不可與下列 namespace 混用：

```text
LOG-xx
EP-xx
```

例如：

```text
LOG-21 = LogCode64 type
EP-21 = EpisodeCode64 type
SEMHEX-21 = SemanticHexagram64 meaning
```

三者可以對應同一組上下卦，但不是同一個物件。

---

## 4. Canonical Enumeration Order

CB-07 使用 CB-01 的 canonical Bagua enumeration order：

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

64 個 SemanticHexagram 採 row-major 排列：

```text
lower_bagua 先固定，再依序排列 upper_bagua
```

因此：

```text
SEMHEX-01 = 乾乾
SEMHEX-02 = 乾離
...
SEMHEX-21 = 坎巽
```

---

## 5. Field Meaning

| Field | Meaning |
|---|---|
| semantic_hexagram_id | SEMHEX-xx |
| semantic_code_name | lower_bagua + upper_bagua |
| six_bit_code | lower_bits + upper_bits |
| lower_regime_phrase | 下卦 Regime 說明 |
| upper_regime_phrase | 上卦 Regime 說明 |
| fused_regime_hexagram_text | 上下卦融合 Regime 卦辭 |
| fused_semantic_summary | 短語意摘要 |
| yi_hexagram_name | 易象參考名 |
| yi_hexagram_plain_text | 系統用白話說明 |

注意：

```text
yi_hexagram_plain_text 是系統語意輔助說明，不作傳統經文引用。
```

---

## 6. SemanticHexagram64 Quick Lookup Table

| Semantic ID | Name | 6-bit Code | Lower | Upper | Fused Semantic Summary | Yi Reference |
|---|---|---:|---|---|---|---|
| SEMHEX-01 | 乾乾 | 111111 | 乾 | 乾 | 大局洞察的自我穩定與再確認 | 乾卦 |
| SEMHEX-02 | 乾離 | 111101 | 乾 | 離 | 從大局洞察走向明辨聚焦 | 大有卦 |
| SEMHEX-03 | 乾坎 | 111010 | 乾 | 坎 | 從大局洞察回到風險求生 | 需卦 |
| SEMHEX-04 | 乾坤 | 111000 | 乾 | 坤 | 從大局洞察走向承載蓄勢 | 泰卦 |
| SEMHEX-05 | 乾巽 | 111110 | 乾 | 巽 | 從大局洞察走向成長滲透 | 小畜卦 |
| SEMHEX-06 | 乾艮 | 111100 | 乾 | 艮 | 從大局洞察走向邊界止步 | 大畜卦 |
| SEMHEX-07 | 乾震 | 111001 | 乾 | 震 | 從大局洞察走向啟動突破 | 大壯卦 |
| SEMHEX-08 | 乾兌 | 111011 | 乾 | 兌 | 從大局洞察走向交流釋放 | 夬卦 |
| SEMHEX-09 | 離乾 | 101111 | 離 | 乾 | 從明辨聚焦走向大局洞察 | 同人卦 |
| SEMHEX-10 | 離離 | 101101 | 離 | 離 | 明辨聚焦的自我穩定與再確認 | 離卦 |
| SEMHEX-11 | 離坎 | 101010 | 離 | 坎 | 從明辨聚焦走向求生探索 | 既濟卦 |
| SEMHEX-12 | 離坤 | 101000 | 離 | 坤 | 從明辨聚焦走向承載蓄勢 | 明夷卦 |
| SEMHEX-13 | 離巽 | 101110 | 離 | 巽 | 從明辨聚焦走向成長滲透 | 家人卦 |
| SEMHEX-14 | 離艮 | 101100 | 離 | 艮 | 從明辨聚焦走向邊界止步 | 賁卦 |
| SEMHEX-15 | 離震 | 101001 | 離 | 震 | 從明辨聚焦走向啟動突破 | 豐卦 |
| SEMHEX-16 | 離兌 | 101011 | 離 | 兌 | 從明辨聚焦轉為交流釋放 | 革卦 |
| SEMHEX-17 | 坎乾 | 010111 | 坎 | 乾 | 從求生探索升級為大局洞察 | 訟卦 |
| SEMHEX-18 | 坎離 | 010101 | 坎 | 離 | 從求生探索走向明辨聚焦 | 未濟卦 |
| SEMHEX-19 | 坎坎 | 010010 | 坎 | 坎 | 求生探索的自我穩定與再確認 | 坎卦 |
| SEMHEX-20 | 坎坤 | 010000 | 坎 | 坤 | 從求生探索走向承載蓄勢 | 師卦 |
| SEMHEX-21 | 坎巽 | 010110 | 坎 | 巽 | 從求生探索找到成長路徑 | 渙卦 |
| SEMHEX-22 | 坎艮 | 010100 | 坎 | 艮 | 從求生探索走向邊界止步 | 蒙卦 |
| SEMHEX-23 | 坎震 | 010001 | 坎 | 震 | 從求生探索走向啟動突破 | 解卦 |
| SEMHEX-24 | 坎兌 | 010011 | 坎 | 兌 | 從求生探索走向交流釋放 | 困卦 |
| SEMHEX-25 | 坤乾 | 000111 | 坤 | 乾 | 從承載蓄勢走向大局洞察 | 否卦 |
| SEMHEX-26 | 坤離 | 000101 | 坤 | 離 | 從承載蓄勢走向明辨聚焦 | 晉卦 |
| SEMHEX-27 | 坤坎 | 000010 | 坤 | 坎 | 從承載蓄勢走向求生探索 | 比卦 |
| SEMHEX-28 | 坤坤 | 000000 | 坤 | 坤 | 承載蓄勢的自我穩定與再確認 | 坤卦 |
| SEMHEX-29 | 坤巽 | 000110 | 坤 | 巽 | 從承載蓄勢走向成長滲透 | 觀卦 |
| SEMHEX-30 | 坤艮 | 000100 | 坤 | 艮 | 從承載蓄勢走向邊界止步 | 剝卦 |
| SEMHEX-31 | 坤震 | 000001 | 坤 | 震 | 從承載蓄勢轉為啟動突破 | 豫卦 |
| SEMHEX-32 | 坤兌 | 000011 | 坤 | 兌 | 從承載蓄勢走向交流釋放 | 萃卦 |
| SEMHEX-33 | 巽乾 | 110111 | 巽 | 乾 | 從成長滲透升級為大局洞察 | 姤卦 |
| SEMHEX-34 | 巽離 | 110101 | 巽 | 離 | 從成長滲透走向明辨聚焦 | 鼎卦 |
| SEMHEX-35 | 巽坎 | 110010 | 巽 | 坎 | 從成長滲透走向求生探索 | 井卦 |
| SEMHEX-36 | 巽坤 | 110000 | 巽 | 坤 | 從成長滲透走向承載蓄勢 | 升卦 |
| SEMHEX-37 | 巽巽 | 110110 | 巽 | 巽 | 成長滲透的自我穩定與再確認 | 巽卦 |
| SEMHEX-38 | 巽艮 | 110100 | 巽 | 艮 | 從成長滲透回到邊界修整 | 蠱卦 |
| SEMHEX-39 | 巽震 | 110001 | 巽 | 震 | 從成長滲透走向啟動突破 | 恆卦 |
| SEMHEX-40 | 巽兌 | 110011 | 巽 | 兌 | 從成長滲透走向交流釋放 | 大過卦 |
| SEMHEX-41 | 艮乾 | 100111 | 艮 | 乾 | 從邊界止步走向大局洞察 | 遯卦 |
| SEMHEX-42 | 艮離 | 100101 | 艮 | 離 | 從邊界止步走向明辨聚焦 | 旅卦 |
| SEMHEX-43 | 艮坎 | 100010 | 艮 | 坎 | 從邊界止步走向求生探索 | 蹇卦 |
| SEMHEX-44 | 艮坤 | 100000 | 艮 | 坤 | 從邊界止步走向承載蓄勢 | 謙卦 |
| SEMHEX-45 | 艮巽 | 100110 | 艮 | 巽 | 從邊界止步走向漸進成長 | 漸卦 |
| SEMHEX-46 | 艮艮 | 100100 | 艮 | 艮 | 邊界止步的自我穩定與再確認 | 艮卦 |
| SEMHEX-47 | 艮震 | 100001 | 艮 | 震 | 從邊界止步走向啟動突破 | 小過卦 |
| SEMHEX-48 | 艮兌 | 100011 | 艮 | 兌 | 從邊界止步走向交流釋放 | 咸卦 |
| SEMHEX-49 | 震乾 | 001111 | 震 | 乾 | 從啟動突破走向大局洞察 | 無妄卦 |
| SEMHEX-50 | 震離 | 001101 | 震 | 離 | 從啟動突破走向明辨聚焦 | 噬嗑卦 |
| SEMHEX-51 | 震坎 | 001010 | 震 | 坎 | 從啟動突破走向求生探索 | 屯卦 |
| SEMHEX-52 | 震坤 | 001000 | 震 | 坤 | 從啟動突破回到承載重整 | 復卦 |
| SEMHEX-53 | 震巽 | 001110 | 震 | 巽 | 從啟動突破走向成長滲透 | 益卦 |
| SEMHEX-54 | 震艮 | 001100 | 震 | 艮 | 從啟動突破走向邊界止步 | 頤卦 |
| SEMHEX-55 | 震震 | 001001 | 震 | 震 | 啟動突破的自我穩定與再確認 | 震卦 |
| SEMHEX-56 | 震兌 | 001011 | 震 | 兌 | 從啟動突破走向交流釋放 | 隨卦 |
| SEMHEX-57 | 兌乾 | 011111 | 兌 | 乾 | 從交流釋放走向大局洞察 | 履卦 |
| SEMHEX-58 | 兌離 | 011101 | 兌 | 離 | 從交流釋放回到明辨聚焦 | 睽卦 |
| SEMHEX-59 | 兌坎 | 011010 | 兌 | 坎 | 從交流釋放走向求生探索 | 節卦 |
| SEMHEX-60 | 兌坤 | 011000 | 兌 | 坤 | 從交流釋放走向承載蓄勢 | 臨卦 |
| SEMHEX-61 | 兌巽 | 011110 | 兌 | 巽 | 從交流釋放走向成長滲透 | 中孚卦 |
| SEMHEX-62 | 兌艮 | 011100 | 兌 | 艮 | 從交流釋放走向邊界止步 | 損卦 |
| SEMHEX-63 | 兌震 | 011001 | 兌 | 震 | 從交流釋放走向啟動突破 | 歸妹卦 |
| SEMHEX-64 | 兌兌 | 011011 | 兌 | 兌 | 交流釋放的自我穩定與再確認 | 兌卦 |

---

## 7. Machine-Readable Entries

```yaml
CB-07:
  workspace_name: 0714-MEMORY
  project_lineage: [Five-Element, VET-C]
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  depends_on:
    - CB-01
    - CB-03
  namespace: SEMHEX
  code_count: 64
  construction:
    six_bit_code: lower_bits + upper_bits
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
    - semantic_hexagram_id: SEMHEX-01
      semantic_code_name: 乾乾
      six_bit_code: "111111"
      lower_bagua: 乾
      upper_bagua: 乾
      lower_bits: "111"
      upper_bits: "111"
      lower_regime_phrase: 乾下卦：過水、過火、過木，混亂模式中的大局洞察
      upper_regime_phrase: 乾上卦：過水、過火、過木，專家模式中的大局洞察
      fused_regime_hexagram_text: 乾下卦：過水、過火、過木，混亂模式中的大局洞察；乾上卦：過水、過火、過木，專家模式中的大局洞察。融合卦辭：大局洞察的自我穩定與再確認。
      fused_semantic_summary: 大局洞察的自我穩定與再確認
      yi_hexagram_name: 乾卦
      yi_hexagram_plain_text: 乾卦作為語意參考，表示「大局洞察的自我穩定與再確認」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-02
      semantic_code_name: 乾離
      six_bit_code: "111101"
      lower_bagua: 乾
      upper_bagua: 離
      lower_bits: "111"
      upper_bits: "101"
      lower_regime_phrase: 乾下卦：過水、過火、過木，混亂模式中的大局洞察
      upper_regime_phrase: 離上卦：過水、缺火、過木，創造模式中的明辨聚焦
      fused_regime_hexagram_text: 乾下卦：過水、過火、過木，混亂模式中的大局洞察；離上卦：過水、缺火、過木，創造模式中的明辨聚焦。融合卦辭：從大局洞察走向明辨聚焦。
      fused_semantic_summary: 從大局洞察走向明辨聚焦
      yi_hexagram_name: 大有卦
      yi_hexagram_plain_text: 大有卦作為語意參考，表示「從大局洞察走向明辨聚焦」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-03
      semantic_code_name: 乾坎
      six_bit_code: "111010"
      lower_bagua: 乾
      upper_bagua: 坎
      lower_bits: "111"
      upper_bits: "010"
      lower_regime_phrase: 乾下卦：過水、過火、過木，混亂模式中的大局洞察
      upper_regime_phrase: 坎上卦：缺水、過火、缺木，專家模式中的求生探索
      fused_regime_hexagram_text: 乾下卦：過水、過火、過木，混亂模式中的大局洞察；坎上卦：缺水、過火、缺木，專家模式中的求生探索。融合卦辭：從大局洞察回到風險求生。
      fused_semantic_summary: 從大局洞察回到風險求生
      yi_hexagram_name: 需卦
      yi_hexagram_plain_text: 需卦作為語意參考，表示「從大局洞察回到風險求生」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-04
      semantic_code_name: 乾坤
      six_bit_code: "111000"
      lower_bagua: 乾
      upper_bagua: 坤
      lower_bits: "111"
      upper_bits: "000"
      lower_regime_phrase: 乾下卦：過水、過火、過木，混亂模式中的大局洞察
      upper_regime_phrase: 坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢
      fused_regime_hexagram_text: 乾下卦：過水、過火、過木，混亂模式中的大局洞察；坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢。融合卦辭：從大局洞察走向承載蓄勢。
      fused_semantic_summary: 從大局洞察走向承載蓄勢
      yi_hexagram_name: 泰卦
      yi_hexagram_plain_text: 泰卦作為語意參考，表示「從大局洞察走向承載蓄勢」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-05
      semantic_code_name: 乾巽
      six_bit_code: "111110"
      lower_bagua: 乾
      upper_bagua: 巽
      lower_bits: "111"
      upper_bits: "110"
      lower_regime_phrase: 乾下卦：過水、過火、過木，混亂模式中的大局洞察
      upper_regime_phrase: 巽上卦：過水、過火、缺木，專家模式中的成長滲透
      fused_regime_hexagram_text: 乾下卦：過水、過火、過木，混亂模式中的大局洞察；巽上卦：過水、過火、缺木，專家模式中的成長滲透。融合卦辭：從大局洞察走向成長滲透。
      fused_semantic_summary: 從大局洞察走向成長滲透
      yi_hexagram_name: 小畜卦
      yi_hexagram_plain_text: 小畜卦作為語意參考，表示「從大局洞察走向成長滲透」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-06
      semantic_code_name: 乾艮
      six_bit_code: "111100"
      lower_bagua: 乾
      upper_bagua: 艮
      lower_bits: "111"
      upper_bits: "100"
      lower_regime_phrase: 乾下卦：過水、過火、過木，混亂模式中的大局洞察
      upper_regime_phrase: 艮上卦：過水、缺火、缺木，專家模式中的邊界止步
      fused_regime_hexagram_text: 乾下卦：過水、過火、過木，混亂模式中的大局洞察；艮上卦：過水、缺火、缺木，專家模式中的邊界止步。融合卦辭：從大局洞察走向邊界止步。
      fused_semantic_summary: 從大局洞察走向邊界止步
      yi_hexagram_name: 大畜卦
      yi_hexagram_plain_text: 大畜卦作為語意參考，表示「從大局洞察走向邊界止步」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-07
      semantic_code_name: 乾震
      six_bit_code: "111001"
      lower_bagua: 乾
      upper_bagua: 震
      lower_bits: "111"
      upper_bits: "001"
      lower_regime_phrase: 乾下卦：過水、過火、過木，混亂模式中的大局洞察
      upper_regime_phrase: 震上卦：缺水、缺火、過木，專家模式中的啟動突破
      fused_regime_hexagram_text: 乾下卦：過水、過火、過木，混亂模式中的大局洞察；震上卦：缺水、缺火、過木，專家模式中的啟動突破。融合卦辭：從大局洞察走向啟動突破。
      fused_semantic_summary: 從大局洞察走向啟動突破
      yi_hexagram_name: 大壯卦
      yi_hexagram_plain_text: 大壯卦作為語意參考，表示「從大局洞察走向啟動突破」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-08
      semantic_code_name: 乾兌
      six_bit_code: "111011"
      lower_bagua: 乾
      upper_bagua: 兌
      lower_bits: "111"
      upper_bits: "011"
      lower_regime_phrase: 乾下卦：過水、過火、過木，混亂模式中的大局洞察
      upper_regime_phrase: 兌上卦：缺水、過火、過木，防守模式中的交流釋放
      fused_regime_hexagram_text: 乾下卦：過水、過火、過木，混亂模式中的大局洞察；兌上卦：缺水、過火、過木，防守模式中的交流釋放。融合卦辭：從大局洞察走向交流釋放。
      fused_semantic_summary: 從大局洞察走向交流釋放
      yi_hexagram_name: 夬卦
      yi_hexagram_plain_text: 夬卦作為語意參考，表示「從大局洞察走向交流釋放」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-09
      semantic_code_name: 離乾
      six_bit_code: "101111"
      lower_bagua: 離
      upper_bagua: 乾
      lower_bits: "101"
      upper_bits: "111"
      lower_regime_phrase: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦
      upper_regime_phrase: 乾上卦：過水、過火、過木，專家模式中的大局洞察
      fused_regime_hexagram_text: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦；乾上卦：過水、過火、過木，專家模式中的大局洞察。融合卦辭：從明辨聚焦走向大局洞察。
      fused_semantic_summary: 從明辨聚焦走向大局洞察
      yi_hexagram_name: 同人卦
      yi_hexagram_plain_text: 同人卦作為語意參考，表示「從明辨聚焦走向大局洞察」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-10
      semantic_code_name: 離離
      six_bit_code: "101101"
      lower_bagua: 離
      upper_bagua: 離
      lower_bits: "101"
      upper_bits: "101"
      lower_regime_phrase: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦
      upper_regime_phrase: 離上卦：過水、缺火、過木，創造模式中的明辨聚焦
      fused_regime_hexagram_text: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦；離上卦：過水、缺火、過木，創造模式中的明辨聚焦。融合卦辭：明辨聚焦的自我穩定與再確認。
      fused_semantic_summary: 明辨聚焦的自我穩定與再確認
      yi_hexagram_name: 離卦
      yi_hexagram_plain_text: 離卦作為語意參考，表示「明辨聚焦的自我穩定與再確認」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-11
      semantic_code_name: 離坎
      six_bit_code: "101010"
      lower_bagua: 離
      upper_bagua: 坎
      lower_bits: "101"
      upper_bits: "010"
      lower_regime_phrase: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦
      upper_regime_phrase: 坎上卦：缺水、過火、缺木，專家模式中的求生探索
      fused_regime_hexagram_text: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦；坎上卦：缺水、過火、缺木，專家模式中的求生探索。融合卦辭：從明辨聚焦走向求生探索。
      fused_semantic_summary: 從明辨聚焦走向求生探索
      yi_hexagram_name: 既濟卦
      yi_hexagram_plain_text: 既濟卦作為語意參考，表示「從明辨聚焦走向求生探索」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-12
      semantic_code_name: 離坤
      six_bit_code: "101000"
      lower_bagua: 離
      upper_bagua: 坤
      lower_bits: "101"
      upper_bits: "000"
      lower_regime_phrase: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦
      upper_regime_phrase: 坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢
      fused_regime_hexagram_text: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦；坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢。融合卦辭：從明辨聚焦走向承載蓄勢。
      fused_semantic_summary: 從明辨聚焦走向承載蓄勢
      yi_hexagram_name: 明夷卦
      yi_hexagram_plain_text: 明夷卦作為語意參考，表示「從明辨聚焦走向承載蓄勢」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-13
      semantic_code_name: 離巽
      six_bit_code: "101110"
      lower_bagua: 離
      upper_bagua: 巽
      lower_bits: "101"
      upper_bits: "110"
      lower_regime_phrase: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦
      upper_regime_phrase: 巽上卦：過水、過火、缺木，專家模式中的成長滲透
      fused_regime_hexagram_text: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦；巽上卦：過水、過火、缺木，專家模式中的成長滲透。融合卦辭：從明辨聚焦走向成長滲透。
      fused_semantic_summary: 從明辨聚焦走向成長滲透
      yi_hexagram_name: 家人卦
      yi_hexagram_plain_text: 家人卦作為語意參考，表示「從明辨聚焦走向成長滲透」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-14
      semantic_code_name: 離艮
      six_bit_code: "101100"
      lower_bagua: 離
      upper_bagua: 艮
      lower_bits: "101"
      upper_bits: "100"
      lower_regime_phrase: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦
      upper_regime_phrase: 艮上卦：過水、缺火、缺木，專家模式中的邊界止步
      fused_regime_hexagram_text: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦；艮上卦：過水、缺火、缺木，專家模式中的邊界止步。融合卦辭：從明辨聚焦走向邊界止步。
      fused_semantic_summary: 從明辨聚焦走向邊界止步
      yi_hexagram_name: 賁卦
      yi_hexagram_plain_text: 賁卦作為語意參考，表示「從明辨聚焦走向邊界止步」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-15
      semantic_code_name: 離震
      six_bit_code: "101001"
      lower_bagua: 離
      upper_bagua: 震
      lower_bits: "101"
      upper_bits: "001"
      lower_regime_phrase: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦
      upper_regime_phrase: 震上卦：缺水、缺火、過木，專家模式中的啟動突破
      fused_regime_hexagram_text: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦；震上卦：缺水、缺火、過木，專家模式中的啟動突破。融合卦辭：從明辨聚焦走向啟動突破。
      fused_semantic_summary: 從明辨聚焦走向啟動突破
      yi_hexagram_name: 豐卦
      yi_hexagram_plain_text: 豐卦作為語意參考，表示「從明辨聚焦走向啟動突破」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-16
      semantic_code_name: 離兌
      six_bit_code: "101011"
      lower_bagua: 離
      upper_bagua: 兌
      lower_bits: "101"
      upper_bits: "011"
      lower_regime_phrase: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦
      upper_regime_phrase: 兌上卦：缺水、過火、過木，防守模式中的交流釋放
      fused_regime_hexagram_text: 離下卦：過水、缺火、過木，混亂模式中的明辨聚焦；兌上卦：缺水、過火、過木，防守模式中的交流釋放。融合卦辭：從明辨聚焦轉為交流釋放。
      fused_semantic_summary: 從明辨聚焦轉為交流釋放
      yi_hexagram_name: 革卦
      yi_hexagram_plain_text: 革卦作為語意參考，表示「從明辨聚焦轉為交流釋放」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-17
      semantic_code_name: 坎乾
      six_bit_code: "010111"
      lower_bagua: 坎
      upper_bagua: 乾
      lower_bits: "010"
      upper_bits: "111"
      lower_regime_phrase: 坎下卦：缺水、過火、缺木，防守模式中的求生探索
      upper_regime_phrase: 乾上卦：過水、過火、過木，專家模式中的大局洞察
      fused_regime_hexagram_text: 坎下卦：缺水、過火、缺木，防守模式中的求生探索；乾上卦：過水、過火、過木，專家模式中的大局洞察。融合卦辭：從求生探索升級為大局洞察。
      fused_semantic_summary: 從求生探索升級為大局洞察
      yi_hexagram_name: 訟卦
      yi_hexagram_plain_text: 訟卦作為語意參考，表示「從求生探索升級為大局洞察」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-18
      semantic_code_name: 坎離
      six_bit_code: "010101"
      lower_bagua: 坎
      upper_bagua: 離
      lower_bits: "010"
      upper_bits: "101"
      lower_regime_phrase: 坎下卦：缺水、過火、缺木，防守模式中的求生探索
      upper_regime_phrase: 離上卦：過水、缺火、過木，創造模式中的明辨聚焦
      fused_regime_hexagram_text: 坎下卦：缺水、過火、缺木，防守模式中的求生探索；離上卦：過水、缺火、過木，創造模式中的明辨聚焦。融合卦辭：從求生探索走向明辨聚焦。
      fused_semantic_summary: 從求生探索走向明辨聚焦
      yi_hexagram_name: 未濟卦
      yi_hexagram_plain_text: 未濟卦作為語意參考，表示「從求生探索走向明辨聚焦」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-19
      semantic_code_name: 坎坎
      six_bit_code: "010010"
      lower_bagua: 坎
      upper_bagua: 坎
      lower_bits: "010"
      upper_bits: "010"
      lower_regime_phrase: 坎下卦：缺水、過火、缺木，防守模式中的求生探索
      upper_regime_phrase: 坎上卦：缺水、過火、缺木，專家模式中的求生探索
      fused_regime_hexagram_text: 坎下卦：缺水、過火、缺木，防守模式中的求生探索；坎上卦：缺水、過火、缺木，專家模式中的求生探索。融合卦辭：求生探索的自我穩定與再確認。
      fused_semantic_summary: 求生探索的自我穩定與再確認
      yi_hexagram_name: 坎卦
      yi_hexagram_plain_text: 坎卦作為語意參考，表示「求生探索的自我穩定與再確認」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-20
      semantic_code_name: 坎坤
      six_bit_code: "010000"
      lower_bagua: 坎
      upper_bagua: 坤
      lower_bits: "010"
      upper_bits: "000"
      lower_regime_phrase: 坎下卦：缺水、過火、缺木，防守模式中的求生探索
      upper_regime_phrase: 坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢
      fused_regime_hexagram_text: 坎下卦：缺水、過火、缺木，防守模式中的求生探索；坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢。融合卦辭：從求生探索走向承載蓄勢。
      fused_semantic_summary: 從求生探索走向承載蓄勢
      yi_hexagram_name: 師卦
      yi_hexagram_plain_text: 師卦作為語意參考，表示「從求生探索走向承載蓄勢」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-21
      semantic_code_name: 坎巽
      six_bit_code: "010110"
      lower_bagua: 坎
      upper_bagua: 巽
      lower_bits: "010"
      upper_bits: "110"
      lower_regime_phrase: 坎下卦：缺水、過火、缺木，防守模式中的求生探索
      upper_regime_phrase: 巽上卦：過水、過火、缺木，專家模式中的成長滲透
      fused_regime_hexagram_text: 坎下卦：缺水、過火、缺木，防守模式中的求生探索；巽上卦：過水、過火、缺木，專家模式中的成長滲透。融合卦辭：從求生探索找到成長路徑。
      fused_semantic_summary: 從求生探索找到成長路徑
      yi_hexagram_name: 渙卦
      yi_hexagram_plain_text: 渙卦作為語意參考，表示「從求生探索找到成長路徑」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-22
      semantic_code_name: 坎艮
      six_bit_code: "010100"
      lower_bagua: 坎
      upper_bagua: 艮
      lower_bits: "010"
      upper_bits: "100"
      lower_regime_phrase: 坎下卦：缺水、過火、缺木，防守模式中的求生探索
      upper_regime_phrase: 艮上卦：過水、缺火、缺木，專家模式中的邊界止步
      fused_regime_hexagram_text: 坎下卦：缺水、過火、缺木，防守模式中的求生探索；艮上卦：過水、缺火、缺木，專家模式中的邊界止步。融合卦辭：從求生探索走向邊界止步。
      fused_semantic_summary: 從求生探索走向邊界止步
      yi_hexagram_name: 蒙卦
      yi_hexagram_plain_text: 蒙卦作為語意參考，表示「從求生探索走向邊界止步」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-23
      semantic_code_name: 坎震
      six_bit_code: "010001"
      lower_bagua: 坎
      upper_bagua: 震
      lower_bits: "010"
      upper_bits: "001"
      lower_regime_phrase: 坎下卦：缺水、過火、缺木，防守模式中的求生探索
      upper_regime_phrase: 震上卦：缺水、缺火、過木，專家模式中的啟動突破
      fused_regime_hexagram_text: 坎下卦：缺水、過火、缺木，防守模式中的求生探索；震上卦：缺水、缺火、過木，專家模式中的啟動突破。融合卦辭：從求生探索走向啟動突破。
      fused_semantic_summary: 從求生探索走向啟動突破
      yi_hexagram_name: 解卦
      yi_hexagram_plain_text: 解卦作為語意參考，表示「從求生探索走向啟動突破」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-24
      semantic_code_name: 坎兌
      six_bit_code: "010011"
      lower_bagua: 坎
      upper_bagua: 兌
      lower_bits: "010"
      upper_bits: "011"
      lower_regime_phrase: 坎下卦：缺水、過火、缺木，防守模式中的求生探索
      upper_regime_phrase: 兌上卦：缺水、過火、過木，防守模式中的交流釋放
      fused_regime_hexagram_text: 坎下卦：缺水、過火、缺木，防守模式中的求生探索；兌上卦：缺水、過火、過木，防守模式中的交流釋放。融合卦辭：從求生探索走向交流釋放。
      fused_semantic_summary: 從求生探索走向交流釋放
      yi_hexagram_name: 困卦
      yi_hexagram_plain_text: 困卦作為語意參考，表示「從求生探索走向交流釋放」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-25
      semantic_code_name: 坤乾
      six_bit_code: "000111"
      lower_bagua: 坤
      upper_bagua: 乾
      lower_bits: "000"
      upper_bits: "111"
      lower_regime_phrase: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢
      upper_regime_phrase: 乾上卦：過水、過火、過木，專家模式中的大局洞察
      fused_regime_hexagram_text: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢；乾上卦：過水、過火、過木，專家模式中的大局洞察。融合卦辭：從承載蓄勢走向大局洞察。
      fused_semantic_summary: 從承載蓄勢走向大局洞察
      yi_hexagram_name: 否卦
      yi_hexagram_plain_text: 否卦作為語意參考，表示「從承載蓄勢走向大局洞察」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-26
      semantic_code_name: 坤離
      six_bit_code: "000101"
      lower_bagua: 坤
      upper_bagua: 離
      lower_bits: "000"
      upper_bits: "101"
      lower_regime_phrase: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢
      upper_regime_phrase: 離上卦：過水、缺火、過木，創造模式中的明辨聚焦
      fused_regime_hexagram_text: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢；離上卦：過水、缺火、過木，創造模式中的明辨聚焦。融合卦辭：從承載蓄勢走向明辨聚焦。
      fused_semantic_summary: 從承載蓄勢走向明辨聚焦
      yi_hexagram_name: 晉卦
      yi_hexagram_plain_text: 晉卦作為語意參考，表示「從承載蓄勢走向明辨聚焦」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-27
      semantic_code_name: 坤坎
      six_bit_code: "000010"
      lower_bagua: 坤
      upper_bagua: 坎
      lower_bits: "000"
      upper_bits: "010"
      lower_regime_phrase: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢
      upper_regime_phrase: 坎上卦：缺水、過火、缺木，專家模式中的求生探索
      fused_regime_hexagram_text: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢；坎上卦：缺水、過火、缺木，專家模式中的求生探索。融合卦辭：從承載蓄勢走向求生探索。
      fused_semantic_summary: 從承載蓄勢走向求生探索
      yi_hexagram_name: 比卦
      yi_hexagram_plain_text: 比卦作為語意參考，表示「從承載蓄勢走向求生探索」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-28
      semantic_code_name: 坤坤
      six_bit_code: "000000"
      lower_bagua: 坤
      upper_bagua: 坤
      lower_bits: "000"
      upper_bits: "000"
      lower_regime_phrase: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢
      upper_regime_phrase: 坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢
      fused_regime_hexagram_text: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢；坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢。融合卦辭：承載蓄勢的自我穩定與再確認。
      fused_semantic_summary: 承載蓄勢的自我穩定與再確認
      yi_hexagram_name: 坤卦
      yi_hexagram_plain_text: 坤卦作為語意參考，表示「承載蓄勢的自我穩定與再確認」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-29
      semantic_code_name: 坤巽
      six_bit_code: "000110"
      lower_bagua: 坤
      upper_bagua: 巽
      lower_bits: "000"
      upper_bits: "110"
      lower_regime_phrase: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢
      upper_regime_phrase: 巽上卦：過水、過火、缺木，專家模式中的成長滲透
      fused_regime_hexagram_text: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢；巽上卦：過水、過火、缺木，專家模式中的成長滲透。融合卦辭：從承載蓄勢走向成長滲透。
      fused_semantic_summary: 從承載蓄勢走向成長滲透
      yi_hexagram_name: 觀卦
      yi_hexagram_plain_text: 觀卦作為語意參考，表示「從承載蓄勢走向成長滲透」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-30
      semantic_code_name: 坤艮
      six_bit_code: "000100"
      lower_bagua: 坤
      upper_bagua: 艮
      lower_bits: "000"
      upper_bits: "100"
      lower_regime_phrase: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢
      upper_regime_phrase: 艮上卦：過水、缺火、缺木，專家模式中的邊界止步
      fused_regime_hexagram_text: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢；艮上卦：過水、缺火、缺木，專家模式中的邊界止步。融合卦辭：從承載蓄勢走向邊界止步。
      fused_semantic_summary: 從承載蓄勢走向邊界止步
      yi_hexagram_name: 剝卦
      yi_hexagram_plain_text: 剝卦作為語意參考，表示「從承載蓄勢走向邊界止步」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-31
      semantic_code_name: 坤震
      six_bit_code: "000001"
      lower_bagua: 坤
      upper_bagua: 震
      lower_bits: "000"
      upper_bits: "001"
      lower_regime_phrase: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢
      upper_regime_phrase: 震上卦：缺水、缺火、過木，專家模式中的啟動突破
      fused_regime_hexagram_text: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢；震上卦：缺水、缺火、過木，專家模式中的啟動突破。融合卦辭：從承載蓄勢轉為啟動突破。
      fused_semantic_summary: 從承載蓄勢轉為啟動突破
      yi_hexagram_name: 豫卦
      yi_hexagram_plain_text: 豫卦作為語意參考，表示「從承載蓄勢轉為啟動突破」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-32
      semantic_code_name: 坤兌
      six_bit_code: "000011"
      lower_bagua: 坤
      upper_bagua: 兌
      lower_bits: "000"
      upper_bits: "011"
      lower_regime_phrase: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢
      upper_regime_phrase: 兌上卦：缺水、過火、過木，防守模式中的交流釋放
      fused_regime_hexagram_text: 坤下卦：缺水、缺火、缺木，混亂模式中的承載蓄勢；兌上卦：缺水、過火、過木，防守模式中的交流釋放。融合卦辭：從承載蓄勢走向交流釋放。
      fused_semantic_summary: 從承載蓄勢走向交流釋放
      yi_hexagram_name: 萃卦
      yi_hexagram_plain_text: 萃卦作為語意參考，表示「從承載蓄勢走向交流釋放」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-33
      semantic_code_name: 巽乾
      six_bit_code: "110111"
      lower_bagua: 巽
      upper_bagua: 乾
      lower_bits: "110"
      upper_bits: "111"
      lower_regime_phrase: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透
      upper_regime_phrase: 乾上卦：過水、過火、過木，專家模式中的大局洞察
      fused_regime_hexagram_text: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透；乾上卦：過水、過火、過木，專家模式中的大局洞察。融合卦辭：從成長滲透升級為大局洞察。
      fused_semantic_summary: 從成長滲透升級為大局洞察
      yi_hexagram_name: 姤卦
      yi_hexagram_plain_text: 姤卦作為語意參考，表示「從成長滲透升級為大局洞察」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-34
      semantic_code_name: 巽離
      six_bit_code: "110101"
      lower_bagua: 巽
      upper_bagua: 離
      lower_bits: "110"
      upper_bits: "101"
      lower_regime_phrase: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透
      upper_regime_phrase: 離上卦：過水、缺火、過木，創造模式中的明辨聚焦
      fused_regime_hexagram_text: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透；離上卦：過水、缺火、過木，創造模式中的明辨聚焦。融合卦辭：從成長滲透走向明辨聚焦。
      fused_semantic_summary: 從成長滲透走向明辨聚焦
      yi_hexagram_name: 鼎卦
      yi_hexagram_plain_text: 鼎卦作為語意參考，表示「從成長滲透走向明辨聚焦」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-35
      semantic_code_name: 巽坎
      six_bit_code: "110010"
      lower_bagua: 巽
      upper_bagua: 坎
      lower_bits: "110"
      upper_bits: "010"
      lower_regime_phrase: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透
      upper_regime_phrase: 坎上卦：缺水、過火、缺木，專家模式中的求生探索
      fused_regime_hexagram_text: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透；坎上卦：缺水、過火、缺木，專家模式中的求生探索。融合卦辭：從成長滲透走向求生探索。
      fused_semantic_summary: 從成長滲透走向求生探索
      yi_hexagram_name: 井卦
      yi_hexagram_plain_text: 井卦作為語意參考，表示「從成長滲透走向求生探索」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-36
      semantic_code_name: 巽坤
      six_bit_code: "110000"
      lower_bagua: 巽
      upper_bagua: 坤
      lower_bits: "110"
      upper_bits: "000"
      lower_regime_phrase: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透
      upper_regime_phrase: 坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢
      fused_regime_hexagram_text: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透；坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢。融合卦辭：從成長滲透走向承載蓄勢。
      fused_semantic_summary: 從成長滲透走向承載蓄勢
      yi_hexagram_name: 升卦
      yi_hexagram_plain_text: 升卦作為語意參考，表示「從成長滲透走向承載蓄勢」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-37
      semantic_code_name: 巽巽
      six_bit_code: "110110"
      lower_bagua: 巽
      upper_bagua: 巽
      lower_bits: "110"
      upper_bits: "110"
      lower_regime_phrase: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透
      upper_regime_phrase: 巽上卦：過水、過火、缺木，專家模式中的成長滲透
      fused_regime_hexagram_text: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透；巽上卦：過水、過火、缺木，專家模式中的成長滲透。融合卦辭：成長滲透的自我穩定與再確認。
      fused_semantic_summary: 成長滲透的自我穩定與再確認
      yi_hexagram_name: 巽卦
      yi_hexagram_plain_text: 巽卦作為語意參考，表示「成長滲透的自我穩定與再確認」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-38
      semantic_code_name: 巽艮
      six_bit_code: "110100"
      lower_bagua: 巽
      upper_bagua: 艮
      lower_bits: "110"
      upper_bits: "100"
      lower_regime_phrase: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透
      upper_regime_phrase: 艮上卦：過水、缺火、缺木，專家模式中的邊界止步
      fused_regime_hexagram_text: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透；艮上卦：過水、缺火、缺木，專家模式中的邊界止步。融合卦辭：從成長滲透回到邊界修整。
      fused_semantic_summary: 從成長滲透回到邊界修整
      yi_hexagram_name: 蠱卦
      yi_hexagram_plain_text: 蠱卦作為語意參考，表示「從成長滲透回到邊界修整」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-39
      semantic_code_name: 巽震
      six_bit_code: "110001"
      lower_bagua: 巽
      upper_bagua: 震
      lower_bits: "110"
      upper_bits: "001"
      lower_regime_phrase: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透
      upper_regime_phrase: 震上卦：缺水、缺火、過木，專家模式中的啟動突破
      fused_regime_hexagram_text: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透；震上卦：缺水、缺火、過木，專家模式中的啟動突破。融合卦辭：從成長滲透走向啟動突破。
      fused_semantic_summary: 從成長滲透走向啟動突破
      yi_hexagram_name: 恆卦
      yi_hexagram_plain_text: 恆卦作為語意參考，表示「從成長滲透走向啟動突破」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-40
      semantic_code_name: 巽兌
      six_bit_code: "110011"
      lower_bagua: 巽
      upper_bagua: 兌
      lower_bits: "110"
      upper_bits: "011"
      lower_regime_phrase: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透
      upper_regime_phrase: 兌上卦：缺水、過火、過木，防守模式中的交流釋放
      fused_regime_hexagram_text: 巽下卦：過水、過火、缺木，混亂模式中的成長滲透；兌上卦：缺水、過火、過木，防守模式中的交流釋放。融合卦辭：從成長滲透走向交流釋放。
      fused_semantic_summary: 從成長滲透走向交流釋放
      yi_hexagram_name: 大過卦
      yi_hexagram_plain_text: 大過卦作為語意參考，表示「從成長滲透走向交流釋放」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-41
      semantic_code_name: 艮乾
      six_bit_code: "100111"
      lower_bagua: 艮
      upper_bagua: 乾
      lower_bits: "100"
      upper_bits: "111"
      lower_regime_phrase: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步
      upper_regime_phrase: 乾上卦：過水、過火、過木，專家模式中的大局洞察
      fused_regime_hexagram_text: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步；乾上卦：過水、過火、過木，專家模式中的大局洞察。融合卦辭：從邊界止步走向大局洞察。
      fused_semantic_summary: 從邊界止步走向大局洞察
      yi_hexagram_name: 遯卦
      yi_hexagram_plain_text: 遯卦作為語意參考，表示「從邊界止步走向大局洞察」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-42
      semantic_code_name: 艮離
      six_bit_code: "100101"
      lower_bagua: 艮
      upper_bagua: 離
      lower_bits: "100"
      upper_bits: "101"
      lower_regime_phrase: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步
      upper_regime_phrase: 離上卦：過水、缺火、過木，創造模式中的明辨聚焦
      fused_regime_hexagram_text: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步；離上卦：過水、缺火、過木，創造模式中的明辨聚焦。融合卦辭：從邊界止步走向明辨聚焦。
      fused_semantic_summary: 從邊界止步走向明辨聚焦
      yi_hexagram_name: 旅卦
      yi_hexagram_plain_text: 旅卦作為語意參考，表示「從邊界止步走向明辨聚焦」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-43
      semantic_code_name: 艮坎
      six_bit_code: "100010"
      lower_bagua: 艮
      upper_bagua: 坎
      lower_bits: "100"
      upper_bits: "010"
      lower_regime_phrase: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步
      upper_regime_phrase: 坎上卦：缺水、過火、缺木，專家模式中的求生探索
      fused_regime_hexagram_text: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步；坎上卦：缺水、過火、缺木，專家模式中的求生探索。融合卦辭：從邊界止步走向求生探索。
      fused_semantic_summary: 從邊界止步走向求生探索
      yi_hexagram_name: 蹇卦
      yi_hexagram_plain_text: 蹇卦作為語意參考，表示「從邊界止步走向求生探索」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-44
      semantic_code_name: 艮坤
      six_bit_code: "100000"
      lower_bagua: 艮
      upper_bagua: 坤
      lower_bits: "100"
      upper_bits: "000"
      lower_regime_phrase: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步
      upper_regime_phrase: 坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢
      fused_regime_hexagram_text: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步；坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢。融合卦辭：從邊界止步走向承載蓄勢。
      fused_semantic_summary: 從邊界止步走向承載蓄勢
      yi_hexagram_name: 謙卦
      yi_hexagram_plain_text: 謙卦作為語意參考，表示「從邊界止步走向承載蓄勢」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-45
      semantic_code_name: 艮巽
      six_bit_code: "100110"
      lower_bagua: 艮
      upper_bagua: 巽
      lower_bits: "100"
      upper_bits: "110"
      lower_regime_phrase: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步
      upper_regime_phrase: 巽上卦：過水、過火、缺木，專家模式中的成長滲透
      fused_regime_hexagram_text: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步；巽上卦：過水、過火、缺木，專家模式中的成長滲透。融合卦辭：從邊界止步走向漸進成長。
      fused_semantic_summary: 從邊界止步走向漸進成長
      yi_hexagram_name: 漸卦
      yi_hexagram_plain_text: 漸卦作為語意參考，表示「從邊界止步走向漸進成長」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-46
      semantic_code_name: 艮艮
      six_bit_code: "100100"
      lower_bagua: 艮
      upper_bagua: 艮
      lower_bits: "100"
      upper_bits: "100"
      lower_regime_phrase: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步
      upper_regime_phrase: 艮上卦：過水、缺火、缺木，專家模式中的邊界止步
      fused_regime_hexagram_text: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步；艮上卦：過水、缺火、缺木，專家模式中的邊界止步。融合卦辭：邊界止步的自我穩定與再確認。
      fused_semantic_summary: 邊界止步的自我穩定與再確認
      yi_hexagram_name: 艮卦
      yi_hexagram_plain_text: 艮卦作為語意參考，表示「邊界止步的自我穩定與再確認」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-47
      semantic_code_name: 艮震
      six_bit_code: "100001"
      lower_bagua: 艮
      upper_bagua: 震
      lower_bits: "100"
      upper_bits: "001"
      lower_regime_phrase: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步
      upper_regime_phrase: 震上卦：缺水、缺火、過木，專家模式中的啟動突破
      fused_regime_hexagram_text: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步；震上卦：缺水、缺火、過木，專家模式中的啟動突破。融合卦辭：從邊界止步走向啟動突破。
      fused_semantic_summary: 從邊界止步走向啟動突破
      yi_hexagram_name: 小過卦
      yi_hexagram_plain_text: 小過卦作為語意參考，表示「從邊界止步走向啟動突破」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-48
      semantic_code_name: 艮兌
      six_bit_code: "100011"
      lower_bagua: 艮
      upper_bagua: 兌
      lower_bits: "100"
      upper_bits: "011"
      lower_regime_phrase: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步
      upper_regime_phrase: 兌上卦：缺水、過火、過木，防守模式中的交流釋放
      fused_regime_hexagram_text: 艮下卦：過水、缺火、缺木，創造模式中的邊界止步；兌上卦：缺水、過火、過木，防守模式中的交流釋放。融合卦辭：從邊界止步走向交流釋放。
      fused_semantic_summary: 從邊界止步走向交流釋放
      yi_hexagram_name: 咸卦
      yi_hexagram_plain_text: 咸卦作為語意參考，表示「從邊界止步走向交流釋放」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-49
      semantic_code_name: 震乾
      six_bit_code: "001111"
      lower_bagua: 震
      upper_bagua: 乾
      lower_bits: "001"
      upper_bits: "111"
      lower_regime_phrase: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破
      upper_regime_phrase: 乾上卦：過水、過火、過木，專家模式中的大局洞察
      fused_regime_hexagram_text: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破；乾上卦：過水、過火、過木，專家模式中的大局洞察。融合卦辭：從啟動突破走向大局洞察。
      fused_semantic_summary: 從啟動突破走向大局洞察
      yi_hexagram_name: 無妄卦
      yi_hexagram_plain_text: 無妄卦作為語意參考，表示「從啟動突破走向大局洞察」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-50
      semantic_code_name: 震離
      six_bit_code: "001101"
      lower_bagua: 震
      upper_bagua: 離
      lower_bits: "001"
      upper_bits: "101"
      lower_regime_phrase: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破
      upper_regime_phrase: 離上卦：過水、缺火、過木，創造模式中的明辨聚焦
      fused_regime_hexagram_text: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破；離上卦：過水、缺火、過木，創造模式中的明辨聚焦。融合卦辭：從啟動突破走向明辨聚焦。
      fused_semantic_summary: 從啟動突破走向明辨聚焦
      yi_hexagram_name: 噬嗑卦
      yi_hexagram_plain_text: 噬嗑卦作為語意參考，表示「從啟動突破走向明辨聚焦」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-51
      semantic_code_name: 震坎
      six_bit_code: "001010"
      lower_bagua: 震
      upper_bagua: 坎
      lower_bits: "001"
      upper_bits: "010"
      lower_regime_phrase: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破
      upper_regime_phrase: 坎上卦：缺水、過火、缺木，專家模式中的求生探索
      fused_regime_hexagram_text: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破；坎上卦：缺水、過火、缺木，專家模式中的求生探索。融合卦辭：從啟動突破走向求生探索。
      fused_semantic_summary: 從啟動突破走向求生探索
      yi_hexagram_name: 屯卦
      yi_hexagram_plain_text: 屯卦作為語意參考，表示「從啟動突破走向求生探索」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-52
      semantic_code_name: 震坤
      six_bit_code: "001000"
      lower_bagua: 震
      upper_bagua: 坤
      lower_bits: "001"
      upper_bits: "000"
      lower_regime_phrase: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破
      upper_regime_phrase: 坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢
      fused_regime_hexagram_text: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破；坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢。融合卦辭：從啟動突破回到承載重整。
      fused_semantic_summary: 從啟動突破回到承載重整
      yi_hexagram_name: 復卦
      yi_hexagram_plain_text: 復卦作為語意參考，表示「從啟動突破回到承載重整」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-53
      semantic_code_name: 震巽
      six_bit_code: "001110"
      lower_bagua: 震
      upper_bagua: 巽
      lower_bits: "001"
      upper_bits: "110"
      lower_regime_phrase: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破
      upper_regime_phrase: 巽上卦：過水、過火、缺木，專家模式中的成長滲透
      fused_regime_hexagram_text: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破；巽上卦：過水、過火、缺木，專家模式中的成長滲透。融合卦辭：從啟動突破走向成長滲透。
      fused_semantic_summary: 從啟動突破走向成長滲透
      yi_hexagram_name: 益卦
      yi_hexagram_plain_text: 益卦作為語意參考，表示「從啟動突破走向成長滲透」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-54
      semantic_code_name: 震艮
      six_bit_code: "001100"
      lower_bagua: 震
      upper_bagua: 艮
      lower_bits: "001"
      upper_bits: "100"
      lower_regime_phrase: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破
      upper_regime_phrase: 艮上卦：過水、缺火、缺木，專家模式中的邊界止步
      fused_regime_hexagram_text: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破；艮上卦：過水、缺火、缺木，專家模式中的邊界止步。融合卦辭：從啟動突破走向邊界止步。
      fused_semantic_summary: 從啟動突破走向邊界止步
      yi_hexagram_name: 頤卦
      yi_hexagram_plain_text: 頤卦作為語意參考，表示「從啟動突破走向邊界止步」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-55
      semantic_code_name: 震震
      six_bit_code: "001001"
      lower_bagua: 震
      upper_bagua: 震
      lower_bits: "001"
      upper_bits: "001"
      lower_regime_phrase: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破
      upper_regime_phrase: 震上卦：缺水、缺火、過木，專家模式中的啟動突破
      fused_regime_hexagram_text: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破；震上卦：缺水、缺火、過木，專家模式中的啟動突破。融合卦辭：啟動突破的自我穩定與再確認。
      fused_semantic_summary: 啟動突破的自我穩定與再確認
      yi_hexagram_name: 震卦
      yi_hexagram_plain_text: 震卦作為語意參考，表示「啟動突破的自我穩定與再確認」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-56
      semantic_code_name: 震兌
      six_bit_code: "001011"
      lower_bagua: 震
      upper_bagua: 兌
      lower_bits: "001"
      upper_bits: "011"
      lower_regime_phrase: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破
      upper_regime_phrase: 兌上卦：缺水、過火、過木，防守模式中的交流釋放
      fused_regime_hexagram_text: 震下卦：缺水、缺火、過木，混亂模式中的啟動突破；兌上卦：缺水、過火、過木，防守模式中的交流釋放。融合卦辭：從啟動突破走向交流釋放。
      fused_semantic_summary: 從啟動突破走向交流釋放
      yi_hexagram_name: 隨卦
      yi_hexagram_plain_text: 隨卦作為語意參考，表示「從啟動突破走向交流釋放」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-57
      semantic_code_name: 兌乾
      six_bit_code: "011111"
      lower_bagua: 兌
      upper_bagua: 乾
      lower_bits: "011"
      upper_bits: "111"
      lower_regime_phrase: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放
      upper_regime_phrase: 乾上卦：過水、過火、過木，專家模式中的大局洞察
      fused_regime_hexagram_text: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放；乾上卦：過水、過火、過木，專家模式中的大局洞察。融合卦辭：從交流釋放走向大局洞察。
      fused_semantic_summary: 從交流釋放走向大局洞察
      yi_hexagram_name: 履卦
      yi_hexagram_plain_text: 履卦作為語意參考，表示「從交流釋放走向大局洞察」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-58
      semantic_code_name: 兌離
      six_bit_code: "011101"
      lower_bagua: 兌
      upper_bagua: 離
      lower_bits: "011"
      upper_bits: "101"
      lower_regime_phrase: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放
      upper_regime_phrase: 離上卦：過水、缺火、過木，創造模式中的明辨聚焦
      fused_regime_hexagram_text: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放；離上卦：過水、缺火、過木，創造模式中的明辨聚焦。融合卦辭：從交流釋放回到明辨聚焦。
      fused_semantic_summary: 從交流釋放回到明辨聚焦
      yi_hexagram_name: 睽卦
      yi_hexagram_plain_text: 睽卦作為語意參考，表示「從交流釋放回到明辨聚焦」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-59
      semantic_code_name: 兌坎
      six_bit_code: "011010"
      lower_bagua: 兌
      upper_bagua: 坎
      lower_bits: "011"
      upper_bits: "010"
      lower_regime_phrase: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放
      upper_regime_phrase: 坎上卦：缺水、過火、缺木，專家模式中的求生探索
      fused_regime_hexagram_text: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放；坎上卦：缺水、過火、缺木，專家模式中的求生探索。融合卦辭：從交流釋放走向求生探索。
      fused_semantic_summary: 從交流釋放走向求生探索
      yi_hexagram_name: 節卦
      yi_hexagram_plain_text: 節卦作為語意參考，表示「從交流釋放走向求生探索」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-60
      semantic_code_name: 兌坤
      six_bit_code: "011000"
      lower_bagua: 兌
      upper_bagua: 坤
      lower_bits: "011"
      upper_bits: "000"
      lower_regime_phrase: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放
      upper_regime_phrase: 坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢
      fused_regime_hexagram_text: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放；坤上卦：缺水、缺火、缺木，專家模式中的承載蓄勢。融合卦辭：從交流釋放走向承載蓄勢。
      fused_semantic_summary: 從交流釋放走向承載蓄勢
      yi_hexagram_name: 臨卦
      yi_hexagram_plain_text: 臨卦作為語意參考，表示「從交流釋放走向承載蓄勢」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-61
      semantic_code_name: 兌巽
      six_bit_code: "011110"
      lower_bagua: 兌
      upper_bagua: 巽
      lower_bits: "011"
      upper_bits: "110"
      lower_regime_phrase: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放
      upper_regime_phrase: 巽上卦：過水、過火、缺木，專家模式中的成長滲透
      fused_regime_hexagram_text: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放；巽上卦：過水、過火、缺木，專家模式中的成長滲透。融合卦辭：從交流釋放走向成長滲透。
      fused_semantic_summary: 從交流釋放走向成長滲透
      yi_hexagram_name: 中孚卦
      yi_hexagram_plain_text: 中孚卦作為語意參考，表示「從交流釋放走向成長滲透」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-62
      semantic_code_name: 兌艮
      six_bit_code: "011100"
      lower_bagua: 兌
      upper_bagua: 艮
      lower_bits: "011"
      upper_bits: "100"
      lower_regime_phrase: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放
      upper_regime_phrase: 艮上卦：過水、缺火、缺木，專家模式中的邊界止步
      fused_regime_hexagram_text: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放；艮上卦：過水、缺火、缺木，專家模式中的邊界止步。融合卦辭：從交流釋放走向邊界止步。
      fused_semantic_summary: 從交流釋放走向邊界止步
      yi_hexagram_name: 損卦
      yi_hexagram_plain_text: 損卦作為語意參考，表示「從交流釋放走向邊界止步」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-63
      semantic_code_name: 兌震
      six_bit_code: "011001"
      lower_bagua: 兌
      upper_bagua: 震
      lower_bits: "011"
      upper_bits: "001"
      lower_regime_phrase: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放
      upper_regime_phrase: 震上卦：缺水、缺火、過木，專家模式中的啟動突破
      fused_regime_hexagram_text: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放；震上卦：缺水、缺火、過木，專家模式中的啟動突破。融合卦辭：從交流釋放走向啟動突破。
      fused_semantic_summary: 從交流釋放走向啟動突破
      yi_hexagram_name: 歸妹卦
      yi_hexagram_plain_text: 歸妹卦作為語意參考，表示「從交流釋放走向啟動突破」的轉化傾向。
    - semantic_hexagram_id: SEMHEX-64
      semantic_code_name: 兌兌
      six_bit_code: "011011"
      lower_bagua: 兌
      upper_bagua: 兌
      lower_bits: "011"
      upper_bits: "011"
      lower_regime_phrase: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放
      upper_regime_phrase: 兌上卦：缺水、過火、過木，防守模式中的交流釋放
      fused_regime_hexagram_text: 兌下卦：缺水、過火、過木，混亂模式中的交流釋放；兌上卦：缺水、過火、過木，防守模式中的交流釋放。融合卦辭：交流釋放的自我穩定與再確認。
      fused_semantic_summary: 交流釋放的自我穩定與再確認
      yi_hexagram_name: 兌卦
      yi_hexagram_plain_text: 兌卦作為語意參考，表示「交流釋放的自我穩定與再確認」的轉化傾向。
```

---

## 8. CB-07 Provides To Other Codebooks

CB-07 提供：

```text
SemanticHexagram64 meaning lookup
```

常見依賴：

```text
CB-05 LogCode64 Codebook
CB-06 EpisodeCode64 Codebook
Memory Constitution
Retrieval Explanation
Debug / Audit Tooling
```

典型用途：

```text
1. 讓 LOG-xx 可以引用 SEMHEX-xx 作為語意說明。
2. 讓 EP-xx 可以引用 SEMHEX-xx 作為 Episode 摘要語意。
3. 在除錯時快速查詢上下卦融合 Regime 卦辭。
4. 在 UI 中顯示中文語意，而不是只顯示 6-bit code。
```

---

## 9. Out of Scope

CB-07 不處理：

```text
LogCode64 type ID
EpisodeCode64 type ID
LogInstance 欄位結構
EpisodeInstance 欄位結構
Log boundary 是否成立
Episode boundary 是否成立
transition_path 怎麼驗證
內部五行小循環怎麼處理
Retrieval pruning rule
Learning mutation rule
```

CB-07 只保留查表資訊：

```text
Bagua pair -> SemanticHexagram64 meaning
```

---

## 10. Quick Check

```text
SEMHEX-21 = 坎巽
six_bit_code = 010110
fused_semantic_summary = 從求生探索找到成長路徑
```

並且：

```text
SEMHEX-21 != LOG-21
SEMHEX-21 != EP-21
```
