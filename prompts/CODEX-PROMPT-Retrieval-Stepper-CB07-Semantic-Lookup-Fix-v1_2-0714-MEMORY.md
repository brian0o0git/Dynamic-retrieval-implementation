# CODEX PROMPT — Retrieval Stepper & CB-07 Semantic Lookup Fix

```text
Prompt Type: Codex Implementation Patch Prompt
Prompt ID: CODEX-PROMPT-Retrieval-Stepper-CB07-Semantic-Lookup-Fix
Version: v1.2
Workspace Name: 0714-MEMORY
Repository Root: C:\Users\a5201\Desktop\0714-MEMORY
Patch Date: 2026-07-15
```

---

## 1. 任務目標

你是 Codex，負責修正 unified three-page dashboard。

本次是**修正補丁**，不是重新設計第三頁。

必須修正兩件事：

```text
A. 第三頁「動態檢索」必須保留原本 7 個步驟，且用「下一步」一步一步播放。
B. Log / Episode 語意彈窗必須真的依照 CB-07 查表，不可亂寫、不可亂碼、不可顯示 ??。
```

---

## 2. 必要路徑

使用：

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

禁止使用：

```text
D:\Users\a5201\Desktop\0714-MEMORY
```

若 `MEMORY_REPO_ROOT` 存在，可以作為 override。

---

## 3. 實作前必讀

請先讀取：

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
prompts
web_dashboard
```

尤其必讀：

```text
CB-01 External Bagua 8 Codebook
CB-02 Internal Sixiang 4 Codebook
CB-03 Bagua Position Internal Mode Codebook
CB-05 LogCode64 Codebook
CB-06 EpisodeCode64 Codebook
CB-07 SemanticHexagram64 Codebook
RFC-1003 LogInstance Builder
RFC-1004 EpisodeInstance Builder
RFC-1007 Retrieval Runtime
```

如果找不到 CB-07 或 codebook registry，停止實作並回報。

---

## 4. 使用者指出的錯誤

目前畫面出現：

```text
LOG-08・乾 / 鏡? -> 坤 / ??
語意摘要未內建，請參照 CB-07。
??
亂碼
```

這些都不可出現在正式 UI。

必須修正：

```text
1. 不可顯示 mojibake / 亂碼。
2. 不可顯示 ??、undefined、null、NaN、鏡?。
3. 不可把「語意摘要未內建」當成正式摘要重複顯示。
4. 不可只 hardcode 離 -> 巽。
5. 每一個 Log / Episode 都要依照實際 code 去 CB-07 查。
6. 若 CB-07 找不到語意，只顯示乾淨 fallback：語意說明待補，請參照 CB-07。
7. 第三頁不可按開始後一口氣跑完 7 步。
8. 必須保留最初版的「下一步」按鈕。
```

---

## 5. 重要語意規則

使用者不是要你只把「離 -> 巽」寫死。

正確規則是：

```text
所有 Log / Episode 的語意都必須依照 CB-07 查表顯示。
```

範例：

```text
離 -> 巽：從明辨聚焦走向成長滲透
```

這只是查表結果的一個例子，不是唯一 hardcode 文本。

---

## 6. 第三頁動態檢索必須保留原本 7 步

第三頁仍然必須是「動態檢索」頁。

保留七個步驟：

```text
1. New Episode Code In
2. Leaf Activation
3. Pattern Matching
4. Branch Pruning
5. Impression Convergence
6. Update Count Sequence
7. Retrieval Complete
```

保留原本資訊區：

```text
Memory Block / Impression Tree
動態檢索流程 7 step cards
Episode 輸入與控制
檢索進度
收斂結果
Count Sequence
```

只允許修改：

```text
Episode 輸入區
```

---

## 7. 第三頁 Episode 輸入改法

把原本 raw EpisodeCode input 改成：

```text
LogSequence dropdown builder
  -> 自動解析 LogCode
  -> 檢查連續性
  -> 自動推導 EpisodeCode
