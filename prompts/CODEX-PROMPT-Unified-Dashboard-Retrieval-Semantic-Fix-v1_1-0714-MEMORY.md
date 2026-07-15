# CODEX PROMPT — Unified Dashboard Retrieval Page & Semantic Popup Correction Patch

```text
Prompt Type: Codex Implementation Patch Prompt
Prompt ID: CODEX-PROMPT-Unified-Dashboard-Retrieval-Semantic-Fix
Version: v1.1
Workspace Name: 0714-MEMORY
Repository Root: C:\Users\a5201\Desktop\0714-MEMORY

Target:
  - 修正 unified three-page dashboard 的第三頁「動態檢索」
  - 保留原本 7 步驟動態檢索流程與所有原本資訊
  - 只把 EpisodeCode 輸入改成 LogSequence 下拉式組成，並自動生成 EpisodeCode
  - 修正 Log / Episode 語意卦辭、亂碼、錯誤語意
  - 語意卡片改顯示主要資訊：語意、上下卦、外部場水火木、上下卦四象模式
```

---

## 1. Role

You are Codex, the implementation worker for the `0714-MEMORY` project.

This is a correction patch. The user reported that the third page, `動態檢索`, was changed too much.

You must restore the original dynamic retrieval page behavior while making only the requested input and semantic-card changes.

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

Important docs:

```text
CB-01 External Bagua 8
CB-02 Internal Sixiang 4
CB-03 Bagua Position Internal Mode
CB-04 Route Candidate / Cycle Path
CB-05 LogCode64
CB-06 EpisodeCode64
CB-07 SemanticHexagram64

SCHEMA-02 LogInstance
SCHEMA-03 EpisodeInstance
SCHEMA-06 Retrieval Query / Result / Trace

RFC-1003 LogInstance Builder
RFC-1004 EpisodeInstance Builder
RFC-1007 Retrieval Runtime
```

If required files are missing, stop and report before coding.

---

## 4. User-Reported Problems

Fix these issues:

```text
1. Page 3 / 動態檢索 should not be redesigned.
2. Page 3 must keep the original 7 retrieval steps.
3. Page 3 must keep the original retrieval progress / result / count sequence information.
4. Only the Episode input should change.
5. Episode input should become LogSequence dropdown builder + automatic EpisodeCode derivation.
6. Semantic popup currently has wrong semantic summaries.
7. Example: 離 -> 巽 must be 「從明辨聚焦走向成長滲透」.
8. Semantic popup has mojibake or wrong text.
9. Semantic popup does not show the required upper/lower Sixiang mode.
10. Semantic popup currently shows unnecessary technical fields such as externalTransition and basinRouteEvidence.
11. Semantic popup should instead show:
    - 語意卦辭
    - 上下卦
    - 外部場水火木
    - 上下卦四象模式
```

---

## 5. Critical Page 3 Rule

The third page must remain the dynamic retrieval page.

Keep the original seven-step retrieval flow:

```text
1. New Episode Code In
2. Leaf Activation
3. Pattern Matching
4. Branch Pruning
5. Impression Convergence
6. Update Count Sequence
7. Retrieval Complete
```

Keep the original Page 3 panels:

```text
1. Memory Block / Impression Tree visualization
2. Dynamic Retrieval seven-step flow
3. Episode input and control panel
4. Retrieval progress panel
5. Convergence result panel
6. Count Sequence panel
7. Validation / canonical demo panel if it already exists
```

Do not collapse it into a generic tree page.  
Do not remove the original retrieval information.  
Do not remove the seven step cards.

---

## 6. Page 3 Input Change Only

Change only the Episode input area.

Replace raw EpisodeCode-only input with:

```text
LogSequence dropdown builder
  -> automatic LogCode resolution
  -> continuity validation
  -> automatic EpisodeCode derivation
```

After EpisodeCode is derived, the retrieval process should behave exactly like before.

---

## 7. Required Page 3 LogSequence Builder

In the Page 3 Episode input/control area, implement:

```text
LogSequence 組成
```

Each Log row must have:

```text
lower_bagua dropdown
upper_bagua dropdown
resolved LogCode
resolved semantic ref
continuity status
```

User can:

```text
Add Log
Remove Log
Select lower / upper Bagua
Click LogCode to open semantic popup
Start retrieval using derived EpisodeCode
```

Canonical default:

```text
Log 1: 坎 -> 巽 = LOG-21
Log 2: 巽 -> 乾 = LOG-33
EpisodeCode: 坎 -> 乾 = EP-17
```

Continuity rule:

