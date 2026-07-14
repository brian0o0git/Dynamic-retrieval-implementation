# CB-05 LogCode64 Codebook

```text
Document Type: Codebook
Codebook ID: CB-05
Name: LogCode64 Codebook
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
  - 快速查閱 lower_bagua + upper_bagua 對應哪一個 LogCode64
  - 固定 64 個 LogCode 的 ID、名稱、6-bit code
  - 讓 LogInstance / Memory Constitution 可以引用穩定的 LogCode type
  - 以 semantic_hexagram_ref 連接 CB-07 SemanticHexagram64 Codebook
```

---

## 1. CB-05 是什麼？

CB-05 是 LogCode64 查閱表。

它只回答一件事：

```text
lower_bagua + upper_bagua 對應哪一個 LogCode64？
```

也就是：

```text
LogCode64 = lower_bagua -> upper_bagua
```

其中：

```text
lower_bagua = transition start Bagua / current Meta-Regime
upper_bagua = transition end Bagua / next Meta-Regime
```

CB-05 是「碼本 / 查表」，不是憲法，也不是 LogInstance Schema。

---

## 2. Dependencies

CB-05 依賴：

```text
CB-01 External Bagua 8 Codebook
CB-07 SemanticHexagram64 Codebook
```

CB-01 提供：

```text
Bagua name
Bagua bits
Canonical Bagua enumeration order
```

CB-07 提供：

```text
semantic_hexagram_ref
上下卦融合 Regime 卦辭
融合語意摘要
易經卦名 / 白話卦辭
```

注意：

```text
CB-05 只保存 semantic_hexagram_ref，不直接保存完整卦辭。
完整語意內容由 CB-07 查閱。
```

---

## 3. Canonical Enumeration Order

CB-05 使用 CB-01 的 canonical Bagua enumeration order：

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

64 個 LogCode 採 row-major 排列：

```text
lower_bagua 先固定，再依序排列 upper_bagua
```

因此：

```text
LOG-01 = 乾乾
LOG-02 = 乾離
...
LOG-08 = 乾兌
LOG-09 = 離乾
...
LOG-21 = 坎巽
```

---

## 4. Code Construction

每一個 LogCode64 由兩個 Bagua bits 組成：

```text
six_bit_code = lower_bits + upper_bits
```

例如：

```text
坎 = 010
巽 = 110

LOG-21 = 坎巽
six_bit_code = 010110
semantic_hexagram_ref = SEMHEX-21
```

---

## 5. Namespace Separation

CB-05 的 namespace 是：

```text
LOG-xx
```

它不可與下列 namespace 混用：

```text
EP-xx
SEMHEX-xx
```

例如：

```text
LOG-21 = LogCode64 type
EP-21 = EpisodeCode64 type
SEMHEX-21 = SemanticHexagram64 meaning
```

三者可以指向同一組 lower_bagua + upper_bagua，但不是同一個物件。

---

## 6. LogCode64 Lookup Table

