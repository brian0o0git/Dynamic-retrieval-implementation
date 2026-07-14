# CB-06 EpisodeCode64 Codebook

```text
Document Type: Codebook
Codebook ID: CB-06
Name: EpisodeCode64 Codebook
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
  - 快速查閱 episode_start_bagua + episode_end_bagua 對應哪一個 EpisodeCode64
  - 固定 64 個 EpisodeCode 的 ID、名稱、6-bit code
  - 讓 EpisodeInstance / Memory Constitution 可以引用穩定的 EpisodeCode type
  - 以 semantic_hexagram_ref 連接 CB-07 SemanticHexagram64 Codebook
```

---

## 1. CB-06 是什麼？

CB-06 是 EpisodeCode64 查閱表。

它只回答一件事：

```text
episode_start_bagua + episode_end_bagua 對應哪一個 EpisodeCode64？
```

也就是：

```text
EpisodeCode64 = episode_start_bagua -> episode_end_bagua
```

其中：

```text
episode_start_bagua = Episode 的起點 Bagua
episode_end_bagua = Episode 的終點 Bagua
```

CB-06 是「碼本 / 查表」，不是憲法，也不是 EpisodeInstance Schema。

---

## 2. Dependencies

CB-06 依賴：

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
CB-06 只保存 semantic_hexagram_ref，不直接保存完整卦辭。
完整語意內容由 CB-07 查閱。
```

---

## 3. Canonical Enumeration Order

CB-06 使用 CB-01 的 canonical Bagua enumeration order：

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

64 個 EpisodeCode 採 row-major 排列：

```text
episode_start_bagua 先固定，再依序排列 episode_end_bagua
```

因此：

```text
EP-01 = 乾乾
EP-02 = 乾離
...
EP-08 = 乾兌
EP-09 = 離乾
...
EP-21 = 坎巽
```

---

## 4. Code Construction

每一個 EpisodeCode64 由兩個 Bagua bits 組成：

```text
six_bit_code = start_bits + end_bits
```

例如：

```text
坎 = 010
巽 = 110

EP-21 = 坎巽
six_bit_code = 010110
semantic_hexagram_ref = SEMHEX-21
```

---

## 5. Relationship to EpisodeInstance

CB-06 只定義 EpisodeCode64 type。

EpisodeInstance 本身不是 Codebook，會放在記憶憲法或 EpisodeInstance Schema。

EpisodeInstance 的摘要碼通常由 LogSequence 的邊界推得：

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

例如：

```text
EpisodeInstance:
  LogSequence:
    LOGI-001: 坎 -> 巽
    LOGI-002: 巽 -> 乾

