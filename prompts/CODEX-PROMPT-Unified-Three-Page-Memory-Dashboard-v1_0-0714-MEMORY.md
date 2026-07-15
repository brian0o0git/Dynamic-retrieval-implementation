# CODEX PROMPT — Unified Three-Page Memory Dashboard

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Unified-Three-Page-Memory-Dashboard
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root: C:\Users\a5201\Desktop\0714-MEMORY
Target:
  - Merge Proposal Generator
  - Merge Pattern / Impression Learning Growth Simulator
  - Merge Dynamic Retrieval Dashboard
  - Build one website with three switchable pages/tabs and one shared live state
Execution:
  - Windows
  - uv
  - pytest
  - local browser dashboard
```

---

## 1. Role

You are Codex, the implementation worker for the `0714-MEMORY` project.

Your task is to merge these three GUI directions into **one unified local web dashboard**:

```text
1. Proposal Generator / LogSequence Builder / Episode Semantic Popup
2. Pattern / Impression Learning Tree Update GUI
3. Learning Tree Growth / Repeatable Scenarios Upgrade
```

The final website must have three switchable pages:

```text
Page 1: 提案生成器
Page 2: Pattern / Impression 重複學習成長模擬器
Page 3: 動態檢索
```

All three pages must share one live Memory State.

---

## 2. Mandatory Path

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

## 3. Required Document Reading

Before coding, read:

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
prompts
```

Start from:

```text
CB-INDEX
CONST-INDEX
SCHEMA-INDEX
RFC-INDEX
```

Important files:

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
SCHEMA-04 Pattern
SCHEMA-05 Impression
SCHEMA-06 Retrieval Query / Result / Trace
SCHEMA-07 LearningCandidate / MutationRecord / AuditRecord

CONST-02 Log-Episode Boundary
CONST-03 Pattern-Impression
CONST-04 Retrieval
CONST-05 Learning-Mutation

RFC-1003
RFC-1004
RFC-1005
RFC-1006
RFC-1007
RFC-1008
RFC-1011
```

If required docs are missing, stop and report before coding.

---

## 4. Core Goal

Build one website where:

```text
Page 1 produces LearningCandidate proposal.
Page 2 receives that exact proposal as its first step.
Page 2 applies approved Mutation + Audit and grows Pattern / Impression tree.
Page 3 immediately sees the updated Impression Tree during retrieval.
Page 3 can generate RetrievalResult.
Page 1 can use Page 3 RetrievalResult in its dropdown.
```

Do not build three isolated demos.

---

## 5. Required Shared State

Implement a central frontend state store such as `DashboardState`.

It must include at least:

```yaml
codebooks:
  baguaOrder
  baguaBits
  sixiangBits
  baguaPositionModes
  logCodeLookup
  episodeCodeLookup
  semanticHexagramLookup

proposalState:
  currentScenario
  currentLogSequence
  derivedEpisodeCode
  selectedRetrievalResult
  selectedTopImpression
  selectedTopPattern
  currentProposalType
  currentLearningCandidate
  proposalHistory

memoryState:
  impressions
  patterns
  episodes
  logs
  learningCandidates
  mutationRecords
  auditRecords

retrievalState:
  currentQuery
  currentResult
  currentTrace
  activeEpisodeCode
  activeLogSequence
  highlightedNodes
  prunedNodes

learningState:
  activeLearningCandidate
  activeMutationRecord
  activeAuditRecord
  currentStep
  growthHistory
  growthSummary

uiState:
  activePage
  selectedPopup