```

每一列 Log 有：

```text
lower_bagua dropdown
upper_bagua dropdown
resolved LogCode
semantic ref
continuity status
```

預設 canonical：

```text
Log 1：坎 -> 巽 = LOG-21
Log 2：巽 -> 乾 = LOG-33
EpisodeCode：坎 -> 乾 = EP-17
```

連續性規則：

```text
log_i.upper_bagua == log_{i+1}.lower_bagua
```

若不連續：

```text
EpisodeCode = 無法推導
開始檢索 disabled 或顯示明確警告
```

---

## 8. 必須恢復「下一步」步進播放

Page 3 不可按「開始」後直接跑完整流程。

必須有：

```text
開始
下一步
重設
```

可選：

```text
自動播放
暫停
```

### 開始

按下開始後：

```text
1. reset retrieval state
2. currentStep = 1
3. 只高亮 Step 1
4. retrieval status = running
5. 不可跳到 Step 7
```

### 下一步

每按一次：

```text
1. 只前進一個 step
2. 更新對應樹狀 highlight
3. 更新對應檢索進度
4. 未到 Step 7 前不可 finalized RetrievalResult
```

### Step 7

只有到 Step 7 才：

```text
retrieval status = completed
finalize RetrievalResult
finalize RetrievalTrace
將 RetrievalResult 同步到 Page 1 dropdown
```

---

## 9. 每一步要有可見變化

### Step 1 — New Episode Code In

```text
顯示 derived EpisodeCode
顯示 LogSequence
不剪枝
```

### Step 2 — Leaf Activation

```text
高亮命中的 Episode nodes
```

### Step 3 — Pattern Matching

```text
高亮 parent Pattern nodes
顯示 matched patterns
```

### Step 4 — Branch Pruning

```text
淡化不匹配 branches
顯示 pruned branches 數量
```

### Step 5 — Impression Convergence

```text
高亮 best Impression
顯示收斂原因
```

### Step 6 — Update Count Sequence

```text
更新 Count Sequence 視覺
但還不 finalized retrieval
```

### Step 7 — Retrieval Complete

```text
顯示最終結果
status = completed
同步 RetrievalResult 到 Page 1
```

---

## 10. 正確 code mapping

Bagua order：

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

公式：

```text
index = (row_index - 1) * 8 + column_index
```

必須正確：

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

禁止：

```text
巽 -> 乾 = LOG-37
```

---

## 11. 外部場水火木顯示

使用 CB-01：

```text
乾 = 111 = 過水 過火 過木
離 = 101 = 過水 缺火 過木
坎 = 010 = 缺水 過火 缺木
坤 = 000 = 缺水 缺火 缺木
巽 = 110 = 過水 過火 缺木
艮 = 100 = 過水 缺火 缺木
震 = 001 = 缺水 缺火 過木
兌 = 011 = 缺水 過火 過木
```

不要把巽和兌交換。

---

## 12. 四象模式顯示

使用 CB-03 查 Bagua + position 的 internal mode。

canonical examples：

```text
坎 lower = 防守
巽 upper = 專家
巽 lower = 混亂
乾 upper = 專家
```

使用 CB-02 顯示 bits：

```text
專家 = 11 = 過土 過金
防守 = 10 = 過土 缺金
創造 = 01 = 缺土 過金
混亂 = 00 = 缺土 缺金
```

若 codebook 找不到，顯示：

```text
四象模式待補，請參照 CB-03。
```

不可亂猜。

---

## 13. 語意 lookup 必須使用 CB-07

實作或修正：

```javascript
loadSemanticHexagramCodebook()
resolveSemanticByCodeRef(codeRef)
resolveSemanticByBaguaPair(lowerBagua, upperBagua, namespace)
resolveLogSemantic(lowerBagua, upperBagua)
resolveEpisodeSemantic(startBagua, endBagua)
resolveLogCode(lowerBagua, upperBagua)
resolveEpisodeCode(startBagua, endBagua)
```

`resolveLogSemantic` 必須根據實際 lower/upper pair 查。

不可用一個 canonical summary 套所有 pair。

---

## 14. 語意卡片改成主要資訊

不要把下列欄位當主要顯示：

```text
externalTransition
basinRouteEvidence
route_path
```

這些可以保留在 internal validation，但不要放在語意彈窗主體。

---

## 15. Log 語意卡片格式

點擊 LogCode / Log row 時顯示：

```text
LogCode:
LOG-xx / SEMHEX-xx

上下卦:
下卦：<lower_bagua>
上卦：<upper_bagua>

語意卦辭:
<CB-07 查表結果>

外部場水火木:
下卦 <lower_bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>
上卦 <upper_bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>

內部四象模式:
下卦 <lower_bagua> lower = <mode>（<bits> / <earth-metal state>）
上卦 <upper_bagua> upper = <mode>（<bits> / <earth-metal state>）

Codebook:
LogCode = CB-05
Semantic = CB-07
External Bagua = CB-01
Sixiang Mode = CB-03
```

---

## 16. Episode 語意卡片格式

點擊 EpisodeCode 時顯示：

```text
EpisodeCode:
EP-xx / SEMHEX-xx

起點 / 終點:
起點：<first_log.lower_bagua>
終點：<last_log.upper_bagua>

由 LogSequence 自動推導:
LOG-xx：<lower> -> <upper>
LOG-yy：<lower> -> <upper>

語意卦辭:
<CB-07 查表結果>

外部場水火木:
起點 <bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>
終點 <bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>

內部四象模式摘要:
起點 lower = <mode>
每個 Log 的 lower / upper mode 可展開查看
終點 upper = <mode>