```text
log_i.upper_bagua == log_{i+1}.lower_bagua
```

If discontinuous:

```text
EpisodeCode = 無法推導
Start retrieval is disabled or shows clear warning.
```

---

## 8. Correct Code Mapping

Use Bagua order:

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

Formula:

```text
index = (row_index - 1) * 8 + column_index
```

Required:

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

Forbidden:

```text
巽 -> 乾 = LOG-37
```

Bagua external field:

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

Do not swap 巽 and 兌.

Sixiang bits:

```text
專家 = 11 = 過土 過金
防守 = 10 = 過土 缺金
創造 = 01 = 缺土 過金
混亂 = 00 = 缺土 缺金
```

---

## 9. Required Sixiang Position Mode

Use CB-03 to show position-based internal mode.

Required canonical examples:

```text
坎 lower = 防守
巽 upper = 專家
巽 lower = 混亂
乾 upper = 專家
```

If a mapping is unavailable in CB-03, show:

```text
四象模式待補，請參照 CB-03。
```

Do not guess.

---

## 10. Semantic Popup Correction

The semantic popup must be simplified.

Do not emphasize these fields in the user-facing semantic card:

```text
externalTransition
basinRouteEvidence
```

These may remain internally for validation, but remove them from the main popup display.

The semantic card should show:

```text
1. Code
2. 上下卦 / 起訖卦
3. 語意卦辭
4. 外部場：水 / 火 / 木
5. 四象模式：下卦模式 / 上卦模式
6. Episode derivation when card is Episode
7. Codebook reference
```

---

## 11. Required Log Semantic Card

When clicking a Log row or LogCode badge, show:

```text
LogCode:
LOG-xx

上下卦:
下卦：<lower_bagua>
上卦：<upper_bagua>

語意卦辭:
<semantic summary from CB-07 or curated lookup>

外部場:
下卦 <lower_bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>
上卦 <upper_bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>

四象模式:
下卦 <lower_bagua> / lower = <mode>
上卦 <upper_bagua> / upper = <mode>

Codebook:
LogCode = CB-05
Semantic = CB-07
External Bagua = CB-01
Sixiang Mode = CB-03
```

Do not show `externalTransition` or `basinRouteEvidence` as the main content.

---

## 12. Required Episode Semantic Card

When clicking an EpisodeCode, show:

```text
EpisodeCode:
EP-xx

起點 / 終點:
起點：<first_log.lower_bagua>
終點：<last_log.upper_bagua>

由 LogSequence 自動推導:
LOG-xx：<lower> -> <upper>
LOG-yy：<lower> -> <upper>

語意卦辭:
<semantic summary from CB-07 or curated lookup>

外部場:
起點 <bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>
終點 <bagua>：水=<過/缺>、火=<過/缺>、木=<過/缺>

四象模式摘要:
起點 lower = <mode>
中繼節點依 LogSequence 顯示 upper / lower mode
終點 upper = <mode>

注意:
EpisodeCode 是摘要，不可以取代 LogSequence。
```

---

## 13. Semantic Text Source Rule

Semantic text must come from Codebook / curated semantic lookup.

Do not invent unrelated semantic text.

If exact semantic text is unavailable, show:

```text
語意說明待補，請參照 CB-07。
```

Do not show mojibake.

---

## 14. Required Semantic Corrections

At minimum, ensure:

```text
離 -> 巽:
從明辨聚焦走向成長滲透
```

Canonical examples:

```text
坎 -> 巽:
從求生探索找到成長路徑

巽 -> 乾:
從成長滲透走向穩定開展
```

If CB-07 official wording differs, prefer CB-07.  
But never replace 離 -> 巽 with unrelated canonical placeholder text.

---

## 15. Mojibake / Encoding Fix

All web files must be UTF-8.

HTML must include:

```html
<meta charset="UTF-8">
```

All JSON files must be UTF-8.

Do not display corrupted strings.

---

## 16. Required Lookup Functions

Implement or fix:

```javascript
resolveLogCode(lowerBagua, upperBagua)
resolveEpisodeCode(startBagua, endBagua)
resolveBaguaExternalField(bagua)
resolvePositionSixiangMode(bagua, position)
resolveSemanticSummaryForLog(lowerBagua, upperBagua)
resolveSemanticSummaryForEpisode(startBagua, endBagua)
buildLogSemanticCard(log)
buildEpisodeSemanticCard(episode)
```

Important:

```text
resolveSemanticSummaryForLog must use the actual Log pair.
Do not use one hardcoded canonical text for all pairs.
```

Example:

```text
離 -> 巽
must show:
從明辨聚焦走向成長滲透
```

