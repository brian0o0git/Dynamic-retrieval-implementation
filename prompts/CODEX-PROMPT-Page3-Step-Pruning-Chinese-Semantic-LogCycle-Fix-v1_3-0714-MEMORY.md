# CODEX PROMPT — Page 3 Step Pruning / Chinese UI / CB-07 Semantic / Five-Element Cycle Path Patch

```text
Prompt Type: Codex Implementation Patch Prompt
Prompt ID: CODEX-PROMPT-Page3-Step-Pruning-Chinese-Semantic-LogCycle-Fix
Version: v1.3
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Patch Date:
  - 2026-07-15

Target:
  - 修正第三頁「動態檢索」沒有依步驟剪枝的問題
  - 依照最初 Sprint 6 視覺化 Prompt 的設計，恢復逐步檢索、逐步亮燈、逐步剪枝
  - 保留「下一步」按鈕，禁止一口氣跑完整個七步驟
  - 移除所有 Yi Reference / semanticRef / SEMHEX ref 的使用者可見欄位
  - 將過多英文 UI 改成繁體中文
  - Log 語意卡片加入「五行循環路徑」
  - 修正語意查表與亂碼顯示
```

---

## 1. Role

You are Codex, the implementation worker for the `0714-MEMORY` project.

This is a correction patch for the unified three-page dashboard.

The user reports:

```text
1. 第三頁沒有依照七個步驟逐步剪掉不一樣的分支。
2. 請參考最初網站 Prompt 的設計：動態檢索要 step-by-step、branch pruning 要真的 dim 掉不一致分支。
3. Yi Reference 只會顯示亂碼，以後使用者介面不需要 Yi Reference。
4. 畫面英文太多，要改成繁體中文。
5. LOG 的語意卡片要加入五行循環路徑。
```

This patch must fix those issues without breaking the unified three-page shared-state architecture.

---

## 2. Mandatory Repository Root

Use:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

Do not use:

```text
D:\Users\a5201\Desktop\0714-MEMORY
```

If `MEMORY_REPO_ROOT` exists, it may override the default.

---

## 3. Required Reading

Before coding, read:

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
prompts
web_dashboard
```

Start from registry / index files:

```text
CB-INDEX
CONST-INDEX
SCHEMA-INDEX
RFC-INDEX
```

Required codebooks:

```text
CB-01 External Bagua 8
CB-02 Internal Sixiang 4
CB-03 Bagua Position Internal Mode
CB-04 Route Candidate / Cycle Path
CB-05 LogCode64
CB-06 EpisodeCode64
CB-07 SemanticHexagram64
```

Also inspect the original Sprint 6 GUI Prompt. It explicitly requires:

```text
1. dynamic retrieval flow step by step
2. matched branches highlight
3. pruned branches dim during retrieval
4. Step Playback, not only final result
```

---

## 4. Core Correction Summary

Do exactly these fixes:

```text
A. Page 3 動態檢索
   - 保留七步驟
   - 保留「開始 / 下一步 / 重設」
   - 每按一次「下一步」只推進一個步驟
   - Step 4 Branch Pruning 必須真的把不一致分支整段暗掉
   - Step 5 才收斂到 best Impression
   - Step 6 才更新 Count Sequence
   - Step 7 才 Retrieval Complete

B. 語意卡片
   - 移除 Yi Reference / semanticRef / SEMHEX ref 等使用者可見欄位
   - 不顯示亂碼、??、undefined、鏡?、Yi Reference
   - 依照 CB-07 查語意摘要
   - 缺語意時只顯示乾淨 fallback：語意說明待補，請參照 CB-07。
   - 顯示上下卦、外部場水火木、上下卦四象模式、五行循環路徑

C. UI 語言
   - 把主要英文 UI 改成繁體中文
   - 內部變數可保留英文，但畫面文字盡量中文