EpisodeCode = 坎乾
```

此時：

```text
EpisodeCode = EP-17 / 坎乾
```

但 EpisodeInstance 的完整內容仍然是 LogSequence，不可只保留 EpisodeCode。

---

## 6. Namespace Separation

CB-06 的 namespace 是：

```text
EP-xx
```

它不可與下列 namespace 混用：

```text
LOG-xx
SEMHEX-xx
```

例如：

```text
LOG-21 = LogCode64 type
EP-21 = EpisodeCode64 type
SEMHEX-21 = SemanticHexagram64 meaning
```

三者可以指向同一組 lower/start Bagua + upper/end Bagua，但不是同一個物件。

---

## 7. EpisodeCode64 Lookup Table

| EpisodeCode ID | EpisodeCode Name | 6-bit Code | Start Bagua | End Bagua | Start Bits | End Bits | Semantic Ref |
|---|---|---:|---|---|---:|---:|---|
| EP-01 | 乾乾 | 111111 | 乾 | 乾 | 111 | 111 | SEMHEX-01 |
| EP-02 | 乾離 | 111101 | 乾 | 離 | 111 | 101 | SEMHEX-02 |
| EP-03 | 乾坎 | 111010 | 乾 | 坎 | 111 | 010 | SEMHEX-03 |
| EP-04 | 乾坤 | 111000 | 乾 | 坤 | 111 | 000 | SEMHEX-04 |
| EP-05 | 乾巽 | 111110 | 乾 | 巽 | 111 | 110 | SEMHEX-05 |
| EP-06 | 乾艮 | 111100 | 乾 | 艮 | 111 | 100 | SEMHEX-06 |
| EP-07 | 乾震 | 111001 | 乾 | 震 | 111 | 001 | SEMHEX-07 |
| EP-08 | 乾兌 | 111011 | 乾 | 兌 | 111 | 011 | SEMHEX-08 |
| EP-09 | 離乾 | 101111 | 離 | 乾 | 101 | 111 | SEMHEX-09 |
| EP-10 | 離離 | 101101 | 離 | 離 | 101 | 101 | SEMHEX-10 |
| EP-11 | 離坎 | 101010 | 離 | 坎 | 101 | 010 | SEMHEX-11 |
| EP-12 | 離坤 | 101000 | 離 | 坤 | 101 | 000 | SEMHEX-12 |
| EP-13 | 離巽 | 101110 | 離 | 巽 | 101 | 110 | SEMHEX-13 |
| EP-14 | 離艮 | 101100 | 離 | 艮 | 101 | 100 | SEMHEX-14 |
| EP-15 | 離震 | 101001 | 離 | 震 | 101 | 001 | SEMHEX-15 |
| EP-16 | 離兌 | 101011 | 離 | 兌 | 101 | 011 | SEMHEX-16 |
| EP-17 | 坎乾 | 010111 | 坎 | 乾 | 010 | 111 | SEMHEX-17 |
| EP-18 | 坎離 | 010101 | 坎 | 離 | 010 | 101 | SEMHEX-18 |
| EP-19 | 坎坎 | 010010 | 坎 | 坎 | 010 | 010 | SEMHEX-19 |
| EP-20 | 坎坤 | 010000 | 坎 | 坤 | 010 | 000 | SEMHEX-20 |
| EP-21 | 坎巽 | 010110 | 坎 | 巽 | 010 | 110 | SEMHEX-21 |
| EP-22 | 坎艮 | 010100 | 坎 | 艮 | 010 | 100 | SEMHEX-22 |
| EP-23 | 坎震 | 010001 | 坎 | 震 | 010 | 001 | SEMHEX-23 |
| EP-24 | 坎兌 | 010011 | 坎 | 兌 | 010 | 011 | SEMHEX-24 |
| EP-25 | 坤乾 | 000111 | 坤 | 乾 | 000 | 111 | SEMHEX-25 |
| EP-26 | 坤離 | 000101 | 坤 | 離 | 000 | 101 | SEMHEX-26 |
| EP-27 | 坤坎 | 000010 | 坤 | 坎 | 000 | 010 | SEMHEX-27 |
| EP-28 | 坤坤 | 000000 | 坤 | 坤 | 000 | 000 | SEMHEX-28 |
| EP-29 | 坤巽 | 000110 | 坤 | 巽 | 000 | 110 | SEMHEX-29 |
| EP-30 | 坤艮 | 000100 | 坤 | 艮 | 000 | 100 | SEMHEX-30 |
| EP-31 | 坤震 | 000001 | 坤 | 震 | 000 | 001 | SEMHEX-31 |
| EP-32 | 坤兌 | 000011 | 坤 | 兌 | 000 | 011 | SEMHEX-32 |
| EP-33 | 巽乾 | 110111 | 巽 | 乾 | 110 | 111 | SEMHEX-33 |
| EP-34 | 巽離 | 110101 | 巽 | 離 | 110 | 101 | SEMHEX-34 |
| EP-35 | 巽坎 | 110010 | 巽 | 坎 | 110 | 010 | SEMHEX-35 |
| EP-36 | 巽坤 | 110000 | 巽 | 坤 | 110 | 000 | SEMHEX-36 |
| EP-37 | 巽巽 | 110110 | 巽 | 巽 | 110 | 110 | SEMHEX-37 |
| EP-38 | 巽艮 | 110100 | 巽 | 艮 | 110 | 100 | SEMHEX-38 |
| EP-39 | 巽震 | 110001 | 巽 | 震 | 110 | 001 | SEMHEX-39 |
| EP-40 | 巽兌 | 110011 | 巽 | 兌 | 110 | 011 | SEMHEX-40 |
| EP-41 | 艮乾 | 100111 | 艮 | 乾 | 100 | 111 | SEMHEX-41 |
| EP-42 | 艮離 | 100101 | 艮 | 離 | 100 | 101 | SEMHEX-42 |
| EP-43 | 艮坎 | 100010 | 艮 | 坎 | 100 | 010 | SEMHEX-43 |
| EP-44 | 艮坤 | 100000 | 艮 | 坤 | 100 | 000 | SEMHEX-44 |
| EP-45 | 艮巽 | 100110 | 艮 | 巽 | 100 | 110 | SEMHEX-45 |
| EP-46 | 艮艮 | 100100 | 艮 | 艮 | 100 | 100 | SEMHEX-46 |
| EP-47 | 艮震 | 100001 | 艮 | 震 | 100 | 001 | SEMHEX-47 |
| EP-48 | 艮兌 | 100011 | 艮 | 兌 | 100 | 011 | SEMHEX-48 |
| EP-49 | 震乾 | 001111 | 震 | 乾 | 001 | 111 | SEMHEX-49 |
| EP-50 | 震離 | 001101 | 震 | 離 | 001 | 101 | SEMHEX-50 |
| EP-51 | 震坎 | 001010 | 震 | 坎 | 001 | 010 | SEMHEX-51 |
| EP-52 | 震坤 | 001000 | 震 | 坤 | 001 | 000 | SEMHEX-52 |
| EP-53 | 震巽 | 001110 | 震 | 巽 | 001 | 110 | SEMHEX-53 |
| EP-54 | 震艮 | 001100 | 震 | 艮 | 001 | 100 | SEMHEX-54 |
| EP-55 | 震震 | 001001 | 震 | 震 | 001 | 001 | SEMHEX-55 |
| EP-56 | 震兌 | 001011 | 震 | 兌 | 001 | 011 | SEMHEX-56 |
| EP-57 | 兌乾 | 011111 | 兌 | 乾 | 011 | 111 | SEMHEX-57 |
| EP-58 | 兌離 | 011101 | 兌 | 離 | 011 | 101 | SEMHEX-58 |
| EP-59 | 兌坎 | 011010 | 兌 | 坎 | 011 | 010 | SEMHEX-59 |
| EP-60 | 兌坤 | 011000 | 兌 | 坤 | 011 | 000 | SEMHEX-60 |
| EP-61 | 兌巽 | 011110 | 兌 | 巽 | 011 | 110 | SEMHEX-61 |
| EP-62 | 兌艮 | 011100 | 兌 | 艮 | 011 | 100 | SEMHEX-62 |
| EP-63 | 兌震 | 011001 | 兌 | 震 | 011 | 001 | SEMHEX-63 |
| EP-64 | 兌兌 | 011011 | 兌 | 兌 | 011 | 011 | SEMHEX-64 |

---

## 8. Machine-Readable Entries

```yaml
CB-06:
  workspace_name: 0714-MEMORY
  project_lineage: [Five-Element, VET-C]
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  depends_on:
    - CB-01
    - CB-07
  namespace: EP
  code_count: 64
  construction:
    six_bit_code: start_bits + end_bits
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
    - episode_code_id: EP-01
      episode_code_name: 乾乾
      six_bit_code: "111111"
      start_bagua: 乾
      end_bagua: 乾
      start_bits: "111"
      end_bits: "111"
      semantic_hexagram_ref: SEMHEX-01
    - episode_code_id: EP-02
      episode_code_name: 乾離
      six_bit_code: "111101"
      start_bagua: 乾
      end_bagua: 離
      start_bits: "111"
      end_bits: "101"
      semantic_hexagram_ref: SEMHEX-02
    - episode_code_id: EP-03
      episode_code_name: 乾坎
      six_bit_code: "111010"
      start_bagua: 乾
      end_bagua: 坎
      start_bits: "111"
      end_bits: "010"
      semantic_hexagram_ref: SEMHEX-03
    - episode_code_id: EP-04
      episode_code_name: 乾坤
      six_bit_code: "111000"
      start_bagua: 乾
      end_bagua: 坤
      start_bits: "111"
      end_bits: "000"
      semantic_hexagram_ref: SEMHEX-04
    - episode_code_id: EP-05
      episode_code_name: 乾巽
      six_bit_code: "111110"
      start_bagua: 乾
      end_bagua: 巽
      start_bits: "111"
      end_bits: "110"
      semantic_hexagram_ref: SEMHEX-05
    - episode_code_id: EP-06
      episode_code_name: 乾艮
      six_bit_code: "111100"
      start_bagua: 乾
      end_bagua: 艮
      start_bits: "111"
      end_bits: "100"
      semantic_hexagram_ref: SEMHEX-06
    - episode_code_id: EP-07
      episode_code_name: 乾震
      six_bit_code: "111001"
      start_bagua: 乾
      end_bagua: 震
      start_bits: "111"
      end_bits: "001"
      semantic_hexagram_ref: SEMHEX-07
    - episode_code_id: EP-08
      episode_code_name: 乾兌
      six_bit_code: "111011"
      start_bagua: 乾
      end_bagua: 兌
      start_bits: "111"
      end_bits: "011"
      semantic_hexagram_ref: SEMHEX-08
    - episode_code_id: EP-09
      episode_code_name: 離乾
      six_bit_code: "101111"
      start_bagua: 離
      end_bagua: 乾
      start_bits: "101"
      end_bits: "111"
      semantic_hexagram_ref: SEMHEX-09
    - episode_code_id: EP-10
      episode_code_name: 離離
      six_bit_code: "101101"
      start_bagua: 離
      end_bagua: 離
      start_bits: "101"
      end_bits: "101"
      semantic_hexagram_ref: SEMHEX-10
    - episode_code_id: EP-11
      episode_code_name: 離坎
      six_bit_code: "101010"
      start_bagua: 離
      end_bagua: 坎
      start_bits: "101"
      end_bits: "010"
      semantic_hexagram_ref: SEMHEX-11
    - episode_code_id: EP-12
      episode_code_name: 離坤
      six_bit_code: "101000"
      start_bagua: 離
      end_bagua: 坤
      start_bits: "101"
      end_bits: "000"
      semantic_hexagram_ref: SEMHEX-12
    - episode_code_id: EP-13
      episode_code_name: 離巽
      six_bit_code: "101110"
      start_bagua: 離
      end_bagua: 巽
      start_bits: "101"
      end_bits: "110"
      semantic_hexagram_ref: SEMHEX-13
    - episode_code_id: EP-14
      episode_code_name: 離艮
      six_bit_code: "101100"
      start_bagua: 離
      end_bagua: 艮
      start_bits: "101"
      end_bits: "100"
      semantic_hexagram_ref: SEMHEX-14
    - episode_code_id: EP-15
      episode_code_name: 離震
      six_bit_code: "101001"
      start_bagua: 離
      end_bagua: 震
      start_bits: "101"
      end_bits: "001"
      semantic_hexagram_ref: SEMHEX-15
    - episode_code_id: EP-16
      episode_code_name: 離兌
      six_bit_code: "101011"
      start_bagua: 離
      end_bagua: 兌
      start_bits: "101"
      end_bits: "011"
      semantic_hexagram_ref: SEMHEX-16
    - episode_code_id: EP-17
      episode_code_name: 坎乾
      six_bit_code: "010111"
      start_bagua: 坎
      end_bagua: 乾
      start_bits: "010"
      end_bits: "111"
      semantic_hexagram_ref: SEMHEX-17
    - episode_code_id: EP-18
      episode_code_name: 坎離
      six_bit_code: "010101"
      start_bagua: 坎
      end_bagua: 離
      start_bits: "010"
      end_bits: "101"
      semantic_hexagram_ref: SEMHEX-18
    - episode_code_id: EP-19
      episode_code_name: 坎坎
      six_bit_code: "010010"
      start_bagua: 坎
      end_bagua: 坎
      start_bits: "010"
      end_bits: "010"
      semantic_hexagram_ref: SEMHEX-19
    - episode_code_id: EP-20
      episode_code_name: 坎坤
      six_bit_code: "010000"
      start_bagua: 坎
      end_bagua: 坤
      start_bits: "010"
      end_bits: "000"
      semantic_hexagram_ref: SEMHEX-20
    - episode_code_id: EP-21
      episode_code_name: 坎巽
      six_bit_code: "010110"
      start_bagua: 坎
      end_bagua: 巽
      start_bits: "010"
      end_bits: "110"
      semantic_hexagram_ref: SEMHEX-21
    - episode_code_id: EP-22
      episode_code_name: 坎艮
      six_bit_code: "010100"
      start_bagua: 坎
      end_bagua: 艮
      start_bits: "010"
      end_bits: "100"
      semantic_hexagram_ref: SEMHEX-22
    - episode_code_id: EP-23
      episode_code_name: 坎震
      six_bit_code: "010001"
      start_bagua: 坎
      end_bagua: 震
      start_bits: "010"
      end_bits: "001"
      semantic_hexagram_ref: SEMHEX-23
    - episode_code_id: EP-24
      episode_code_name: 坎兌
      six_bit_code: "010011"
      start_bagua: 坎
      end_bagua: 兌
      start_bits: "010"
      end_bits: "011"
      semantic_hexagram_ref: SEMHEX-24
    - episode_code_id: EP-25
      episode_code_name: 坤乾
      six_bit_code: "000111"
      start_bagua: 坤
      end_bagua: 乾
      start_bits: "000"
      end_bits: "111"
      semantic_hexagram_ref: SEMHEX-25
    - episode_code_id: EP-26
      episode_code_name: 坤離
      six_bit_code: "000101"
      start_bagua: 坤
      end_bagua: 離
      start_bits: "000"
      end_bits: "101"
      semantic_hexagram_ref: SEMHEX-26
    - episode_code_id: EP-27
      episode_code_name: 坤坎
      six_bit_code: "000010"
      start_bagua: 坤
      end_bagua: 坎
      start_bits: "000"
      end_bits: "010"
      semantic_hexagram_ref: SEMHEX-27
    - episode_code_id: EP-28
      episode_code_name: 坤坤
      six_bit_code: "000000"
      start_bagua: 坤
      end_bagua: 坤
      start_bits: "000"
      end_bits: "000"
      semantic_hexagram_ref: SEMHEX-28
    - episode_code_id: EP-29
      episode_code_name: 坤巽
      six_bit_code: "000110"
      start_bagua: 坤
      end_bagua: 巽
      start_bits: "000"
      end_bits: "110"
      semantic_hexagram_ref: SEMHEX-29
    - episode_code_id: EP-30
      episode_code_name: 坤艮
      six_bit_code: "000100"
      start_bagua: 坤
      end_bagua: 艮
      start_bits: "000"
      end_bits: "100"
      semantic_hexagram_ref: SEMHEX-30
    - episode_code_id: EP-31
      episode_code_name: 坤震
      six_bit_code: "000001"
      start_bagua: 坤
      end_bagua: 震
      start_bits: "000"
      end_bits: "001"
      semantic_hexagram_ref: SEMHEX-31
    - episode_code_id: EP-32
      episode_code_name: 坤兌
      six_bit_code: "000011"
      start_bagua: 坤
      end_bagua: 兌
      start_bits: "000"
      end_bits: "011"
      semantic_hexagram_ref: SEMHEX-32
    - episode_code_id: EP-33
      episode_code_name: 巽乾
      six_bit_code: "110111"
      start_bagua: 巽
      end_bagua: 乾
      start_bits: "110"
      end_bits: "111"
      semantic_hexagram_ref: SEMHEX-33
    - episode_code_id: EP-34
      episode_code_name: 巽離
      six_bit_code: "110101"
      start_bagua: 巽
      end_bagua: 離
      start_bits: "110"
      end_bits: "101"
      semantic_hexagram_ref: SEMHEX-34
    - episode_code_id: EP-35
      episode_code_name: 巽坎
      six_bit_code: "110010"
      start_bagua: 巽
      end_bagua: 坎
      start_bits: "110"
      end_bits: "010"
      semantic_hexagram_ref: SEMHEX-35
    - episode_code_id: EP-36
      episode_code_name: 巽坤
      six_bit_code: "110000"
      start_bagua: 巽
      end_bagua: 坤
      start_bits: "110"
      end_bits: "000"
      semantic_hexagram_ref: SEMHEX-36
    - episode_code_id: EP-37
      episode_code_name: 巽巽
      six_bit_code: "110110"
      start_bagua: 巽
      end_bagua: 巽
      start_bits: "110"
      end_bits: "110"
      semantic_hexagram_ref: SEMHEX-37
    - episode_code_id: EP-38
      episode_code_name: 巽艮
      six_bit_code: "110100"
      start_bagua: 巽
      end_bagua: 艮
      start_bits: "110"
      end_bits: "100"
      semantic_hexagram_ref: SEMHEX-38
    - episode_code_id: EP-39
      episode_code_name: 巽震
      six_bit_code: "110001"
      start_bagua: 巽
      end_bagua: 震
      start_bits: "110"
      end_bits: "001"
      semantic_hexagram_ref: SEMHEX-39
    - episode_code_id: EP-40
      episode_code_name: 巽兌
      six_bit_code: "110011"
      start_bagua: 巽
      end_bagua: 兌
      start_bits: "110"
      end_bits: "011"
      semantic_hexagram_ref: SEMHEX-40
    - episode_code_id: EP-41
      episode_code_name: 艮乾
      six_bit_code: "100111"
      start_bagua: 艮
      end_bagua: 乾
      start_bits: "100"
      end_bits: "111"
      semantic_hexagram_ref: SEMHEX-41
    - episode_code_id: EP-42
      episode_code_name: 艮離
      six_bit_code: "100101"
      start_bagua: 艮
      end_bagua: 離
      start_bits: "100"
      end_bits: "101"
      semantic_hexagram_ref: SEMHEX-42
    - episode_code_id: EP-43
      episode_code_name: 艮坎
      six_bit_code: "100010"
      start_bagua: 艮
      end_bagua: 坎
      start_bits: "100"
      end_bits: "010"
      semantic_hexagram_ref: SEMHEX-43
    - episode_code_id: EP-44
      episode_code_name: 艮坤
      six_bit_code: "100000"
      start_bagua: 艮
      end_bagua: 坤
      start_bits: "100"
      end_bits: "000"
      semantic_hexagram_ref: SEMHEX-44
    - episode_code_id: EP-45
      episode_code_name: 艮巽
      six_bit_code: "100110"
      start_bagua: 艮
      end_bagua: 巽
      start_bits: "100"
      end_bits: "110"
      semantic_hexagram_ref: SEMHEX-45
    - episode_code_id: EP-46
      episode_code_name: 艮艮
      six_bit_code: "100100"
      start_bagua: 艮
      end_bagua: 艮
      start_bits: "100"
      end_bits: "100"
      semantic_hexagram_ref: SEMHEX-46
    - episode_code_id: EP-47
      episode_code_name: 艮震
      six_bit_code: "100001"
      start_bagua: 艮
      end_bagua: 震
      start_bits: "100"
      end_bits: "001"
      semantic_hexagram_ref: SEMHEX-47
    - episode_code_id: EP-48
      episode_code_name: 艮兌
      six_bit_code: "100011"
      start_bagua: 艮
      end_bagua: 兌
      start_bits: "100"
      end_bits: "011"
      semantic_hexagram_ref: SEMHEX-48
    - episode_code_id: EP-49
      episode_code_name: 震乾
      six_bit_code: "001111"
      start_bagua: 震
      end_bagua: 乾
      start_bits: "001"
      end_bits: "111"
      semantic_hexagram_ref: SEMHEX-49
    - episode_code_id: EP-50
      episode_code_name: 震離
      six_bit_code: "001101"
      start_bagua: 震
      end_bagua: 離
      start_bits: "001"
      end_bits: "101"
      semantic_hexagram_ref: SEMHEX-50
    - episode_code_id: EP-51
      episode_code_name: 震坎
      six_bit_code: "001010"
      start_bagua: 震
      end_bagua: 坎
      start_bits: "001"
      end_bits: "010"
      semantic_hexagram_ref: SEMHEX-51
    - episode_code_id: EP-52
      episode_code_name: 震坤
      six_bit_code: "001000"
      start_bagua: 震
      end_bagua: 坤
      start_bits: "001"
      end_bits: "000"
      semantic_hexagram_ref: SEMHEX-52
    - episode_code_id: EP-53
      episode_code_name: 震巽
      six_bit_code: "001110"
      start_bagua: 震
      end_bagua: 巽
      start_bits: "001"
      end_bits: "110"
      semantic_hexagram_ref: SEMHEX-53
    - episode_code_id: EP-54
      episode_code_name: 震艮
      six_bit_code: "001100"
      start_bagua: 震
      end_bagua: 艮
      start_bits: "001"
      end_bits: "100"
      semantic_hexagram_ref: SEMHEX-54
    - episode_code_id: EP-55
      episode_code_name: 震震
      six_bit_code: "001001"
      start_bagua: 震
      end_bagua: 震
      start_bits: "001"
      end_bits: "001"
      semantic_hexagram_ref: SEMHEX-55
    - episode_code_id: EP-56
      episode_code_name: 震兌
      six_bit_code: "001011"
      start_bagua: 震
      end_bagua: 兌
      start_bits: "001"
      end_bits: "011"
      semantic_hexagram_ref: SEMHEX-56
    - episode_code_id: EP-57
      episode_code_name: 兌乾
      six_bit_code: "011111"
      start_bagua: 兌
      end_bagua: 乾
      start_bits: "011"
      end_bits: "111"
      semantic_hexagram_ref: SEMHEX-57
    - episode_code_id: EP-58
      episode_code_name: 兌離
      six_bit_code: "011101"
      start_bagua: 兌
      end_bagua: 離
      start_bits: "011"
      end_bits: "101"
      semantic_hexagram_ref: SEMHEX-58
    - episode_code_id: EP-59
      episode_code_name: 兌坎
      six_bit_code: "011010"
      start_bagua: 兌
      end_bagua: 坎
      start_bits: "011"
      end_bits: "010"
      semantic_hexagram_ref: SEMHEX-59
    - episode_code_id: EP-60
      episode_code_name: 兌坤
      six_bit_code: "011000"
      start_bagua: 兌
      end_bagua: 坤
      start_bits: "011"
      end_bits: "000"
      semantic_hexagram_ref: SEMHEX-60
    - episode_code_id: EP-61
      episode_code_name: 兌巽
      six_bit_code: "011110"
      start_bagua: 兌
      end_bagua: 巽
      start_bits: "011"
      end_bits: "110"
      semantic_hexagram_ref: SEMHEX-61
    - episode_code_id: EP-62
      episode_code_name: 兌艮
      six_bit_code: "011100"
      start_bagua: 兌
      end_bagua: 艮
      start_bits: "011"
      end_bits: "100"
      semantic_hexagram_ref: SEMHEX-62
    - episode_code_id: EP-63
      episode_code_name: 兌震
      six_bit_code: "011001"
      start_bagua: 兌
      end_bagua: 震
      start_bits: "011"
      end_bits: "001"
      semantic_hexagram_ref: SEMHEX-63
    - episode_code_id: EP-64
      episode_code_name: 兌兌
      six_bit_code: "011011"
      start_bagua: 兌
      end_bagua: 兌
      start_bits: "011"
      end_bits: "011"
      semantic_hexagram_ref: SEMHEX-64
