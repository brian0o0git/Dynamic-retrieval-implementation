# CODEX PROMPT — CB-07 Semantic Loading & Mojibake Cleanup Patch

```text
Prompt Type: Codex Implementation Patch Prompt
Prompt ID: CODEX-PROMPT-CB07-Semantic-Loading-Mojibake-Cleanup
Version: v1.4
Workspace Name: 0714-MEMORY
Patch Date: 2026-07-15
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target:
  - 強制 GUI 實際讀取 CB-07 SemanticHexagram64 Codebook
  - 不可再只顯示「語意摘要未內建，請參照 CB-07。」
  - 清除 LOG badge 後面的亂碼文字
  - 修正 LogSequence row 顯示內容
  - 保留 LOG badge 可點擊語意卡片
  - 語意缺漏時使用乾淨 fallback，不顯示亂碼
```

---

## 1. Role

You are Codex, the implementation worker for the `0714-MEMORY` project.

This is a correction patch for the unified VET-C web dashboard.

The user found that the LogSequence rows show corrupted text after the LOG badge, and semantic cards repeatedly show:

```text
語意摘要未內建，請參照 CB-07。
```

This means the current implementation is not actually loading or parsing CB-07 correctly.

You must fix the semantic loading pipeline and clean all mojibake / corrupted suffix text from the UI.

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

## 3. Mandatory Files To Read Before Coding

Before changing code, you must read these folders:

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
prompts
web_dashboard
```

Most importantly, you must read the real CB-07 file:

```text
docs\codebooks\CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md
```

Also read:

```text
docs\codebooks\CB-05-LogCode64-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-06-EpisodeCode64-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-01-External-Bagua-8-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-02-Internal-Sixiang-4-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-03-Bagua-Position-Internal-Mode-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-04-Route-Candidate-Cycle-Path-Codebook-v2_2-0714-MEMORY.md
```

If CB-07 cannot be found or cannot be parsed, stop and report.

Do not continue by using fake hardcoded placeholders.

---

## 4. Problem To Fix

Current UI shows corrupted text such as:

```text
LOG-21  歞囗?勹刻??西粎?囗??瑟輔??
LOG-33  歞囗??瑟輔?囗粎?囗帝摹囗?撳?
```

This corrupted suffix must be removed.

Current semantic cards also repeatedly show:

```text
語意摘要未內建，請參照 CB-07。
```

even when CB-07 should contain the semantic table.

This means the implementation is likely:

```text
1. not reading CB-07
2. reading the wrong file path
3. using fallback demo data only
4. failing to parse Markdown tables
5. using corrupted encoded strings
6. rendering unknown fields directly
```

You must fix this.

---

## 5. Required Behavior

### 5.1 LogSequence Row Display

In the LogSequence builder, each row should display cleanly:

```text
LOG-21
坎 -> 巽
```

Optional third line:

```text
語意：<從 CB-07 查得的短語意>
```

The row must not display corrupted suffix text after the LOG badge.

Forbidden visible examples:

```text
歞囗
??
鏡?
undefined
null
NaN
SEMHEX-xx
Yi Reference
semanticRef
語意摘要未內建，請參照 CB-07。 repeated as normal compact-row content
```

---

### 5.2 Semantic Popup

When clicking a LOG badge, the semantic card must use CB-07 lookup.

The card should show:

```text
編碼：
LOG-21

上下卦：
下卦：坎
上卦：巽

語意摘要：
<從 CB-07 查到的語意>

外部場水火木：
下卦 坎：水=缺、火=過、木=缺
上卦 巽：水=過、火=過、木=缺

內部四象模式：
下卦 坎 / lower = 防守（10 / 過土 缺金）
上卦 巽 / upper = 專家（11 / 過土 過金）

五行循環路徑：
坎 + 防守：缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

Do not show Yi Reference / semanticRef / SEMHEX ref in normal UI.

---

## 6. CB-07 Loading Requirement

You must implement an actual CB-07 loader.

Do not rely only on embedded demo data.

Acceptable options:

### Option A — Build-time extraction script

Create a script that reads:

```text
docs\codebooks\CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md
```

and exports JSON:

```text
web_dashboard\data\cb07_semantic_hexagram64.json
```

Suggested script:

```text
scripts\export_cb07_semantics.py
```

Run with:

```bash
uv run python scripts/export_cb07_semantics.py
```

### Option B — Frontend Markdown loader