| LogCode ID | LogCode Name | 6-bit Code | Lower Bagua | Upper Bagua | Lower Bits | Upper Bits | Semantic Ref |
|---|---|---:|---|---|---:|---:|---|
| LOG-01 | 乾乾 | 111111 | 乾 | 乾 | 111 | 111 | SEMHEX-01 |
| LOG-02 | 乾離 | 111101 | 乾 | 離 | 111 | 101 | SEMHEX-02 |
| LOG-03 | 乾坎 | 111010 | 乾 | 坎 | 111 | 010 | SEMHEX-03 |
| LOG-04 | 乾坤 | 111000 | 乾 | 坤 | 111 | 000 | SEMHEX-04 |
| LOG-05 | 乾巽 | 111110 | 乾 | 巽 | 111 | 110 | SEMHEX-05 |
| LOG-06 | 乾艮 | 111100 | 乾 | 艮 | 111 | 100 | SEMHEX-06 |
| LOG-07 | 乾震 | 111001 | 乾 | 震 | 111 | 001 | SEMHEX-07 |
| LOG-08 | 乾兌 | 111011 | 乾 | 兌 | 111 | 011 | SEMHEX-08 |
| LOG-09 | 離乾 | 101111 | 離 | 乾 | 101 | 111 | SEMHEX-09 |
| LOG-10 | 離離 | 101101 | 離 | 離 | 101 | 101 | SEMHEX-10 |
| LOG-11 | 離坎 | 101010 | 離 | 坎 | 101 | 010 | SEMHEX-11 |
| LOG-12 | 離坤 | 101000 | 離 | 坤 | 101 | 000 | SEMHEX-12 |
| LOG-13 | 離巽 | 101110 | 離 | 巽 | 101 | 110 | SEMHEX-13 |
| LOG-14 | 離艮 | 101100 | 離 | 艮 | 101 | 100 | SEMHEX-14 |
| LOG-15 | 離震 | 101001 | 離 | 震 | 101 | 001 | SEMHEX-15 |
| LOG-16 | 離兌 | 101011 | 離 | 兌 | 101 | 011 | SEMHEX-16 |
| LOG-17 | 坎乾 | 010111 | 坎 | 乾 | 010 | 111 | SEMHEX-17 |
| LOG-18 | 坎離 | 010101 | 坎 | 離 | 010 | 101 | SEMHEX-18 |
| LOG-19 | 坎坎 | 010010 | 坎 | 坎 | 010 | 010 | SEMHEX-19 |
| LOG-20 | 坎坤 | 010000 | 坎 | 坤 | 010 | 000 | SEMHEX-20 |
| LOG-21 | 坎巽 | 010110 | 坎 | 巽 | 010 | 110 | SEMHEX-21 |
| LOG-22 | 坎艮 | 010100 | 坎 | 艮 | 010 | 100 | SEMHEX-22 |
| LOG-23 | 坎震 | 010001 | 坎 | 震 | 010 | 001 | SEMHEX-23 |
| LOG-24 | 坎兌 | 010011 | 坎 | 兌 | 010 | 011 | SEMHEX-24 |
| LOG-25 | 坤乾 | 000111 | 坤 | 乾 | 000 | 111 | SEMHEX-25 |
| LOG-26 | 坤離 | 000101 | 坤 | 離 | 000 | 101 | SEMHEX-26 |
| LOG-27 | 坤坎 | 000010 | 坤 | 坎 | 000 | 010 | SEMHEX-27 |
| LOG-28 | 坤坤 | 000000 | 坤 | 坤 | 000 | 000 | SEMHEX-28 |
| LOG-29 | 坤巽 | 000110 | 坤 | 巽 | 000 | 110 | SEMHEX-29 |
| LOG-30 | 坤艮 | 000100 | 坤 | 艮 | 000 | 100 | SEMHEX-30 |
| LOG-31 | 坤震 | 000001 | 坤 | 震 | 000 | 001 | SEMHEX-31 |
| LOG-32 | 坤兌 | 000011 | 坤 | 兌 | 000 | 011 | SEMHEX-32 |
| LOG-33 | 巽乾 | 110111 | 巽 | 乾 | 110 | 111 | SEMHEX-33 |
| LOG-34 | 巽離 | 110101 | 巽 | 離 | 110 | 101 | SEMHEX-34 |
| LOG-35 | 巽坎 | 110010 | 巽 | 坎 | 110 | 010 | SEMHEX-35 |
| LOG-36 | 巽坤 | 110000 | 巽 | 坤 | 110 | 000 | SEMHEX-36 |
| LOG-37 | 巽巽 | 110110 | 巽 | 巽 | 110 | 110 | SEMHEX-37 |
| LOG-38 | 巽艮 | 110100 | 巽 | 艮 | 110 | 100 | SEMHEX-38 |
| LOG-39 | 巽震 | 110001 | 巽 | 震 | 110 | 001 | SEMHEX-39 |
| LOG-40 | 巽兌 | 110011 | 巽 | 兌 | 110 | 011 | SEMHEX-40 |
| LOG-41 | 艮乾 | 100111 | 艮 | 乾 | 100 | 111 | SEMHEX-41 |
| LOG-42 | 艮離 | 100101 | 艮 | 離 | 100 | 101 | SEMHEX-42 |
| LOG-43 | 艮坎 | 100010 | 艮 | 坎 | 100 | 010 | SEMHEX-43 |
| LOG-44 | 艮坤 | 100000 | 艮 | 坤 | 100 | 000 | SEMHEX-44 |
| LOG-45 | 艮巽 | 100110 | 艮 | 巽 | 100 | 110 | SEMHEX-45 |
| LOG-46 | 艮艮 | 100100 | 艮 | 艮 | 100 | 100 | SEMHEX-46 |
| LOG-47 | 艮震 | 100001 | 艮 | 震 | 100 | 001 | SEMHEX-47 |
| LOG-48 | 艮兌 | 100011 | 艮 | 兌 | 100 | 011 | SEMHEX-48 |
| LOG-49 | 震乾 | 001111 | 震 | 乾 | 001 | 111 | SEMHEX-49 |
| LOG-50 | 震離 | 001101 | 震 | 離 | 001 | 101 | SEMHEX-50 |
| LOG-51 | 震坎 | 001010 | 震 | 坎 | 001 | 010 | SEMHEX-51 |
| LOG-52 | 震坤 | 001000 | 震 | 坤 | 001 | 000 | SEMHEX-52 |
| LOG-53 | 震巽 | 001110 | 震 | 巽 | 001 | 110 | SEMHEX-53 |
| LOG-54 | 震艮 | 001100 | 震 | 艮 | 001 | 100 | SEMHEX-54 |
| LOG-55 | 震震 | 001001 | 震 | 震 | 001 | 001 | SEMHEX-55 |
| LOG-56 | 震兌 | 001011 | 震 | 兌 | 001 | 011 | SEMHEX-56 |
| LOG-57 | 兌乾 | 011111 | 兌 | 乾 | 011 | 111 | SEMHEX-57 |
| LOG-58 | 兌離 | 011101 | 兌 | 離 | 011 | 101 | SEMHEX-58 |
| LOG-59 | 兌坎 | 011010 | 兌 | 坎 | 011 | 010 | SEMHEX-59 |
| LOG-60 | 兌坤 | 011000 | 兌 | 坤 | 011 | 000 | SEMHEX-60 |
| LOG-61 | 兌巽 | 011110 | 兌 | 巽 | 011 | 110 | SEMHEX-61 |
| LOG-62 | 兌艮 | 011100 | 兌 | 艮 | 011 | 100 | SEMHEX-62 |
| LOG-63 | 兌震 | 011001 | 兌 | 震 | 011 | 001 | SEMHEX-63 |
| LOG-64 | 兌兌 | 011011 | 兌 | 兌 | 011 | 011 | SEMHEX-64 |