```

Use `localStorage` if possible so state persists during page navigation.

---

## 6. Required Cross-Page Events

### 6.1 Page 1 -> Page 2

When Page 1 generates a proposal:

```text
onProposalGenerated(learningCandidate)
```

Must do:

```text
1. Add candidate to proposalHistory.
2. Set learningState.activeLearningCandidate.
3. Page 2 first step changes from "產生提案" to "接收提案".
4. Page 2 displays the exact LearningCandidate from Page 1.
5. Page 2 must not generate a different proposal unless user explicitly selects demo mode.
```

### 6.2 Page 2 -> Page 3

When Page 2 applies MutationRecord + AuditRecord and updates tree:

```text
onMemoryMutationApplied(mutationRecord, auditRecord, updatedMemoryState)
```

Must do:

```text
1. Update global memoryState.
2. Rerender Page 2 tree.
3. Rerender Page 3 dynamic retrieval tree immediately.
4. Refresh Page 1 Top Impression / Top Pattern dropdowns.
```

### 6.3 Page 3 -> Page 1

When Page 3 completes retrieval:

```text
onRetrievalCompleted(retrievalResult, retrievalTrace)
```

Must do:

```text
1. Update retrievalState.
2. Add RetrievalResult to Page 1 RetrievalResult selector.
3. Allow Page 1 to generate a proposal from this RetrievalResult.
```

---

## 7. Recommended File Structure

Preferred single-site structure:

```text
web_dashboard\
  index.html
  styles.css
  app.js
  data\
    dashboard_seed_state.json
    codebook_semantics.json
    demo_memory_tree.json
    demo_proposal_cases.json
  README-unified-dashboard.md
```

Optional JS modules:

```text
web_dashboard\js\state.js
web_dashboard\js\codebookLookup.js
web_dashboard\js\proposalPage.js
web_dashboard\js\learningPage.js
web_dashboard\js\retrievalPage.js
web_dashboard\js\semanticPopup.js
web_dashboard\js\renderTree.js
```

Preferred implementation:

```text
single index.html with tab navigation
```

---

## 8. Page 1 — 提案生成器

Page 1 must contain:

```text
1. 情境模式下拉選單
2. LogSequence 下拉式組成器
3. EpisodeCode 自動推導
4. RetrievalResult 下拉選單
5. Top Impression 下拉選單
6. Top Pattern 下拉選單
7. 提案類型自動判斷
8. LearningCandidate 預覽
9. 提案驗證清單
10. 送入 Learning Gate
11. 提案歷史
12. Log / Episode 語意卦辭彈窗
13. 四象模式顯示
```

### 8.1 Scenario Dropdown

Options:

```text
強化既有 Pattern
在既有 Impression 下新增 Pattern
新增 Impression 分支
修正既有 Pattern
修正既有 Impression
測試非法直接修改
```

### 8.2 LogSequence Builder

Each Log row has dropdowns:

```text
lower_bagua
upper_bagua
```

Must support:

```text
Add Log
Remove Log
Validate continuity
Auto-resolve LogCode
Auto-resolve SemanticHexagram reference
Display lower / upper Sixiang mode
```

Canonical sequence:

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
```

Forbidden:

```text
巽 -> 乾 must not be LOG-37
```

### 8.3 EpisodeCode Auto Derivation

Derive:

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

Canonical:

```text
LOG-21: 坎 -> 巽
LOG-33: 巽 -> 乾
=> EP-17: 坎 -> 乾
```

If discontinuous:

```text
無法推導：LogSequence 不連續
```

### 8.4 Retrieval / Target Routing

RetrievalResult dropdown includes:

```text
RR-000001
RR-000002
RR-000003
RR-BLOCK-001
plus dynamic RetrievalResults from Page 3
```

Top Impression dropdown includes:

```text
existing IMP-*
NEW_IMPRESSION
```

Top Pattern dropdown includes:

```text
existing PAT-* under selected Impression
NEW_PATTERN_UNDER_SELECTED_IMPRESSION
NONE
```

### 8.5 Proposal Decision Table

Use:

| Condition | Proposal Type |
|---|---|
| Existing Impression + Existing Pattern | update_existing_pattern_support |
| Existing Impression + NEW_PATTERN | create_pattern_under_existing_impression |
| NEW_IMPRESSION + NEW_PATTERN | create_new_impression_with_first_pattern |
| Existing Impression + NONE Pattern | suggest_create_pattern_under_existing_impression |
| No Retrieval Match | suggest_create_new_impression |
| Human Correction | correction_pattern_or_impression |
| Direct Mutation Attempt | blocked_requires_learning_candidate |