If the dashboard serves docs through local server, fetch and parse the Markdown file directly.

But if browser file access blocks loading, prefer Option A.

Recommended:

```text
Use Option A for reliability.
```

---

## 7. CB-07 JSON Output Requirement

Exported JSON should include entries for all 64 semantic hexagrams.

Suggested structure:

```json
{
  "SEMHEX-21": {
    "id": "SEMHEX-21",
    "code": "21",
    "lower_bagua": "坎",
    "upper_bagua": "巽",
    "log_code": "LOG-21",
    "episode_code": "EP-21",
    "title": "...",
    "summary": "從求生探索找到成長路徑",
    "source": "CB-07"
  }
}
```

Exact fields can differ, but must include:

```text
semantic id
lower bagua
upper bagua
summary
source = CB-07
```

If CB-07 uses different official wording, preserve the official wording.

---

## 8. Markdown Parsing Requirement

CB-07 may be a Markdown table.

Your parser must support common Markdown table formats.

It should detect rows containing:

```text
SEMHEX-xx
LOG-xx
EP-xx
上下卦
語意
summary
卦辭
```

You must not assume only one exact column name.

Implement robust parsing:

```text
1. Read UTF-8.
2. Split Markdown table rows.
3. Normalize whitespace.
4. Extract semantic id / code id.
5. Extract lower / upper Bagua if present.
6. Extract summary / semantic text.
7. Validate 64 rows if possible.
```

If the parser cannot detect the expected table, stop and report:

```text
CB-07 parsing failed. Please inspect table format.
```

Do not silently fall back to placeholder for all rows.

---

## 9. Semantic Lookup Function

Implement or fix:

```javascript
resolveSemanticSummaryForLog(lowerBagua, upperBagua)
resolveSemanticSummaryForEpisode(startBagua, endBagua)
resolveSemanticByCodeRef(codeRef)
resolveSemanticByPair(lowerBagua, upperBagua)
```

Lookup order:

```text
1. Resolve pair to row-major index.
2. Try SEMHEX-xx in loaded CB-07 JSON.
3. Try LOG-xx mapping if CB-07 stores LOG id.
4. Try EP-xx mapping if CB-07 stores EP id.
5. Try pair key lower_bagua + upper_bagua.
6. If no result, show clean fallback.
```

Do not display corrupted fallback.

---

## 10. Correct Row-Major Mapping

Use Bagua order:

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

Formula:

```text
index = (row_index - 1) * 8 + column_index
```

Examples:

```text
乾 -> 兌 = LOG-08
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

Forbidden:

```text
巽 -> 乾 = LOG-37
LOG-08 = 乾 -> 坤
```

---

## 11. Clean Display Sanitizer

Implement a sanitizer before rendering any visible text.

Suggested function:

```javascript
function cleanDisplayText(value, fallback = "") {
  // Convert to string safely.
  // Reject null, undefined, NaN.
  // Reject "??", "?->?", "鏡?", "undefined", "null".
  // Reject obvious mojibake / corrupted strings.
  // Return fallback if invalid.
}
```

Forbidden visible strings:

```text
??
?->?
鏡?
undefined
null
NaN
歞囗
�
Yi Reference
semanticRef
SEMHEX-xx in normal UI
```

Clean fallback:

```text
語意說明待補，請參照 CB-07。
```

Use fallback only for the semantic summary field, not as random inline row text.

---

## 12. LogSequence Row Cleanup

Fix the row renderer.

Currently it appears to render:

```text
LOG badge + corrupted semantic suffix
```

Change it to:

```text
LOG-21 badge
坎 -> 巽
```

Optional third line:

```text
語意：<short CB-07 summary if clean>
```

If summary is missing, do not show fallback in the compact row.  
Only show fallback inside the popup.

This prevents rows from being filled with fallback text or corrupted text.

---

## 13. Must Remove User-Facing Yi Reference

Do not show these in normal UI:

```text
Yi Reference
semanticRef
Semantic Ref
SEMHEX-xx
```

They may remain internally in data or debug mode.

If debug mode exists, it must be hidden by default.

---

## 14. Encoding Requirement

All files must be UTF-8.

HTML must include:

```html
<meta charset="UTF-8">
```

Python export script must write:

```python
path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
```

Do not use encodings that corrupt Chinese text.

---

## 15. Validation Requirements

Create or update validation / smoke checks.

At minimum:

```text
1. CB-07 file exists.
2. CB-07 parser extracts more than 0 semantic entries.
3. Preferably CB-07 parser extracts 64 entries.
4. LOG-08 resolves to 乾 -> 兌.
5. LOG-21 resolves to 坎 -> 巽.
6. LOG-33 resolves to 巽 -> 乾.
7. UI compact LogSequence row contains no mojibake.
8. Semantic popup contains no ?? / undefined / 鏡? / 歞囗.
9. Semantic lookup does not return fallback for every code if CB-07 parsed successfully.
```

If Python tests are used, run:

```bash
uv run pytest
```

---

## 16. Required Manual Validation

After implementation, this must work:

### Test A — CB-07 actually loaded

```text
1. Open browser console.
2. Confirm semantic table loaded count is not 0.
3. Ideally confirm loaded count = 64.
4. If count = 0, the task is not complete.
```

### Test B — LogSequence row clean

```text
1. Open 提案生成器 or 動態檢索.
2. Build canonical LogSequence:
   坎 -> 巽
   巽 -> 乾