---

## 7. Machine-Readable Entries

```yaml
CB-05:
  workspace_name: 0714-MEMORY
  project_lineage: [Five-Element, VET-C]
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  depends_on:
    - CB-01
    - CB-07
  namespace: LOG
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
    - log_code_id: LOG-01
      log_code_name: 乾乾
      six_bit_code: "111111"
      lower_bagua: 乾
      upper_bagua: 乾
      lower_bits: "111"
      upper_bits: "111"
      semantic_hexagram_ref: SEMHEX-01
    - log_code_id: LOG-02
      log_code_name: 乾離
      six_bit_code: "111101"
      lower_bagua: 乾
      upper_bagua: 離
      lower_bits: "111"
      upper_bits: "101"
      semantic_hexagram_ref: SEMHEX-02
    - log_code_id: LOG-03
      log_code_name: 乾坎
      six_bit_code: "111010"
      lower_bagua: 乾
      upper_bagua: 坎
      lower_bits: "111"
      upper_bits: "010"
      semantic_hexagram_ref: SEMHEX-03
    - log_code_id: LOG-04
      log_code_name: 乾坤
      six_bit_code: "111000"
      lower_bagua: 乾
      upper_bagua: 坤
      lower_bits: "111"
      upper_bits: "000"
      semantic_hexagram_ref: SEMHEX-04
    - log_code_id: LOG-05
      log_code_name: 乾巽
      six_bit_code: "111110"
      lower_bagua: 乾
      upper_bagua: 巽
      lower_bits: "111"
      upper_bits: "110"
      semantic_hexagram_ref: SEMHEX-05
    - log_code_id: LOG-06
      log_code_name: 乾艮
      six_bit_code: "111100"
      lower_bagua: 乾
      upper_bagua: 艮
      lower_bits: "111"
      upper_bits: "100"
      semantic_hexagram_ref: SEMHEX-06
    - log_code_id: LOG-07
      log_code_name: 乾震
      six_bit_code: "111001"
      lower_bagua: 乾
      upper_bagua: 震
      lower_bits: "111"
      upper_bits: "001"
      semantic_hexagram_ref: SEMHEX-07
    - log_code_id: LOG-08
      log_code_name: 乾兌
      six_bit_code: "111011"
      lower_bagua: 乾
      upper_bagua: 兌
      lower_bits: "111"
      upper_bits: "011"
      semantic_hexagram_ref: SEMHEX-08
    - log_code_id: LOG-09
      log_code_name: 離乾
      six_bit_code: "101111"
      lower_bagua: 離
      upper_bagua: 乾
      lower_bits: "101"
      upper_bits: "111"
      semantic_hexagram_ref: SEMHEX-09
    - log_code_id: LOG-10
      log_code_name: 離離
      six_bit_code: "101101"
      lower_bagua: 離
      upper_bagua: 離
      lower_bits: "101"
      upper_bits: "101"
      semantic_hexagram_ref: SEMHEX-10
    - log_code_id: LOG-11
      log_code_name: 離坎
      six_bit_code: "101010"
      lower_bagua: 離
      upper_bagua: 坎
      lower_bits: "101"
      upper_bits: "010"
      semantic_hexagram_ref: SEMHEX-11
    - log_code_id: LOG-12
      log_code_name: 離坤
      six_bit_code: "101000"
      lower_bagua: 離
      upper_bagua: 坤
      lower_bits: "101"
      upper_bits: "000"
      semantic_hexagram_ref: SEMHEX-12
    - log_code_id: LOG-13
      log_code_name: 離巽
      six_bit_code: "101110"
      lower_bagua: 離
      upper_bagua: 巽
      lower_bits: "101"
      upper_bits: "110"
      semantic_hexagram_ref: SEMHEX-13
    - log_code_id: LOG-14
      log_code_name: 離艮
      six_bit_code: "101100"
      lower_bagua: 離
      upper_bagua: 艮
      lower_bits: "101"
      upper_bits: "100"
      semantic_hexagram_ref: SEMHEX-14
    - log_code_id: LOG-15
      log_code_name: 離震
      six_bit_code: "101001"
      lower_bagua: 離
      upper_bagua: 震
      lower_bits: "101"
      upper_bits: "001"
      semantic_hexagram_ref: SEMHEX-15
    - log_code_id: LOG-16
      log_code_name: 離兌
      six_bit_code: "101011"
      lower_bagua: 離
      upper_bagua: 兌
      lower_bits: "101"
      upper_bits: "011"
      semantic_hexagram_ref: SEMHEX-16
    - log_code_id: LOG-17
      log_code_name: 坎乾
      six_bit_code: "010111"
      lower_bagua: 坎
      upper_bagua: 乾
      lower_bits: "010"
      upper_bits: "111"
      semantic_hexagram_ref: SEMHEX-17
    - log_code_id: LOG-18
      log_code_name: 坎離
      six_bit_code: "010101"
      lower_bagua: 坎
      upper_bagua: 離
      lower_bits: "010"
      upper_bits: "101"
      semantic_hexagram_ref: SEMHEX-18
    - log_code_id: LOG-19
      log_code_name: 坎坎
      six_bit_code: "010010"
      lower_bagua: 坎
      upper_bagua: 坎
      lower_bits: "010"
      upper_bits: "010"
      semantic_hexagram_ref: SEMHEX-19
    - log_code_id: LOG-20
      log_code_name: 坎坤
      six_bit_code: "010000"
      lower_bagua: 坎
      upper_bagua: 坤
      lower_bits: "010"
      upper_bits: "000"
      semantic_hexagram_ref: SEMHEX-20
    - log_code_id: LOG-21
      log_code_name: 坎巽
      six_bit_code: "010110"
      lower_bagua: 坎
      upper_bagua: 巽
      lower_bits: "010"
      upper_bits: "110"
      semantic_hexagram_ref: SEMHEX-21
    - log_code_id: LOG-22
      log_code_name: 坎艮
      six_bit_code: "010100"
      lower_bagua: 坎
      upper_bagua: 艮
      lower_bits: "010"
      upper_bits: "100"
      semantic_hexagram_ref: SEMHEX-22
    - log_code_id: LOG-23
      log_code_name: 坎震
      six_bit_code: "010001"
      lower_bagua: 坎
      upper_bagua: 震
      lower_bits: "010"
      upper_bits: "001"
      semantic_hexagram_ref: SEMHEX-23
    - log_code_id: LOG-24
      log_code_name: 坎兌
      six_bit_code: "010011"
      lower_bagua: 坎
      upper_bagua: 兌
      lower_bits: "010"
      upper_bits: "011"
      semantic_hexagram_ref: SEMHEX-24
    - log_code_id: LOG-25
      log_code_name: 坤乾
      six_bit_code: "000111"
      lower_bagua: 坤
      upper_bagua: 乾
      lower_bits: "000"
      upper_bits: "111"
      semantic_hexagram_ref: SEMHEX-25
    - log_code_id: LOG-26
      log_code_name: 坤離
      six_bit_code: "000101"
      lower_bagua: 坤
      upper_bagua: 離
      lower_bits: "000"
      upper_bits: "101"
      semantic_hexagram_ref: SEMHEX-26
    - log_code_id: LOG-27
      log_code_name: 坤坎
      six_bit_code: "000010"
      lower_bagua: 坤
      upper_bagua: 坎
      lower_bits: "000"
      upper_bits: "010"
      semantic_hexagram_ref: SEMHEX-27
    - log_code_id: LOG-28
      log_code_name: 坤坤
      six_bit_code: "000000"
      lower_bagua: 坤
      upper_bagua: 坤
      lower_bits: "000"
      upper_bits: "000"
      semantic_hexagram_ref: SEMHEX-28
    - log_code_id: LOG-29
      log_code_name: 坤巽
      six_bit_code: "000110"
      lower_bagua: 坤
      upper_bagua: 巽
      lower_bits: "000"
      upper_bits: "110"
      semantic_hexagram_ref: SEMHEX-29
    - log_code_id: LOG-30
      log_code_name: 坤艮
      six_bit_code: "000100"
      lower_bagua: 坤
      upper_bagua: 艮
      lower_bits: "000"
      upper_bits: "100"
      semantic_hexagram_ref: SEMHEX-30
    - log_code_id: LOG-31
      log_code_name: 坤震
      six_bit_code: "000001"
      lower_bagua: 坤
      upper_bagua: 震
      lower_bits: "000"
      upper_bits: "001"
      semantic_hexagram_ref: SEMHEX-31
    - log_code_id: LOG-32
      log_code_name: 坤兌
      six_bit_code: "000011"
      lower_bagua: 坤
      upper_bagua: 兌
      lower_bits: "000"
      upper_bits: "011"
      semantic_hexagram_ref: SEMHEX-32
    - log_code_id: LOG-33
      log_code_name: 巽乾
      six_bit_code: "110111"
      lower_bagua: 巽
      upper_bagua: 乾
      lower_bits: "110"
      upper_bits: "111"
      semantic_hexagram_ref: SEMHEX-33
    - log_code_id: LOG-34
      log_code_name: 巽離
      six_bit_code: "110101"
      lower_bagua: 巽
      upper_bagua: 離
      lower_bits: "110"
      upper_bits: "101"
      semantic_hexagram_ref: SEMHEX-34
    - log_code_id: LOG-35
      log_code_name: 巽坎
      six_bit_code: "110010"
      lower_bagua: 巽
      upper_bagua: 坎
      lower_bits: "110"
      upper_bits: "010"
      semantic_hexagram_ref: SEMHEX-35
    - log_code_id: LOG-36
      log_code_name: 巽坤
      six_bit_code: "110000"
      lower_bagua: 巽
      upper_bagua: 坤
      lower_bits: "110"
      upper_bits: "000"
      semantic_hexagram_ref: SEMHEX-36
    - log_code_id: LOG-37
      log_code_name: 巽巽
      six_bit_code: "110110"
      lower_bagua: 巽
      upper_bagua: 巽
      lower_bits: "110"
      upper_bits: "110"
      semantic_hexagram_ref: SEMHEX-37
    - log_code_id: LOG-38
      log_code_name: 巽艮
      six_bit_code: "110100"
      lower_bagua: 巽
      upper_bagua: 艮
      lower_bits: "110"
      upper_bits: "100"
      semantic_hexagram_ref: SEMHEX-38
    - log_code_id: LOG-39
      log_code_name: 巽震
      six_bit_code: "110001"
      lower_bagua: 巽
      upper_bagua: 震
      lower_bits: "110"
      upper_bits: "001"
      semantic_hexagram_ref: SEMHEX-39
    - log_code_id: LOG-40
      log_code_name: 巽兌
      six_bit_code: "110011"
      lower_bagua: 巽
      upper_bagua: 兌
      lower_bits: "110"
      upper_bits: "011"
      semantic_hexagram_ref: SEMHEX-40
    - log_code_id: LOG-41
      log_code_name: 艮乾
      six_bit_code: "100111"
      lower_bagua: 艮
      upper_bagua: 乾
      lower_bits: "100"
      upper_bits: "111"
      semantic_hexagram_ref: SEMHEX-41
    - log_code_id: LOG-42
      log_code_name: 艮離
      six_bit_code: "100101"
      lower_bagua: 艮
      upper_bagua: 離
      lower_bits: "100"
      upper_bits: "101"
      semantic_hexagram_ref: SEMHEX-42
    - log_code_id: LOG-43
      log_code_name: 艮坎
      six_bit_code: "100010"
      lower_bagua: 艮
      upper_bagua: 坎
      lower_bits: "100"
      upper_bits: "010"
      semantic_hexagram_ref: SEMHEX-43
    - log_code_id: LOG-44
      log_code_name: 艮坤
      six_bit_code: "100000"
      lower_bagua: 艮
      upper_bagua: 坤
      lower_bits: "100"
      upper_bits: "000"
      semantic_hexagram_ref: SEMHEX-44
    - log_code_id: LOG-45
      log_code_name: 艮巽
      six_bit_code: "100110"
      lower_bagua: 艮
      upper_bagua: 巽
      lower_bits: "100"
      upper_bits: "110"
      semantic_hexagram_ref: SEMHEX-45
    - log_code_id: LOG-46
      log_code_name: 艮艮
      six_bit_code: "100100"
      lower_bagua: 艮
      upper_bagua: 艮
      lower_bits: "100"
      upper_bits: "100"
      semantic_hexagram_ref: SEMHEX-46
    - log_code_id: LOG-47
      log_code_name: 艮震
      six_bit_code: "100001"
      lower_bagua: 艮
      upper_bagua: 震
      lower_bits: "100"
      upper_bits: "001"
      semantic_hexagram_ref: SEMHEX-47
    - log_code_id: LOG-48
      log_code_name: 艮兌
      six_bit_code: "100011"
      lower_bagua: 艮
      upper_bagua: 兌
      lower_bits: "100"
      upper_bits: "011"
      semantic_hexagram_ref: SEMHEX-48
    - log_code_id: LOG-49
      log_code_name: 震乾
      six_bit_code: "001111"
      lower_bagua: 震
      upper_bagua: 乾
      lower_bits: "001"
      upper_bits: "111"
      semantic_hexagram_ref: SEMHEX-49
    - log_code_id: LOG-50
      log_code_name: 震離
      six_bit_code: "001101"
      lower_bagua: 震
      upper_bagua: 離
      lower_bits: "001"
      upper_bits: "101"
      semantic_hexagram_ref: SEMHEX-50
    - log_code_id: LOG-51
      log_code_name: 震坎
      six_bit_code: "001010"
      lower_bagua: 震
      upper_bagua: 坎
      lower_bits: "001"
      upper_bits: "010"
      semantic_hexagram_ref: SEMHEX-51
    - log_code_id: LOG-52
      log_code_name: 震坤
      six_bit_code: "001000"
      lower_bagua: 震
      upper_bagua: 坤
      lower_bits: "001"
      upper_bits: "000"
      semantic_hexagram_ref: SEMHEX-52
    - log_code_id: LOG-53
      log_code_name: 震巽
      six_bit_code: "001110"
      lower_bagua: 震
      upper_bagua: 巽
      lower_bits: "001"
      upper_bits: "110"
      semantic_hexagram_ref: SEMHEX-53
    - log_code_id: LOG-54
      log_code_name: 震艮
      six_bit_code: "001100"
      lower_bagua: 震
      upper_bagua: 艮
      lower_bits: "001"
      upper_bits: "100"
      semantic_hexagram_ref: SEMHEX-54
    - log_code_id: LOG-55
      log_code_name: 震震
      six_bit_code: "001001"
      lower_bagua: 震
      upper_bagua: 震
      lower_bits: "001"
      upper_bits: "001"
      semantic_hexagram_ref: SEMHEX-55
    - log_code_id: LOG-56
      log_code_name: 震兌
      six_bit_code: "001011"
      lower_bagua: 震
      upper_bagua: 兌
      lower_bits: "001"
      upper_bits: "011"
      semantic_hexagram_ref: SEMHEX-56
    - log_code_id: LOG-57
      log_code_name: 兌乾
      six_bit_code: "011111"
      lower_bagua: 兌
      upper_bagua: 乾
      lower_bits: "011"
      upper_bits: "111"
      semantic_hexagram_ref: SEMHEX-57
    - log_code_id: LOG-58
      log_code_name: 兌離
      six_bit_code: "011101"
      lower_bagua: 兌
      upper_bagua: 離
      lower_bits: "011"
      upper_bits: "101"
      semantic_hexagram_ref: SEMHEX-58
    - log_code_id: LOG-59
      log_code_name: 兌坎
      six_bit_code: "011010"
      lower_bagua: 兌
      upper_bagua: 坎
      lower_bits: "011"
      upper_bits: "010"
      semantic_hexagram_ref: SEMHEX-59
    - log_code_id: LOG-60
      log_code_name: 兌坤
      six_bit_code: "011000"
      lower_bagua: 兌
      upper_bagua: 坤
      lower_bits: "011"
      upper_bits: "000"
      semantic_hexagram_ref: SEMHEX-60
    - log_code_id: LOG-61
      log_code_name: 兌巽
      six_bit_code: "011110"
      lower_bagua: 兌
      upper_bagua: 巽
      lower_bits: "011"
      upper_bits: "110"
      semantic_hexagram_ref: SEMHEX-61
    - log_code_id: LOG-62
      log_code_name: 兌艮
      six_bit_code: "011100"
      lower_bagua: 兌
      upper_bagua: 艮
      lower_bits: "011"
      upper_bits: "100"
      semantic_hexagram_ref: SEMHEX-62
    - log_code_id: LOG-63
      log_code_name: 兌震
      six_bit_code: "011001"
      lower_bagua: 兌
      upper_bagua: 震
      lower_bits: "011"
      upper_bits: "001"
      semantic_hexagram_ref: SEMHEX-63
    - log_code_id: LOG-64
      log_code_name: 兌兌
      six_bit_code: "011011"
      lower_bagua: 兌
      upper_bagua: 兌
      lower_bits: "011"
      upper_bits: "011"
      semantic_hexagram_ref: SEMHEX-64
```