注意:
EpisodeCode 是摘要，不可以取代 LogSequence。
```

---

## 17. fallback 規則

如果 CB-07 找不到語意：

```text
語意說明待補，請參照 CB-07。
```

如果 code mapping 失敗：

```text
查表失敗：請檢查 LogCode / EpisodeCode 對應。
```

不可顯示：

```text
??
undefined
null
NaN
鏡?
亂碼
```

---

## 18. UTF-8 修正

所有 web files 必須 UTF-8。

HTML 必須包含：

```html
<meta charset="UTF-8">
```

JSON / JS / CSS 都必須用 UTF-8 儲存。

---

## 19. 不可破壞跨頁狀態

仍需保留：

```text
Page 1 proposal -> Page 2 active candidate
Page 2 tree update -> Page 3 updated retrieval tree
Page 3 retrieval result -> Page 1 retrieval dropdown
```

---

## 20. Manual validation

### Test A — stepper

```text
1. 打開動態檢索頁。
2. 確認 7 個 retrieval step cards 都存在。
3. 組 LogSequence：坎->巽、巽->乾。
4. 確認 EP-17 自動推導。
5. 按「開始」。
6. 確認只停在 Step 1。
7. 按「下一步」。
8. 確認只前進到 Step 2。
9. 每按一次只前進一步。
10. Step 7 才 Retrieval Complete。
```

### Test B — CB-07 semantic lookup

```text
1. 選或組出 離 -> 巽。
2. 點擊 LogCode。
3. 確認語意來自 CB-07，類似：從明辨聚焦走向成長滲透。
4. 確認沒有 ?? / undefined / 亂碼。
```

### Test C — canonical cards

```text
1. 點 LOG-21。
2. 確認坎->巽，坎 lower=防守，巽 upper=專家。
3. 點 LOG-33。
4. 確認巽->乾，巽 lower=混亂，乾 upper=專家。
5. 點 EP-17。
6. 確認由 LOG-21 + LOG-33 推導。
7. 確認 EpisodeCode 是摘要，不取代 LogSequence。
```

---

## 21. Pre-Implementation Report

Before coding, report:

```text
1. Current Page 3 stepper implementation found.
2. Whether start currently auto-runs all seven steps.
3. Which files will be modified.
4. How 下一步 will be restored.
5. How each step will update UI separately.
6. How CB-07 lookup will be implemented.
7. How corrupted / unknown strings will be suppressed.
8. How semantic popup will be simplified.
```

Do not start coding until this report is produced.

---

## 22. Final Report

After implementation, report:

```text
1. Files modified.
2. How Page 3 stepper now works.
3. How to use 開始 / 下一步 / 重設.
4. How CB-07 semantic lookup works.
5. How unknown / missing semantic text is handled.
6. How to verify 離 -> 巽.
7. How to verify no mojibake appears.
8. Manual validation checklist.
9. Known limitations.
```

---

## 23. Acceptance Criteria

Accepted only if:

```text
1. Page 3 keeps original 7-step retrieval flow.
2. 開始 does not run all steps at once.
3. 下一步 advances exactly one step.
4. Retrieval Complete happens only on Step 7.
5. Page 3 uses LogSequence dropdown builder to derive EpisodeCode.
6. Semantic popup uses CB-07 lookup for the actual code / pair.
7. 離 -> 巽 shows the correct CB-07 meaning or official equivalent.
8. No mojibake / ?? / undefined is visible.
9. Semantic popup shows upper/lower Bagua.
10. Semantic popup shows external Water-Fire-Wood field.
11. Semantic popup shows upper/lower Sixiang mode.
12. externalTransition / basinRouteEvidence are not primary popup fields.
13. Unified cross-page state still works.
```

---

## 24. Forbidden Behavior

Do not:

```text
1. Auto-run all seven retrieval steps after pressing start.
2. Remove the 下一步 button.
3. Remove the seven retrieval step cards.
4. Redesign Page 3 away from original dynamic retrieval flow.
5. Show semantic text not found from CB-07 as official.
6. Display corrupted text, ??, undefined, or mojibake.
7. Use one hardcoded semantic summary for all pairs.
8. Show 離 -> 巽 as unrelated text.
9. Omit Four-Mode / Sixiang mode.
10. Swap 巽 and 兌.
11. Use LOG-37 for 巽 -> 乾.
12. Treat EpisodeCode as replacement for LogSequence.
```

---

## 25. Quick Summary

Fix two things:

```text
A. Page 3 dynamic retrieval:
   Keep 7-step retrieval.
   Restore 開始 / 下一步 / 重設.
   Do not auto-run all steps.

B. Semantic popup:
   Lookup semantic from CB-07 for the actual code.
   Hide garbage / mojibake.
   Show only useful fields:
     語意卦辭
     上下卦
     外部場水火木
     四象模式
```