```

---

## 5. Page 3 Must Follow Original Seven-Step Retrieval Design

The original Sprint 6 design requires a visible dynamic retrieval flow:

```text
1. New Episode Code In
2. Leaf Activation
3. Pattern Matching
4. Branch Pruning
5. Impression Convergence
6. Update Count Sequence
7. Retrieval Complete
```

In the user-facing UI, display Traditional Chinese labels:

```text
1. 新 Episode Code 輸入
2. 葉節點亮燈
3. Pattern 比對
4. 分支剪枝
5. 收斂到 Impression
6. 更新計數序列
7. 完成檢索
```

Do not remove the English identifiers internally if tests depend on them, but the visible labels should be Chinese.

---

## 6. Required Stepper Behavior

### 6.1 Buttons

Page 3 must have these controls:

```text
開始
下一步
重設
```

Optional:

```text
自動播放
暫停
```

### 6.2 開始

When the user clicks `開始`:

```text
1. Reset all previous visual states.
2. Read the current LogSequence.
3. Derive EpisodeCode.
4. Set currentStep = 1.
5. Highlight only Step 1.
6. Do not activate leaves yet.
7. Do not prune branches yet.
8. Do not show Retrieval Complete.
```

### 6.3 下一步

When the user clicks `下一步`:

```text
1. Advance exactly one step.
2. Apply only that step's visual changes.
3. Do not jump ahead.
4. Do not finalize RetrievalResult until Step 7.
```

### 6.4 重設

When the user clicks `重設`:

```text
1. Clear active states.
2. Clear pruned states.
3. Clear selected / converged state.
4. Restore all tree branches to normal visibility.
5. Keep the selected LogSequence unless the user resets session.
```

---

## 7. Required Step-by-Step Tree State

Implement explicit step state transitions.

Suggested state names:

```text
normal
query_input
leaf_active
pattern_matched
branch_pruned
impression_converged
count_updated
retrieval_complete
stale_previous
```

Pruned is visual-only, not deletion.

---

## 8. Detailed Step Behavior

### Step 1 — 新 Episode Code 輸入

Visible behavior:

```text
1. Show derived EpisodeCode.
2. Show LogSequence.
3. Show query summary.
4. No branches are pruned.
5. No Pattern / Impression is selected yet.
```

Tree state:

```text
All nodes normal.
Query Episode preview highlighted only in input panel.
```

Progress panel should show:

```text
目前步驟：新 Episode Code 輸入
查詢 Episode：EP-xx
檢索狀態：進行中
```

---

### Step 2 — 葉節點亮燈

Visible behavior:

```text
1. Find all Episode leaf nodes matching the derived EpisodeCode.
2. Highlight matching Episode nodes.
3. Do not highlight full Pattern / Impression as final yet.
4. Do not prune branches yet.
```

Tree state:

```text
matching Episode nodes -> leaf_active
edges from Episode to parent Pattern -> active edge
non-matching nodes remain normal
```

Progress panel should show:

```text
已亮燈 Episode 節點：
- EPI-...
- EPI-...
```

---

### Step 3 — Pattern 比對

Visible behavior:

```text
1. Identify Patterns containing active Episode nodes.
2. Highlight matched Pattern nodes.
3. Highlight edges from matched Patterns to active Episode nodes.
4. Still do not dim whole unmatched Impression branches yet.
```

Tree state:

```text
matched Pattern nodes -> pattern_matched
active Episode nodes remain leaf_active
unmatched nodes remain normal
```

Progress panel should show:

```text
命中 Pattern：
- PAT-...
- PAT-...
```

---

### Step 4 — 分支剪枝

This is the most important fix.

At Step 4, actually dim non-matching branches.

A branch is active if:

```text
Impression contains at least one matched Pattern
Pattern contains at least one active Episode
```

A branch is pruned if:

```text
Impression has no matched Pattern
or Pattern has no active Episode under current query
```

Required visual behavior:

```text
1. Dim every non-matching Impression branch as a whole.
2. Dim its Impression node.
3. Dim all Pattern nodes under that Impression.
4. Dim all Episode leaf nodes under those Patterns.
5. Dim all edges / connector lines in the pruned branch.
6. Keep matching branches bright.
7. Show pruned count and pruned branch names.
```

Important:

```text
剪枝是視覺剪枝，不是刪除資料。
```

Tree state:

```text
unmatched Impression branches -> branch_pruned
unmatched Pattern nodes -> branch_pruned
unmatched Episode nodes -> branch_pruned
unmatched edges -> branch_pruned
matched branches remain active
```

Progress panel should show:

```text
已剪枝分支：
- Impression B
- Impression C
剪枝數量：2
```

This behavior follows the original Sprint 6 requirement that non-matching branches must dim during retrieval and pruning logic must visually update state.

---

### Step 5 — 收斂到 Impression

Visible behavior:

```text
1. Select the best Impression among active branches.
2. Highlight best Impression strongly.
3. Keep pruned branches dim.
4. Show convergence reason.
```

Tree state:

```text
best Impression -> impression_converged
matched Pattern under best Impression -> active
matched Episode under best Pattern -> active
pruned branches remain branch_pruned
```

Result panel should show:

```text
最佳 Impression：
IMP-... / Impression A