```

---

## 9. CB-06 Provides To Other Documents

CB-06 提供：

```text
EpisodeCode64 type lookup
```

常見依賴：

```text
Memory Constitution
EpisodeInstance Schema
Retrieval Blueprint
Prediction Blueprint
Debug / Audit Tooling
```

典型用途：

```text
1. 將 episode_start_bagua + episode_end_bagua 查成 EP-xx。
2. 將 EP-xx 查回 start_bagua / end_bagua / 6-bit code。
3. 透過 semantic_hexagram_ref 連到 CB-07。
4. 讓 EpisodeInstance 可以引用穩定的 EpisodeCode type。
5. 作為 Retrieval primary key sequence 的基本元素。
```

---

## 10. Out of Scope

CB-06 不處理：

```text
EpisodeInstance 欄位結構
LogSequence 如何切分
Episode boundary 是否成立
Log boundary 是否成立
transition_path 怎麼驗證
內部五行小循環怎麼處理
Pattern
Impression
Retrieval pruning rule
Learning mutation rule
完整 SemanticHexagram 卦辭
```

CB-06 只保留查表資訊：

```text
episode_start_bagua + episode_end_bagua -> EpisodeCode64
```

---

## 11. Quick Check

```text
EP-21 = 坎巽
坎 = 010
巽 = 110
six_bit_code = 010110
semantic_hexagram_ref = SEMHEX-21
```

並且：

```text
EP-21 != LOG-21
EP-21 != SEMHEX-21
```

---

## 12. Important Distinction

```text
LogCode64 = 單一 Log transition 的 lower_bagua -> upper_bagua
EpisodeCode64 = 整個 Episode 的 start_bagua -> end_bagua
```

所以：

```text
LogSequence = [坎巽, 巽乾]
EpisodeCode = 坎乾
```

不是：

```text
EpisodeCode = 坎巽 + 巽乾
```

EpisodeCode 是摘要碼，不能取代 LogSequence。