---

## 8. CB-05 Provides To Other Documents

CB-05 提供：

```text
LogCode64 type lookup
```

常見依賴：

```text
Memory Constitution
LogInstance Schema
Retrieval Blueprint
Debug / Audit Tooling
```

典型用途：

```text
1. 將 lower_bagua + upper_bagua 查成 LOG-xx。
2. 將 LOG-xx 查回 lower_bagua / upper_bagua / 6-bit code。
3. 透過 semantic_hexagram_ref 連到 CB-07。
4. 讓 LogInstance 可以引用穩定的 LogCode type。
```

---

## 9. Out of Scope

CB-05 不處理：

```text
LogInstance 欄位結構
Log boundary 是否成立
transition_path 怎麼驗證
endpoint evidence 怎麼判斷
內部五行小循環怎麼處理
EpisodeCode64
Pattern
Impression
Retrieval pruning rule
Learning mutation rule
完整 SemanticHexagram 卦辭
```

CB-05 只保留查表資訊：

```text
lower_bagua + upper_bagua -> LogCode64
```

---

## 10. Quick Check

```text
LOG-21 = 坎巽
坎 = 010
巽 = 110
six_bit_code = 010110
semantic_hexagram_ref = SEMHEX-21
```

並且：

```text
LOG-21 != EP-21
LOG-21 != SEMHEX-21
```