收斂原因：
命中 EpisodeCode / Pattern / 計數序列最高
```

---

### Step 6 — 更新計數序列

Visible behavior:

```text
1. Update Pattern count sequence visualization.
2. Update Impression count sequence visualization.
3. Show what changed.
4. Do not mark Retrieval Complete yet.
```

Count panel should show:

```text
Pattern 計數序列：
PAT-...：2 -> 3

Impression 計數序列：
IMP-...：4 -> 5

重複次數已更新
```

Tree state:

```text
updated Pattern / Impression -> count_updated
pruned branches remain dim
```

---

### Step 7 — 完成檢索

Visible behavior:

```text
1. Finalize RetrievalResult.
2. Finalize RetrievalTrace.
3. Show final result.
4. Broadcast RetrievalResult to Page 1 dropdown.
5. Set retrieval status = completed.
```

Only Step 7 can show:

```text
檢索狀態：完成
```

Before Step 7, status must remain:

```text
檢索狀態：進行中
```

---

## 9. Branch Pruning Implementation Requirements

Implement explicit pruning functions.

Suggested functions:

```javascript
computeActiveEpisodeNodes(episodeCode)
computeMatchedPatterns(activeEpisodeNodes)
computeMatchedImpressions(matchedPatterns)
computePrunedBranches(allImpressions, matchedImpressions)
applyLeafActivation(activeEpisodeNodes)
applyPatternMatching(matchedPatterns)
applyBranchPruning(prunedBranches)
applyImpressionConvergence(bestImpression)
applyCountSequenceUpdate(bestImpression, bestPattern)
resetRetrievalVisualState()
advanceRetrievalStep()
```

`applyBranchPruning` must dim the entire branch:

```text
Impression node
all child Pattern nodes
all child Episode nodes
all edges
```

Use CSS classes:

```text
.node-pruned
.edge-pruned
.node-active
.node-matched
.node-converged
.node-updated
```

Suggested opacity:

```text
normal opacity = 1.0
active opacity = 1.0
pruned opacity <= 0.15
stale opacity <= 0.25
```

---

## 10. Required Page 3 Validation Checklist

Add a visible or README manual validation checklist:

```text
1. 按「開始」後只停在 Step 1。
2. 按一次「下一步」只進 Step 2。
3. Step 2 只亮 Episode leaf。
4. Step 3 才亮 Pattern。
5. Step 4 才把不一致 Impression branch 整段暗掉。
6. Step 5 才收斂到最佳 Impression。
7. Step 6 才更新 Count Sequence。
8. Step 7 才完成檢索。
9. Reset 後所有 pruned branch 回復正常。
```

---

## 11. Remove Yi Reference Completely From User-Facing UI

The user stated:

```text
Yi Reference 只會顯示亂碼，所以之後都不需要 Yi Reference。
```

Therefore remove / hide all user-facing labels:

```text
Yi Reference
YiRef
semanticRef
SEMHEX reference
Semantic Reference
```

Do not show:

```text
SEMHEX-xx
```

as a user-facing field in semantic cards unless it is hidden inside debug mode.

Allowed:

```text
Codebook: 語意來源 = CB-07
```

Not allowed in normal user UI:

```text
Yi Reference: SEMHEX-08
semanticRef: SEMHEX-08
```

If tests depend on `semanticRef` internally, keep it in JS data only, not visible UI.

---

## 12. Chinese UI Requirement

Translate major user-visible English labels into Traditional Chinese.

Examples:

```text
Memory Block -> 記憶區塊
Impression Tree -> 印象樹
Dynamic Retrieval -> 動態檢索
New Episode Code In -> 新 Episode Code 輸入
Leaf Activation -> 葉節點亮燈
Pattern Matching -> Pattern 比對
Branch Pruning -> 分支剪枝
Impression Convergence -> 收斂到 Impression
Update Count Sequence -> 更新計數序列
Retrieval Complete -> 完成檢索
query episode -> 查詢 Episode
active branches -> 活化分支
pruned branches -> 已剪枝分支
matched patterns -> 命中 Pattern
matched impressions -> 命中 Impression
retrieval status -> 檢索狀態
current step -> 目前步驟
best impression -> 最佳 Impression
best pattern -> 最佳 Pattern
confidence -> 信心分數
predicted next candidate -> 下一候選
Pattern count sequence -> Pattern 計數序列
Impression count sequence -> Impression 計數序列
updated repetition count -> 已更新重複次數
Start -> 開始
Next -> 下一步
Reset -> 重設
Close -> 關閉
Code -> 編碼
Upper / Lower -> 上下卦
Semantic summary -> 語意摘要
External field -> 外部場水火木
Internal Sixiang mode -> 內部四象模式
Codebook -> 碼本來源
```

Internal variable names may remain English.

---

## 13. Semantic Popup Content Rule

The semantic popup should show useful conceptual information only.

For Log popup, show:

```text
編碼：
LOG-xx