Display decision in Traditional Chinese.

### 8.6 LearningCandidate Preview

Preview must include:

```text
learning_candidate_id
candidate_state = proposed
source_ref
target_object_type
target_object_ref
mutation_action
mutation_target_field
proposed_change
episode_code_refs
log_code_refs
semantic_hexagram_refs
internal modes
validation flags
```

Must show:

```text
這只是提案，尚未正式更新 Memory。
```

When user clicks `送入 Learning Gate`, pass this candidate to Page 2.

---

## 9. Page 2 — Pattern / Impression 重複學習成長模擬器

Page 2 must contain:

```text
1. Active LearningCandidate panel
2. Learning pipeline
3. Pattern / Impression tree growth visualization
4. Before / After diff
5. Growth Summary
6. Growth History
7. Repeatable controls
8. Blocked governance cases
```

### 9.1 Replace Old First Step

If `learningState.activeLearningCandidate` exists:

```text
Page 2 first step = 接收提案
```

It must show the LearningCandidate from Page 1.

Do not generate a separate unrelated proposal.

### 9.2 Learning Flow

```text
LearningCandidate
  -> Learning Gate
    -> MutationRecord
      -> AuditRecord
        -> Update Tree
```

### 9.3 Repeatable Growth

Controls must support:

```text
Run Full Flow
Repeat Same Scenario
Add Another Pattern
Add Another Impression
Reset Current Scenario
Reset Session
```

IDs must be unique:

```text
LC-...
MUT-...
AUD-...
PAT-CAND-...
IMP-CAND-...
```

### 9.4 Visible Growth

Pattern growth:

```text
support_count increases
occurrence_count increases
source_episode_refs increase
new Pattern nodes actually appear
```

Impression growth:

```text
new Impression node actually appears
new Impression has at least one Pattern
new Pattern has at least one Episode ref
```

Do not fake growth with only text or counters.

### 9.5 Broadcast Update

After MutationRecord + AuditRecord:

```text
Update memoryState
Rerender Page 2
Rerender Page 3
Refresh Page 1 dropdowns
```

---

## 10. Page 3 — 動態檢索

Page 3 must contain:

```text
1. Memory Block / Impression Tree visualization
2. Dynamic retrieval flow
3. Episode input and control
4. Retrieval progress panel
5. Retrieval result panel
6. Count sequence panel
7. Semantic popup
```

### 10.1 Replace Raw Episode Input

The original Episode input must be replaced by the same LogSequence dropdown builder logic:

```text
select LogSequence
auto-resolve LOG-*
auto-derive EP-*
run retrieval with derived EpisodeCode
```

### 10.2 Dynamic Retrieval Flow

Display:

```text
New Episode Code In
Leaf Activation
Pattern Matching
Branch Pruning
Impression Convergence
Update Count Sequence
Retrieval Complete
```

### 10.3 Updated Memory

Page 3 must always use current `memoryState`.

If Page 2 adds a Pattern:

```text
Page 3 tree shows the new Pattern.
```

If Page 2 adds an Impression:

```text
Page 3 tree shows the new Impression branch.
```

### 10.4 Retrieval Result Broadcast

When retrieval completes:

```text
Create RetrievalResult
Create RetrievalTrace
Add RetrievalResult to Page 1 selector
```

---

## 11. Semantic Lookup and Mojibake Fix

The existing semantic display has problems:

```text
亂碼
wrong semantic meaning
non-codebook lookup
```

Fix this.

### 11.1 UTF-8

All HTML must include:

```html
<meta charset="UTF-8">
```

All JS / CSS / JSON files must be saved as UTF-8.

### 11.2 Codebook-Based Lookup

Semantic content must be resolved from codebook-based data:

```text
CB-01 Bagua external state
CB-02 Sixiang bits / mode
CB-03 Bagua position internal mode
CB-04 basin_route_evidence
CB-05 LogCode64
CB-06 EpisodeCode64
CB-07 SemanticHexagram64
```