3. Confirm rows show:
   LOG-21 坎 -> 巽
   LOG-33 巽 -> 乾
4. Confirm no corrupted suffix appears after LOG badges.
```

### Test C — Popup lookup

```text
1. Click LOG-21.
2. Confirm semantic summary is loaded from CB-07.
3. Click LOG-33.
4. Confirm semantic summary is loaded from CB-07.
5. Click LOG-08.
6. Confirm it shows 乾 -> 兌, not 乾 -> 坤, and no 鏡? / ?? appears.
```

### Test D — Fallback only when truly missing

```text
1. If a semantic row is missing, popup may show:
   語意說明待補，請參照 CB-07。
2. But this fallback must not appear for every LogCode if CB-07 contains data.
3. Compact LogSequence row should not display fallback text.
```

---

## 17. Required Pre-Implementation Report

Before coding, report:

```text
1. Whether CB-07 file exists at docs\codebooks.
2. Whether current dashboard has any semantic JSON file.
3. Whether current semantic loader reads CB-07 or only embedded demo data.
4. Which files will be modified.
5. Whether you will implement export script or frontend Markdown parser.
6. How you will prevent mojibake.
7. How you will clean the LogSequence row display.
8. How you will validate that CB-07 was actually loaded.
```

Do not start coding until this report is produced.

---

## 18. Required Final Report

After implementation, report:

```text
1. Files created.
2. Files modified.
3. How CB-07 is loaded.
4. How many semantic entries were parsed.
5. Where exported semantic JSON is stored, if any.
6. How to regenerate semantic JSON.
7. How LogSequence row cleanup was implemented.
8. How mojibake is blocked.
9. How to manually verify LOG-21 / LOG-33 / LOG-08.
10. Known limitations.
```

---

## 19. Acceptance Criteria

This patch is accepted only if:

```text
1. CB-07 is actually read or exported into dashboard data.
2. Semantic lookup no longer falls back for every code.
3. LogSequence rows no longer show corrupted suffix text.
4. LOG-21 row is clean.
5. LOG-33 row is clean.
6. LOG-08 resolves to 乾 -> 兌.
7. No user-visible Yi Reference / semanticRef / SEMHEX ref.
8. No user-visible ?? / undefined / 鏡? / 歞囗.
9. If semantic is missing, only clean fallback appears inside popup.
10. Compact rows do not show fallback spam.
11. UTF-8 is enforced.
```

---

## 20. Forbidden Behavior

Do not:

```text
1. Continue using only hardcoded demo semantic summaries.
2. Continue showing 「語意摘要未內建，請參照 CB-07。」 for every code.
3. Show corrupted suffix text after LOG badges.
4. Show Yi Reference / semanticRef / SEMHEX ref in normal UI.
5. Show LOG-08 as 乾 -> 坤.
6. Use LOG-37 for 巽 -> 乾.
7. Hide parser failure and proceed with fake fallback.
8. Write JSON with escaped / corrupted Chinese.
9. Put fallback text directly inside compact LogSequence rows.
```

---

## 21. Quick Summary

Fix the semantic pipeline:

```text
Read CB-07 for real.
Parse/export semantic table.
Use CB-07 lookup for every Log / Episode.
Clean the LogSequence row UI.
Remove corrupted suffixes.
Suppress mojibake.
Hide Yi Reference / SEMHEX refs from user UI.
Only show clean fallback when semantic is genuinely missing.
```