上下卦：
下卦：<lower_bagua>
上卦：<upper_bagua>

語意摘要：
<from CB-07 lookup>

外部場水火木：
下卦 <bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>
上卦 <bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>

內部四象模式：
下卦 <bagua> / lower = <mode>（<bits> / <earth-metal state>）
上卦 <bagua> / upper = <mode>（<bits> / <earth-metal state>）

五行循環路徑：
下卦路徑：<bagua> + <mode>：<route_path>
上卦路徑：<bagua> + <mode>：<route_path if available, otherwise 待補>
```

Do not show these in normal popup:

```text
Yi Reference
semanticRef
SEMHEX-xx
externalTransition
basinRouteEvidence
```

---

## 14. Episode Popup Content Rule

For Episode popup, show:

```text
編碼：
EP-xx

起點 / 終點：
起點：<start_bagua>
終點：<end_bagua>

由 LogSequence 自動推導：
LOG-xx：<lower> -> <upper>
LOG-yy：<lower> -> <upper>

語意摘要：
<from CB-07 lookup>

外部場水火木：
起點 <bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>
終點 <bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>

四象模式摘要：
起點 lower = <mode>
每個 Log 可展開查看上下卦模式
終點 upper = <mode>

五行循環路徑摘要：
顯示組成 Episode 的每一個 Log 的五行循環路徑入口。
提示：EpisodeCode 是摘要，不可以取代 LogSequence。
```

Do not show Yi Reference / SEMHEX reference.

---

## 15. Add Five-Element Cycle Path To Log

The user requested:

```text
LOG 的路徑幫我把五行循環路徑加上。
```

Use CB-04 route candidate / cycle path.

Display it as:

```text
五行循環路徑
```

not as:

```text
basinRouteEvidence
```

For each Log:

```text
lower route:
  lower_bagua + lower internal mode -> CB-04 route_path

upper route:
  upper_bagua + upper internal mode -> CB-04 route_path
```

Example canonical lower route:

```text
坎 + 防守：
缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

If route is unavailable:

```text
五行循環路徑待補，請參照 CB-04。
```

Do not show corrupted route text.

---

## 16. Semantic Lookup Must Still Use CB-07

Use CB-07 for semantic summary.

Do not invent random summaries.

If exact semantic is unavailable:

```text
語意說明待補，請參照 CB-07。
```

Do not show:

```text
語意摘要未內建
Yi Reference
??
undefined
鏡?
```

---

## 17. Correct Lookup Examples

### LOG-08

Using Bagua order:

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

LOG-08 means:

```text
乾 -> 兌
```

It must not show:

```text
乾 / 鏡? -> 坤 / ??
```

If semantic for LOG-08 is unavailable, show clean fallback only:

```text
語意說明待補，請參照 CB-07。
```

But still show:

```text
下卦：乾
上卦：兌
乾外部場：過水、過火、過木
兌外部場：缺水、過火、過木
乾 lower mode from CB-03
兌 upper mode from CB-03
```

### LOG-21

```text
坎 -> 巽
語意摘要：從求生探索找到成長路徑
下卦坎 lower = 防守
上卦巽 upper = 專家
五行循環路徑包含：坎 + 防守 route
```

### LOG-33

```text
巽 -> 乾
語意摘要：依 CB-07 查表
下卦巽 lower = 混亂
上卦乾 upper = 專家
```

### 離 -> 巽

```text
語意摘要：從明辨聚焦走向成長滲透
```

This is an example of correct CB-07 lookup behavior, not a one-off hardcoded exception.

---

## 18. Required Encoding / Mojibake Guard

All HTML files must include:

```html
<meta charset="UTF-8">
```

All JS / CSS / JSON files must be UTF-8.

Before rendering semantic strings, sanitize:

```javascript
function cleanDisplayText(value, fallback) {
  // block null, undefined, ??, mojibake-looking placeholders, 鏡?
}
```

Do not render garbage placeholders.

---

## 19. Do Not Break Cross-Page State

This patch must preserve:

```text
Page 1 proposal -> Page 2 active candidate
Page 2 tree update -> Page 3 updated retrieval tree
Page 3 retrieval result -> Page 1 retrieval dropdown
```

This task mainly fixes Page 3 retrieval pruning / stepper / semantic display.

---

## 20. Required Manual Validation

### Test A — Step-by-step branch pruning