---

## 17. Shared State Must Still Work

Do not break unified-dashboard synchronization:

```text
Page 1 proposal -> Page 2 active candidate
Page 2 tree update -> Page 3 updated retrieval tree
Page 3 retrieval result -> Page 1 retrieval dropdown
```

---

## 18. Required Manual Validation

### Test A — Page 3 Retrieval Flow Preserved

```text
1. Open 動態檢索 page.
2. Confirm the seven retrieval steps are visible.
3. Confirm original retrieval progress / result / count panels are still visible.
```

### Test B — Page 3 LogSequence Input

```text
1. Set Log 1 = 坎 -> 巽.
2. Set Log 2 = 巽 -> 乾.
3. Confirm LOG-21 and LOG-33.
4. Confirm EP-17 auto-derived.
5. Run retrieval.
6. Confirm retrieval uses EP-17.
```

### Test C — Semantic Popup Correctness

```text
1. Select or build Log 離 -> 巽.
2. Click its LogCode.
3. Confirm semantic summary:
   從明辨聚焦走向成長滲透
4. Confirm popup shows:
   - 上下卦
   - 外部場 水火木
   - 四象模式
5. Confirm popup does not show externalTransition / basinRouteEvidence as main fields.
```

### Test D — Canonical Popups

```text
1. Click LOG-21.
2. Confirm 坎 -> 巽 and:
   坎 lower = 防守
   巽 upper = 專家
3. Click LOG-33.
4. Confirm:
   巽 lower = 混亂
   乾 upper = 專家
5. Click EP-17.
6. Confirm it is derived from LOG-21 + LOG-33.
7. Confirm it says EpisodeCode does not replace LogSequence.
```

### Test E — No Mojibake

```text
Open all semantic popups and confirm no corrupted Chinese text appears.
```

---

## 19. Pre-Implementation Report

Before coding, report:

```text
1. Existing Page 3 structure found.
2. Whether Page 3 currently has seven retrieval steps.
3. Which files will be modified.
4. How Page 3 input will be changed without removing retrieval flow.
5. How semantic lookup will be corrected.
6. How 離 -> 巽 semantic text will be sourced.
7. How Sixiang upper/lower modes will be displayed.
8. How mojibake will be prevented.
```

Do not start coding until this report is produced.

---

## 20. Final Report

After implementation, report:

```text
1. Files modified.
2. Whether Page 3 seven-step retrieval flow is preserved.
3. How Page 3 LogSequence input works.
4. How EpisodeCode auto-derivation works.
5. How semantic popup now resolves text.
6. How 離 -> 巽 is displayed.
7. How Four-Mode / Sixiang mode is displayed.
8. How to manually validate.
9. Known limitations.
```

---

## 21. Acceptance Criteria

Accepted only if:

```text
1. Page 3 still shows the original seven retrieval steps.
2. Page 3 still shows original retrieval progress / result / count information.
3. Page 3 Episode input is replaced by LogSequence dropdown builder.
4. Derived EpisodeCode works.
5. LOG-21 / LOG-33 / EP-17 are correct.
6. 離 -> 巽 semantic summary is correct:
   從明辨聚焦走向成長滲透
7. Semantic popup no longer shows mojibake.
8. Semantic popup shows upper/lower Bagua.
9. Semantic popup shows external Water-Fire-Wood field.
10. Semantic popup shows lower/upper Sixiang mode.
11. Semantic popup does not emphasize externalTransition / basinRouteEvidence.
12. Unified cross-page state still works.
```

---

## 22. Forbidden Behavior

Do not:

```text
1. Redesign Page 3 away from the seven-step retrieval flow.
2. Remove original retrieval panels.
3. Keep Page 3 as raw EpisodeCode-only input.
4. Show wrong semantic summary.
5. Show mojibake.
6. Use generic canonical text for non-canonical pairs.
7. Show 離 -> 巽 as unrelated text.
8. Omit Four-Mode / Sixiang mode.
9. Swap 巽 and 兌.
10. Use LOG-37 for 巽 -> 乾.
11. Treat EpisodeCode as replacement for LogSequence.
12. Treat basin_route_evidence as external_transition.
```

---

## 23. Quick Summary

Fix the unified dashboard:

```text
Page 3:
  keep original 7-step dynamic retrieval page
  only replace Episode input with LogSequence builder + EpisodeCode auto derivation

Semantic popup:
  use Codebook-based lookup
  fix 離 -> 巽 semantic summary
  show external Water-Fire-Wood field
  show upper/lower Sixiang mode
  remove unnecessary technical fields
```