### 11.3 Required Lookup Functions

Implement semantic lookup helpers:

```javascript
resolveLogCode(lowerBagua, upperBagua)
resolveEpisodeCode(startBagua, endBagua)
resolveSemanticHexagramRef(codeRef)
resolveBaguaExternalState(bagua)
resolveSixiangMode(bagua, position)
resolveBasinRouteEvidence(bagua, position, internalMode)
getLogSemanticCard(log)
getEpisodeSemanticCard(episode)
```

### 11.4 No Wrong Fallbacks

If exact semantic text is unavailable:

```text
Do not invent wrong meaning.
Do not show garbled text.
Show:
語意說明待補，請參照 CB-07。
```

Still show:

```text
code_ref
bagua pair
external states
internal modes
derivation
source codebook reference
```

### 11.5 Canonical Cards

#### LOG-21 / 坎 -> 巽

Show:

```text
LogCode: LOG-21
上下卦: 下卦 坎 / 上卦 巽
外部五行:
  坎 = 缺水 過火 缺木
  巽 = 過水 過火 缺木
external_transition:
  缺水過火缺木 -> 過水過火缺木
changed_axes: 水
四象模式:
  坎 lower = 防守
  巽 upper = 專家
semantic_ref: SEMHEX-21
語意摘要: 從求生探索找到成長路徑
```

#### LOG-33 / 巽 -> 乾

Show:

```text
LogCode: LOG-33
上下卦: 下卦 巽 / 上卦 乾
外部五行:
  巽 = 過水 過火 缺木
  乾 = 過水 過火 過木
external_transition:
  過水過火缺木 -> 過水過火過木
changed_axes: 木
四象模式:
  巽 lower = 混亂
  乾 upper = 專家
semantic_ref: SEMHEX-33
```

#### EP-17 / 坎 -> 乾

Show:

```text
EpisodeCode: EP-17
起點: 坎
終點: 乾
Derivation:
  first_log.lower_bagua = 坎
  last_log.upper_bagua = 乾
LogSequence:
  LOG-21 + LOG-33
semantic_ref: SEMHEX-17
注意:
  EpisodeCode 是摘要，不可以取代 LogSequence。
```

---

## 12. Correct Code Mapping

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

Bagua bits:

```text
乾 = 111
離 = 101
坎 = 010
坤 = 000
巽 = 110
艮 = 100
震 = 001
兌 = 011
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

## 13. Navigation

Top navigation:

```text
提案生成器
學習成長模擬器
動態檢索
```

Switching pages must preserve state.

Preferred:

```text
single index.html with three page sections
```

If separate HTML pages are used, use `localStorage` to preserve shared state.

---

## 14. Validation Panel

Add validation checks:

```text
1. Three pages exist.
2. Page 1 generated proposal appears in Page 2.
3. Page 2 tree update appears in Page 3.
4. Page 3 retrieval result appears in Page 1 dropdown.
5. Page 3 Episode input uses LogSequence builder.
6. LOG-21 and LOG-33 resolve correctly.
7. EP-17 derives correctly.
8. Semantic popup has no mojibake.
9. Semantic lookup uses codebook mapping.
10. 巽 -> 乾 is LOG-33, not LOG-37.
11. EpisodeCode does not replace LogSequence.
12. basin_route_evidence is not external_transition.
```

---

## 15. Required Full Manual Scenario

The dashboard must support:

```text
1. Go to 提案生成器.
2. Build LogSequence:
   坎 -> 巽
   巽 -> 乾
3. Confirm:
   LOG-21
   LOG-33
   EP-17
4. Select:
   RR-000002
   IMP-000001
   NEW_PATTERN_UNDER_SELECTED_IMPRESSION
