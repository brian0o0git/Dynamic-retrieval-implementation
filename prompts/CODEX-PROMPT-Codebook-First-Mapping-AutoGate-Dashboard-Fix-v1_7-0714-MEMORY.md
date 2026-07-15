# CODEX PROMPT — Codebook-First Mapping Fix / No Hardcoded LOG-EP Patch / Dashboard Auto Gate

```text
Prompt Type: Codex Implementation Patch Prompt
Prompt ID: CODEX-PROMPT-Codebook-First-Mapping-AutoGate-Dashboard-Fix
Version: v1.7
Workspace Name: 0714-MEMORY
Patch Date: 2026-07-15
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target:
  - 必須以 Codebook 為唯一權威來源修正 LOGCODE / EPISODECODE 對應
  - 不可針對 LOG-08、EP-08、LOG-21、LOG-33、EP-17 寫 hardcoded exception
  - 必須實際讀取 / 匯出 / 載入 CB-05 與 CB-06 後建立 lookup
  - 八卦順序必須從 Codebook 確認：
    乾 - 離 - 坎 - 坤 - 巽 - 艮 - 震 - 兌
  - 修正前端 code -> pair 反查錯誤，例如 LOG-08 / EP-08 不可顯示成 乾 -> 離
  - LOG 五行循環路徑必須依 CB-04 查詢，卦象 + 四象模式，穩定路徑優先
  - 語意摘要必須依 CB-07 查詢，不可 fallback for all
  - 第三頁動態檢索保留逐步播放、剪枝、自動播放與循環播放
  - Auto Learning Gate 預設 Assisted Auto，自動核准低風險提案
```

---

## 1. Role

You are Codex, the implementation worker for the `0714-MEMORY` project.

This is a correction and upgrade patch for the unified VET-C memory dashboard.

The highest priority rule is:

```text
Codebook first.
Examples are validation tests only.
No hardcoded patch table.
If Codebook parsing fails, stop and report.
```

Do **not** fix only specific cases such as `LOG-08` or `EP-08`.

You must fix the root cause:

```text
CB-05 / CB-06 loading
CB-05 / CB-06 parsing
code -> pair lookup
pair -> code lookup
zero-based / one-based index conversion
row-major ordering
frontend display using stale demo data instead of codebook lookup
```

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

## 3. Required Reading Before Coding

Before coding, read these folders:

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
docs\codebooks\CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md
docs\constitution\CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
docs\schemas\SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md
docs\rfc\RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

Mandatory Codebooks:

```text
docs\codebooks\CB-01-External-Bagua-8-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-02-Internal-Sixiang-4-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-03-Bagua-Position-Internal-Mode-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-04-Route-Candidate-Cycle-Path-Codebook-v2_2-0714-MEMORY.md
docs\codebooks\CB-05-LogCode64-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-06-EpisodeCode64-Codebook-v2_0-0714-MEMORY.md
docs\codebooks\CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md
```

Mandatory RFC / Constitution references:

```text
CONST-02 Log-Episode Boundary
CONST-03 Pattern-Impression
CONST-04 Retrieval
CONST-05 Learning-Mutation

RFC-1003 LogInstance Builder
RFC-1004 EpisodeInstance Builder
RFC-1005 Pattern Builder
RFC-1006 Impression Consolidation
RFC-1007 Retrieval Runtime
RFC-1008 Learning Gate & Mutation
RFC-1011 Runtime Orchestration
```

If any mandatory Codebook is missing or cannot be parsed, stop and report before coding.

---

## 4. User-Confirmed Bagua Order

The user reconfirmed the authoritative Bagua order:

```text
乾 - 離 - 坎 - 坤 - 巽 - 艮 - 震 - 兌
```

This order must be read from or validated against the Codebook.

This order must be used consistently for:

```text
CB-05 LogCode64
CB-06 EpisodeCode64
CB-07 SemanticHexagram64
frontend dropdown ordering
code -> pair inverse lookup
pair -> code forward lookup
validation cases
semantic popup
dynamic retrieval query display
```

Do not use any other order.

Do not swap:

```text
巽 and 兌
```

---

## 5. Core Bug To Fix

The current UI shows:

```text
LOG-08 = 乾 -> 離
EP-08 = 乾 -> 離
```

This is a symptom of a wrong lookup pipeline.

With the Codebook-confirmed order:

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

row-major indexing means:

```text
01 = 乾 -> 乾
02 = 乾 -> 離
03 = 乾 -> 坎
04 = 乾 -> 坤
05 = 乾 -> 巽
06 = 乾 -> 艮
07 = 乾 -> 震
08 = 乾 -> 兌
```

Therefore, after loading CB-05 / CB-06, the dashboard should validate that:

```text
LOG-08 matches the CB-05 official row.
EP-08 matches the CB-06 official row.
```

Do not manually set these values in a local exception table.

---

## 6. Forbidden Hardcoded Fix

Do not implement:

```javascript
if (code === "LOG-08") return ["乾", "兌"];
if (code === "EP-08") return ["乾", "兌"];
if (code === "LOG-21") return ["坎", "巽"];
if (code === "LOG-33") return ["巽", "乾"];
if (code === "EP-17") return ["坎", "乾"];
```

Do not implement any local exception table such as:

```text
LOG-08 -> 乾兌
EP-08 -> 乾兌
LOG-21 -> 坎巽
LOG-33 -> 巽乾
EP-17 -> 坎乾
```

These are validation cases only.

The source of truth must be:

```text
CB-05 for LogCode64
CB-06 for EpisodeCode64
```

---

## 7. Required Codebook-Authoritative Lookup

Build lookup tables from Codebook data:

```javascript
logCodeLookup
episodeCodeLookup

pairToLogCode
pairToEpisodeCode

logCodeToPair
episodeCodeToPair
```

Required behavior:

```text
1. Load CB-05.
2. Parse all official LOG rows.
3. Build LOG code -> lower/upper pair lookup.
4. Build lower/upper pair -> LOG code lookup.
5. Load CB-06.
6. Parse all official EP rows.
7. Build EP code -> start/end pair lookup.
8. Build start/end pair -> EP code lookup.
9. Use these tables everywhere in frontend.
10. Remove or override stale embedded demo mappings with Codebook-derived mappings.
```

If Codebook-derived lookup conflicts with demo data:

```text
Codebook wins.
```

---

## 8. Required Codebook Export Strategy

Recommended:

```text
scripts\export_codebooks_for_dashboard.py
```

The script should read Markdown Codebooks and export normalized JSON into:

```text
web_dashboard\data\cb01_external_bagua.json
web_dashboard\data\cb02_sixiang.json
web_dashboard\data\cb03_bagua_position_modes.json
web_dashboard\data\cb04_route_candidates.json
web_dashboard\data\cb05_logcode64.json
web_dashboard\data\cb06_episodecode64.json
web_dashboard\data\cb07_semantic_hexagram64.json
```

Run with:

```bash
uv run python scripts/export_codebooks_for_dashboard.py
```

The dashboard must load those JSON files.

If a frontend Markdown loader already exists and can reliably load local files under the local server, it may be used, but it must prove that it loaded the actual Codebooks.

---

## 9. Markdown Parser Requirements

The parser must:

```text
1. Read UTF-8.
2. Parse Markdown tables robustly.
3. Support minor column name variations.
4. Extract code id.
5. Extract lower/start Bagua.
6. Extract upper/end Bagua.
7. Extract semantic summary where relevant.
8. Extract route_path, internal_mode, stability where relevant.
9. Validate non-zero row counts.
10. Prefer 64-row validation for CB-05 / CB-06 / CB-07.
```

If parsing fails:

```text
Stop and report.
Do not silently use fake fallback mapping.
Do not proceed with embedded broken demo data.
```