```text
1. 打開第三頁「動態檢索」。
2. 設定 LogSequence = 坎 -> 巽、巽 -> 乾。
3. 確認 EP-17 自動生成。
4. 按「開始」。
5. 確認只停在 Step 1。
6. 按「下一步」到 Step 2。
7. 確認只亮匹配 Episode leaf。
8. 再按到 Step 3。
9. 確認命中 Pattern 亮起。
10. 再按到 Step 4。
11. 確認不一致的 Impression branch 整段暗掉。
12. 再按到 Step 5。
13. 確認最佳 Impression 高亮。
14. 再按到 Step 6。
15. 確認 Count Sequence 更新。
16. 再按到 Step 7。
17. 確認完成檢索。
```

### Test B — Reset

```text
1. 完成剪枝後按「重設」。
2. 確認所有暗掉分支恢復正常。
3. 再次開始可重新播放流程。
```

### Test C — No Yi Reference

```text
1. 開啟任一 Log / Episode 語意卡片。
2. 確認沒有 Yi Reference。
3. 確認沒有 semanticRef。
4. 確認沒有 SEMHEX ref 顯示在一般 UI。
```

### Test D — Log 五行循環路徑

```text
1. 點 LOG-21。
2. 確認有「五行循環路徑」區塊。
3. 確認可看到：
   坎 + 防守：
   缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

### Test E — 中文化

```text
1. 檢查主要面板與按鈕。
2. 確認主要 user-facing label 是繁體中文。
3. 允許內部 ID / code 保留英文。
```

---

## 21. Required Pre-Implementation Report

Before coding, report:

```text
1. Current Page 3 step implementation found.
2. Whether Step 4 currently dims unmatched branches.
3. Which files will be modified.
4. How branch pruning will compute active vs pruned branches.
5. How 下一步 will apply one visual transition at a time.
6. How Yi Reference / SEMHEX refs will be removed from user UI.
7. How major labels will be converted to Traditional Chinese.
8. How Log 五行循環路徑 will be loaded from CB-04.
9. How mojibake / ?? / 鏡? will be blocked.
```

Do not start coding until this report is produced.

---

## 22. Required Final Report

After implementation, report:

```text
1. Files modified.
2. How Page 3 step pruning now works.
3. How to use 開始 / 下一步 / 重設.
4. How Step 4 branch pruning is applied.
5. How Yi Reference was removed.
6. Which English labels were converted to Chinese.
7. How Log 五行循環路徑 is displayed.
8. How semantic fallback works.
9. Manual validation checklist.
10. Known limitations.
```

---

## 23. Acceptance Criteria

Accepted only if:

```text
1. 第三頁保留原本七步驟動態檢索。
2. 「下一步」每次只前進一個步驟。
3. Step 2 只亮 Episode leaf。
4. Step 3 才亮 Pattern。
5. Step 4 分支剪枝會真的把不一致 Impression branch 整段暗掉。
6. Step 5 才收斂到最佳 Impression。
7. Step 6 才更新 Count Sequence。
8. Step 7 才完成檢索。
9. Reset 後 pruned branches 回復正常。
10. 使用者介面不顯示 Yi Reference / semanticRef / SEMHEX ref。
11. 主要 UI label 改為繁體中文。
12. Log 語意卡片包含五行循環路徑。
13. LOG-08 顯示為 乾 -> 兌，不出現 鏡? / ??。
14. 沒有亂碼、undefined、??。
15. 跨頁 shared state 不被破壞。
```

---

## 24. Forbidden Behavior

Do not:

```text
1. 在 Step 1 或 Step 2 就剪枝。
2. 按開始後一口氣跑完整個七步驟。
3. 移除下一步按鈕。
4. 只更新文字、不更新樹狀分支視覺狀態。
5. 只 dim 單一 node，而不是整段不一致 branch。
6. 在使用者 UI 顯示 Yi Reference / semanticRef / SEMHEX ref。
7. 顯示 externalTransition / basinRouteEvidence 當主要語意欄位。
8. 顯示亂碼、??、undefined、鏡?。
9. 把 LOG-08 顯示成乾 -> 坤。
10. 省略五行循環路徑。
11. 讓英文 label 充滿主要 UI。
12. 破壞 Page 1 / Page 2 / Page 3 shared state。
```

---

## 25. Quick Summary

This patch fixes Page 3 and semantic cards:

```text
動態檢索：
- 保留七步驟
- 下一步逐步播放
- Step 4 才剪枝
- 不一致分支整段暗掉

語意卡片：
- 移除 Yi Reference
- 中文化
- 顯示語意摘要、上下卦、外部場水火木、四象模式
- 加入 Log 五行循環路徑
- 不顯示亂碼或錯誤占位
```