5. Generate LearningCandidate.
6. Go to 學習成長模擬器.
7. Confirm first step already contains the generated LearningCandidate.
8. Approve -> Mutation -> Audit -> Update Tree.
9. Confirm new Pattern appears under IMP-000001.
10. Go to 動態檢索.
11. Confirm new Pattern appears in the tree.
12. Build same LogSequence in Retrieval page.
13. Run retrieval.
14. Confirm retrieval uses updated tree.
15. Click LOG-21 / LOG-33 / EP-17 and confirm semantic popup is correct.
```

---

## 16. Pre-Implementation Report

Before coding, report:

```text
1. Repository root detected
2. Existing web_dashboard files found
3. Whether current dashboard is single page or multiple pages
4. Which files will be created
5. Which files will be modified
6. How three-page navigation will be implemented
7. How shared state will be implemented
8. How Proposal -> Learning handoff will be implemented
9. How Learning -> Retrieval update broadcast will be implemented
10. How Retrieval -> Proposal result broadcast will be implemented
11. How semantic lookup will use Codebook
12. How mojibake / wrong semantic text will be prevented
```

Do not start coding until this report is produced.

---

## 17. Final Report

After implementation, report:

```text
1. Files created
2. Files modified
3. How to open the unified dashboard
4. How to switch among the three pages
5. How to verify Proposal -> Learning handoff
6. How to verify Learning -> Retrieval tree update
7. How to verify Retrieval -> Proposal dropdown update
8. How to build LogSequence and auto-generate EpisodeCode
9. How semantic popup is generated from Codebook
10. Any fallback semantic text and why
11. Manual validation checklist
12. Known limitations
```

---

## 18. Acceptance Criteria

Accepted only if:

```text
1. One website contains three switchable pages:
   - 提案生成器
   - 學習成長模擬器
   - 動態檢索
2. All three pages share live memory state.
3. Proposal generated on Page 1 becomes Page 2's active first-step proposal.
4. Page 2 memory tree updates propagate to Page 3 immediately.
5. Page 3 retrieval results can appear in Page 1 RetrievalResult selector.
6. Page 3 Episode input uses LogSequence dropdown builder.
7. EpisodeCode is auto-derived from LogSequence.
8. LOG-21 / LOG-33 / EP-17 are correct.
9. 巽 -> 乾 is not LOG-37.
10. Semantic popups are readable, not mojibake.
11. Semantic popups use Codebook-based lookup.
12. Four-mode / Sixiang mode is visible for Log / Episode semantic cards.
13. Pattern / Impression growth remains repeatable.
14. Proposal does not directly mutate Memory.
15. Mutation still requires approved LearningCandidate.
16. AuditRecord remains append-only.
```

---

## 19. Forbidden Behavior

Do not:

```text
1. Keep the three pages as isolated demos with separate state.
2. Force user to refresh to see updates.
3. Let Page 2 generate an unrelated proposal when Page 1 already sent one.
4. Let Page 3 keep an outdated tree after Page 2 mutates Memory.
5. Keep Page 3 Episode input as raw EpisodeCode-only.
6. Hardcode wrong semantic text.
7. Display mojibake.
8. Invent semantic meaning when CB-07 does not provide it.
9. Use LOG-37 for 巽 -> 乾.
10. Swap 巽 and 兌.
11. Treat EpisodeCode as replacement for LogSequence.
12. Treat basin_route_evidence as external_transition.
13. Let Retrieval directly create MutationRecord.
14. Let proposal directly update Pattern / Impression tree.
```

---

## 20. Quick Summary

Build a unified three-page dashboard:

```text
Page 1:
  提案生成器
  LogSequence -> EpisodeCode -> Routing -> LearningCandidate

Page 2:
  學習成長模擬器
  LearningCandidate -> Learning Gate -> Mutation -> Audit -> Tree Growth

Page 3:
  動態檢索
  LogSequence -> EpisodeCode -> Retrieval over updated Impression Tree
```

All three pages must share state.

Most important integration:

```text
Page 1 proposal replaces Page 2 first step.
Page 2 tree growth updates Page 3 retrieval tree.
Page 3 retrieval result can feed back into Page 1.
```

Semantic popup must be correct, readable, and based on Codebook.