---

## 10. Row-Major Fallback Is Validation Logic, Not Source of Truth

If CB-05 / CB-06 explicitly state that they use row-major order, row-major functions may be used to cross-check the parsed table.

But the implementation must still treat the Codebook as authority.

Validation helper:

```javascript
const BAGUA_ORDER = ["乾", "離", "坎", "坤", "巽", "艮", "震", "兌"];

function resolvePairFromIndex(index) {
  const n = Number(index);
  const rowIndex = Math.floor((n - 1) / 8);
  const colIndex = (n - 1) % 8;
  return {
    lowerBagua: BAGUA_ORDER[rowIndex],
    upperBagua: BAGUA_ORDER[colIndex],
  };
}

function resolveIndexFromPair(lowerBagua, upperBagua) {
  const rowIndex = BAGUA_ORDER.indexOf(lowerBagua) + 1;
  const colIndex = BAGUA_ORDER.indexOf(upperBagua) + 1;
  return (rowIndex - 1) * 8 + colIndex;
}
```

Use this to detect parser / display bugs, not to hardcode only specific cases.

---

## 11. Validation Cases After Codebook Loading

After CB-05 and CB-06 are loaded, validate:

```text
LOG-08 lookup result equals CB-05 official LOG-08 row.
EP-08 lookup result equals CB-06 official EP-08 row.
LOG-21 lookup result equals CB-05 official LOG-21 row.
LOG-33 lookup result equals CB-05 official LOG-33 row.
EP-17 lookup result equals CB-06 official EP-17 row.
```

Expected row-major smoke outcomes with the confirmed order:

```text
LOG-08 = 乾 -> 兌
EP-08 = 乾 -> 兌
LOG-21 = 坎 -> 巽
LOG-33 = 巽 -> 乾
EP-17 = 坎 -> 乾
```

These expected results are smoke tests only.

If any validation fails:

```text
1. Do not patch only that individual value.
2. Inspect CB-05 / CB-06 parser.
3. Inspect row-major order source.
4. Inspect zero-based / one-based conversion.
5. Inspect whether frontend loaded stale demo JSON.
6. Inspect whether display uses wrong pair fields.
7. Report the root cause.
```

---

## 12. Frontend Display Rule

Any place that displays a code pair must use Codebook-derived lookup:

```text
LogSequence builder rows
Proposal Generator page
Learning Growth page
Dynamic Retrieval page
Semantic popup
Episode popup
Tree leaf labels
Validation panels
History panels
```

Do not compute display pair from stale embedded demo data.

Do not display:

```text
LOG-08 乾 -> 離
EP-08 乾 -> 離
```

if CB-05 / CB-06 says otherwise.

---

## 13. CB-04 Route Candidate Rule

CB-04 is the only authority for 五行循環路徑.

Do not hardcode only canonical route examples.

Required behavior:

```text
1. Parse CB-04.
2. Find route candidates by:
   - bagua
   - internal_mode
3. Prefer stable route.
4. If no stable route exists, use unstable route.
5. If neither exists, show clean fallback.
```

User-facing label:

```text
五行循環路徑
```

Do not show:

```text
basinRouteEvidence
```

as a primary user-facing label.

---

## 14. Five-Element Cycle Route Selection

For every Log semantic card:

```text
下卦路徑：
lower_bagua + lower position mode -> CB-04 route candidate

上卦路徑：
upper_bagua + upper position mode -> CB-04 route candidate
```

Route priority:

```text
1. bagua == target bagua
2. internal_mode == target mode
3. stable route first
4. unstable route second
5. clean fallback if none
```

Suggested function:

```javascript
function resolveFiveElementCycleRoute(bagua, position, mode) {
  const candidates = findCB04Routes({ bagua, internalMode: mode });

  const stable = candidates.find(c =>
    c.stability === "stable" ||
    c.stability === "穩定" ||
    c.status === "stable" ||
    c.route_status === "stable" ||
    c.is_stable === true
  );

  if (stable) {
    return {
      route: stable.route_path,
      stability: "穩定",
      source: "CB-04"
    };
  }

  const unstable = candidates.find(c =>
    c.stability === "unstable" ||
    c.stability === "不穩定" ||
    c.status === "unstable" ||
    c.route_status === "unstable" ||
    c.is_stable === false
  );

  if (unstable) {
    return {
      route: unstable.route_path,
      stability: "不穩定候選",
      source: "CB-04"
    };
  }

  return {
    route: null,
    stability: "待補",
    source: "CB-04"
  };
}
```

If CB-04 uses different field names, adapt the parser but preserve the behavior.

---

## 15. Five-Element Cycle Route Display

In Log semantic card, show:

```text
五行循環路徑：

下卦路徑：
<lower_bagua> + <lower_mode>（<穩定 / 不穩定候選>）
<route_path>

上卦路徑：
<upper_bagua> + <upper_mode>（<穩定 / 不穩定候選>）
<route_path>
```

If route missing:

```text
五行循環路徑待補，請參照 CB-04。
```

Do not show corrupted route text.

---

## 16. CB-07 Semantic Rule

CB-07 is the authority for semantic summaries.

The dashboard must load CB-07 or exported CB-07 JSON.

Do not show:

```text
語意摘要未內建，請參照 CB-07。
```

for every code if CB-07 was loaded.

Required lookup order:

```text
1. Resolve LogCode / EpisodeCode using CB-05 / CB-06.
2. Resolve semantic by Codebook-derived pair / code.
3. Display CB-07 official summary.
4. If missing, show clean fallback only inside semantic popup:
   語意說明待補，請參照 CB-07。
```

Do not display fallback spam in compact LogSequence rows.

---

## 17. Clean Display Rule

Suppress corrupted or internal strings.

Do not show in normal user UI:

```text
Yi Reference
semanticRef
SEMHEX-xx
??
?->?
鏡?
undefined
null
NaN
歞囗
�
```

Compact LogSequence rows should show only clean content, for example:

```text
LOG-21　坎 -> 巽
LOG-33　巽 -> 乾
```

Optional short semantic summary is allowed only if loaded cleanly from CB-07.

---

## 18. Auto Learning Gate Modes

Implement modes:

```text
Manual 手動核准
Assisted Auto 自動核准低風險
Full Auto 全自動成長
```

Default:

```text
Assisted Auto 自動核准低風險
```

---

## 19. Auto Gate Decision Inputs

After user inputs LogSequence, automatically compute:

```text
1. LogCode sequence
2. continuity validation
3. EpisodeCode
4. semantic lookup status
5. external field lookup status
6. Sixiang mode lookup status
7. RetrievalResult
8. Pattern score
9. Impression score
10. novelty score
11. proposed mutation type
12. mutation risk level
```

---

## 20. Auto Proposal Decision

After LogSequence input, classify update:

| Condition | Proposal Type | Auto Behavior |
|---|---|---|
| LogSequence invalid | reject_invalid_log_sequence | Auto Reject |
| Pattern score >= 0.85 | update_existing_pattern_support | Auto Approve in Assisted Auto |
| Impression score >= 0.70 and Pattern score < 0.85 | create_pattern_under_existing_impression | Auto Approve only if confidence >= 0.80 |
| Impression score < 0.60 | create_new_impression_candidate | Candidate only, see repetition rule |
| 0.60 <= Impression score < 0.70 | needs_human_review | Manual Review |
| target field ambiguous | reject_invalid_target_field | Auto Reject |
| high-risk mutation | needs_human_review | Manual Review |

---

## 21. Low-Risk Auto Approval

In Assisted Auto mode, automatically approve:

```text
1. Pattern support_count +1
2. Pattern occurrence_count +1
3. Pattern source_episode_refs append one new Episode
4. Create Pattern under existing Impression if:
   - LogSequence valid
   - EpisodeCode derived
   - evidence exists
   - confidence >= 0.80
   - mutation target is explicit
   - no evidence-boundary violation
```

Do not auto-approve in Assisted Auto:

```text
1. Delete Pattern
2. Delete Impression
3. Deprecate / supersede existing memory
4. Overwrite source refs
5. Modify Log evidence
6. Modify external_transition
7. Modify route evidence
8. Modify semantic text
9. Correct existing Pattern / Impression metadata
```

High-risk changes must be:

```text
Needs Human Review
```

---

## 22. New Impression Auto Approval Rule

Implement:

```text
If create_new_impression_candidate appears for a motif first time:
  create IMP-CAND-xxxx
  status = candidate / pending evidence
  no official consolidated Impression yet in Assisted Auto

If same new motif appears again:
  occurrence >= 2
  Auto Gate can approve official Impression
  create IMP-xxxx
  create first Pattern under it
  create MutationRecord
  create AuditRecord
```

Motif key:

```text
EpisodeCode + LogCode sequence
```

Example:

```text
motif_key = EP-17 | LOG-21,LOG-33
```

Store motif occurrence counter in shared state.

---

## 23. Auto Gate Must Still Produce Records

Even in Auto mode, never mutate Memory directly.

Valid flow:

```text
LogSequence
  -> EpisodeCode
  -> Retrieval
  -> LearningCandidate
  -> Auto Gate approves
  -> MutationRecord
  -> AuditRecord
  -> Tree Update
```

Invalid:

```text
LogSequence -> direct Pattern update
RetrievalResult -> direct MutationRecord
Auto Gate -> Tree Update without AuditRecord
```

Auto-approved records must include:

```text
approver_type: auto_gate
approver_id: AUTO-GATE-v1
approval_reason: deterministic validation passed
```

AuditRecord must remain append-only.

---

## 24. Auto Judge Panel

Add or update visible panel:

```text
自動判斷結果
```

Display:

```text
LogSequence 合法性
EpisodeCode
Pattern score
Impression score
novelty score
系統判斷
目標 Pattern / Impression
Auto Gate 結果
是否需要人工確認
即將產生的 MutationRecord
即將產生的 AuditRecord
```

---

## 25. Third Page Retrieval Auto Playback

Add / update controls:

```text
開始
下一步
自動播放
暫停
停止循環
重設
```

Playback settings:

```text
間隔：1000 ms
循環播放：ON / OFF
```

Default interval:

```text
1000 ms
```

Loop must be user selectable.

---

## 26. Auto Playback Behavior

### 開始

```text
Reset visual state.
Set current step to Step 1.
Do not jump ahead.
```

### 下一步

```text
Advance exactly one step.
```

### 自動播放

```text
Every 1000 ms:
  advance one retrieval step.
```

### 到 Step 7

If loop OFF:

```text
Stop at Step 7.
```

If loop ON:

```text
Wait 1000 ms.
Reset to Step 1.
Replay seven-step process.
```

### 暫停

```text
Pause timer and keep current visual state.
```

### 停止循環

```text
Stop timer.
Disable loop.
Keep current result.
```

### 重設

```text
Clear highlights, pruned branches, current result, timer.
Keep current LogSequence unless user resets session.
```

---

## 27. Third Page Must Still Prune Step-by-Step

Auto playback must use the same logic as manual 下一步.

Required behavior:

```text
Step 1: new Episode input shown only
Step 2: only Episode leaf nodes light up
Step 3: Pattern nodes light up
Step 4: non-matching branches dim
Step 5: best Impression converges
Step 6: count sequence updates
Step 7: completed
```

Do not skip visual changes during auto playback.

---

## 28. Manual Input Minimalism

After LogSequence input, provide:

```text
自動安排 Pattern / Impression
```

This button runs:

```text
1. derive EpisodeCode
2. run retrieval
3. auto proposal decision
4. auto gate validation
5. auto approve if allowed
6. create MutationRecord / AuditRecord if approved
7. update tree
```

Show full audit chain.

---

## 29. Required Safety Rules

Auto Gate must enforce:

```text
1. LogSequence continuous
2. EpisodeCode derived
3. Codebook mapping correct
4. source refs preserved
5. EpisodeCode does not replace LogSequence
6. Pattern signature does not replace source_episode_refs
7. Impression signature does not replace source_pattern_refs
8. external_transition and route evidence not mixed
9. mutation target field explicit
10. AuditRecord created
```

If any fails:

```text
Auto Reject
or Needs Human Review
```

---

## 30. Required Validation Checks

Add / update validation:

```text
1. CB-05 loaded successfully.
2. CB-06 loaded successfully.
3. CB-04 loaded successfully.
4. CB-07 loaded successfully.
5. LOG-08 matches CB-05 official row.
6. EP-08 matches CB-06 official row.
7. LOG-21 matches CB-05 official row.
8. LOG-33 matches CB-05 official row.
9. EP-17 matches CB-06 official row.
10. Route selection chooses stable route first.
11. If no stable route exists, unstable route is used and labeled 不穩定候選.
12. Assisted Auto approves support_count +1.
13. Assisted Auto does not auto-approve high-risk corrections.
14. New Impression auto-approves only after same motif appears at least twice.
15. Auto playback advances one step every 1000 ms.
16. Loop toggle works.
17. Pause / stop / reset works.
```

If tests exist, run:

```bash
uv run pytest
```

---

## 31. Manual Validation Checklist

### Test A — Codebook authoritative mapping

```text
1. Confirm dashboard reports CB-05 loaded.
2. Confirm dashboard reports CB-06 loaded.
3. Select/display LOG-08.
4. Confirm it matches CB-05 official row.
5. Select/display EP-08.
6. Confirm it matches CB-06 official row.
7. Confirm examples are validation only, not hardcoded exceptions.
```

### Test B — Canonical smoke tests

```text
1. Confirm LOG-21 = 坎 -> 巽.
2. Confirm LOG-33 = 巽 -> 乾.
3. Confirm EP-17 = 坎 -> 乾.
4. Confirm 巽 -> 乾 is not LOG-37.
```

### Test C — Route priority

```text
1. Click LOG-21.
2. Confirm 五行循環路徑 uses CB-04.
3. Confirm stable route is selected if available.
4. If only unstable route exists, confirm it is labeled 不穩定候選.
```

### Test D — Assisted Auto

```text
1. Input LogSequence that matches existing Pattern.
2. Click 自動安排 Pattern / Impression.
3. Confirm LearningCandidate is created.
4. Confirm Auto Gate approves low-risk support_count update.
5. Confirm MutationRecord and AuditRecord are created.
6. Confirm tree updates.
```

### Test E — New Impression repetition

```text
1. Input a new motif with low Impression score.
2. Confirm first occurrence creates Impression candidate only.
3. Input same motif again.
4. Confirm second occurrence can auto-approve new Impression creation.
```

### Test F — Retrieval auto playback

```text
1. Go to 動態檢索.
2. Input LogSequence.
3. Click 自動播放.
4. Confirm every second it advances exactly one step.
5. Turn loop ON.
6. Confirm after Step 7 it loops to Step 1.
7. Click 暫停.
8. Confirm it stops at current step.
9. Click 停止循環 / 重設.
10. Confirm timer stops and visual state resets.
```

---

## 32. Pre-Implementation Report

Before coding, report:

```text
1. Whether CB-05 / CB-06 / CB-04 / CB-07 files exist.
2. Whether current dashboard uses hardcoded mapping or parsed codebook mapping.
3. Where mapping logic currently lives.
4. Whether LOG-08 currently maps incorrectly and why.
5. Which files will be modified.
6. Whether codebook export script will be created or updated.
7. How parser failure will be handled.
8. How route priority stable-first will be implemented.
9. How Auto Gate mode will be represented.
10. How low-risk vs high-risk mutation rules will be implemented.
11. How new Impression repetition counter will be stored.
12. How third-page auto playback timer will be implemented.
```

Do not start coding until this report is produced.

---

## 33. Final Report

After implementation, report:

```text
1. Files created.
2. Files modified.
3. Which codebooks were loaded.
4. How many entries were parsed from CB-05 / CB-06 / CB-04 / CB-07.
5. How LOGCODE / EPISODECODE mapping is now derived from Codebook.
6. How validation examples are used as tests, not source data.
7. How 五行循環路徑 stable-first priority works.
8. How Auto Learning Gate works.
9. Default Auto Gate mode.
10. How new Impression auto-approval after 2 repeats works.
11. How retrieval auto playback works.
12. How to manually validate.
13. Known limitations.
```

---

## 34. Acceptance Criteria

Accepted only if:

```text
1. CB-05 is loaded or exported into dashboard data.
2. CB-06 is loaded or exported into dashboard data.
3. CB-04 is loaded or exported into dashboard data.
4. CB-07 is loaded or exported into dashboard data.
5. LOG / EP mapping is not implemented as local exception table.
6. Validation examples pass by Codebook-derived lookup.
7. If parser fails, implementation stops and reports instead of fake fallback.
8. 五行循環路徑 uses Bagua + Sixiang mode and CB-04.
9. 五行循環路徑 selects stable route first.
10. If no stable route exists, unstable route is selected and labeled 不穩定候選.
11. Assisted Auto mode is default.
12. Low-risk Pattern reinforcement can auto-approve.
13. High-risk mutation requires human review.
14. New Impression auto-approval requires same motif repeated at least twice.
15. MutationRecord and AuditRecord are still created in Auto mode.
16. Third page auto playback advances one step every 1000 ms.
17. Loop toggle works.
18. Pause / stop / reset controls work.
19. Cross-page shared state still works.
```

---

## 35. Forbidden Behavior

Do not:

```text
1. Hardcode a local exception table for LOG-08 / EP-08 / LOG-21 / LOG-33 / EP-17.
2. Treat examples as source of truth.
3. Continue if CB-05 / CB-06 parser fails.
4. Continue if CB-04 route parser fails without reporting.
5. Continue if CB-07 parser fails without reporting.
6. Override codebook-derived mapping with demo data.
7. Use LOG-37 for 巽 -> 乾.
8. Swap 巽 and 兌.
9. Select unstable route before stable route.
10. Label route as basinRouteEvidence in user-facing UI.
11. Auto-update Memory without LearningCandidate.
12. Auto-update Memory without MutationRecord.
13. Auto-update Memory without AuditRecord.
14. Auto-approve high-risk corrections in Assisted Auto.
15. Auto-create official Impression on first novel occurrence in Assisted Auto.
16. Auto playback jumping from Step 1 to Step 7 instantly.
17. Remove manual 下一步 button.
18. Break Page 1 / Page 2 / Page 3 shared state.
```

---

## 36. Quick Summary

Implement:

```text
1. Codebook-authoritative mapping:
   CB-05 / CB-06 are source of truth.
   Examples are validation tests only.

2. Codebook-authoritative routes:
   CB-04 is source of truth.
   Bagua + Sixiang mode.
   Stable route first.
   Unstable route only when no stable route exists.

3. Codebook-authoritative semantics:
   CB-07 is source of truth.
   No fake fallback for all rows.

4. Auto Learning Gate:
   default Assisted Auto.
   low-risk auto approve.
   high-risk human review.
   new Impression auto approve after same motif repeats twice.

5. Third page auto playback:
   every 1 second advance one step.
   loop toggle.
   pause / stop / reset.
```
