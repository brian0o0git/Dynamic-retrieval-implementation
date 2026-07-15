# CODEX PROMPT — Proposal Generator / LogSequence Builder / Episode Semantic Popup

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Proposal-Generator-LogSequence-Episode-Semantic-Popup
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target Feature:
  - Proposal Generator Visualization
  - LogSequence Dropdown Builder
  - EpisodeCode Auto Derivation
  - Retrieval Target Routing Selector
  - Log / Episode Semantic Popup
  - Sixiang Mode Display
  - LearningCandidate Preview

Related Sprint:
  - Sprint 6 GUI Visualization Extension
  - Pattern / Impression Learning Tree Growth Upgrade
  - Sprint 5 Learning Gate / Runtime Integration

Execution Environment:
  - Windows
  - uv
  - pytest
  - browser-based local web dashboard
  - openable by Chrome / Edge using local html file
```

---

## 1. Role

You are Codex acting as the implementation worker for the `0714-MEMORY` project.

Your task is to upgrade the existing VET-C web dashboard so that **LearningCandidate proposals are no longer generated as unexplained one-click events**.

The user must be able to visually see and control how a proposal is produced from:

```text
Scenario Mode
  -> LogSequence Builder
    -> EpisodeCode Auto Derivation
      -> RetrievalResult / Target Routing Selector
        -> Proposal Type Decision
          -> LearningCandidate Preview
            -> Send to Learning Gate
```

This feature must make the proposal generation process understandable, inspectable, repeatable, and semantically explainable.

---

## 2. Mandatory Repository Root

Use this repository root:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

Do not use:

```text
D:\Users\a5201\Desktop\0714-MEMORY
```

If environment variable exists:

```text
MEMORY_REPO_ROOT
```

you may use it as override.

Otherwise default to:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

---

## 3. Required Folder Reading Protocol

Before implementation, read the repository documents from:

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
prompts
```

Start from the registry / index files when they exist:

```text
docs\codebooks\CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md
docs\constitution\CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
docs\schemas\SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md
docs\rfc\RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

Important documents for this feature:

```text
CB-01 External Bagua 8 Codebook
CB-02 Internal Sixiang 4 Codebook
CB-03 Bagua Position Internal Mode Codebook
CB-04 Route Candidate / Cycle Path Codebook
CB-05 LogCode64 Codebook
CB-06 EpisodeCode64 Codebook
CB-07 SemanticHexagram64 Codebook

CONST-02 Log-Episode Boundary Constitution
CONST-03 Pattern-Impression Constitution
CONST-04 Retrieval Constitution
CONST-05 Learning-Mutation Constitution

SCHEMA-02 LogInstance Schema
SCHEMA-03 EpisodeInstance Schema
SCHEMA-04 Pattern Schema
SCHEMA-05 Impression Schema
SCHEMA-06 Retrieval Query / Result / Trace Schema
SCHEMA-07 LearningCandidate / MutationRecord / AuditRecord Schema

RFC-1003 LogInstance Builder Pipeline
RFC-1004 EpisodeInstance Builder Pipeline
RFC-1007 Retrieval Runtime Pipeline
RFC-1008 Learning Gate & Mutation Pipeline
RFC-1011 Runtime Orchestration & API Contract
```

If required docs are missing, stop and report before coding.

---

## 4. Problem To Solve

The current GUI shows a step called:

```text
產生提案
```

but the user cannot clearly see:

```text
1. 這個提案是從什麼輸入來的？
2. LogSequence 如何組成？
3. EpisodeCode 如何從 LogSequence 自動推導？
4. RetrievalResult / Top Impression / Top Pattern 如何決定？
5. 系統如何判斷要更新既有 Pattern、新增 Pattern、或新增 Impression？
6. 點擊 Log / Episode 時，如何看到對應語意卦辭？
7. 四象模式如何顯示？
```

You must upgrade the dashboard so that proposal generation becomes visible and controllable.

---

## 5. Primary Goal

Build or extend a **Proposal Generator** panel that supports:

```text
1. Scenario mode input
2. Dropdown-based LogSequence construction
3. Automatic LogCode resolution
4. Automatic EpisodeCode derivation
5. RetrievalResult selector
6. Top Impression selector
7. Top Pattern selector
8. Existing / New branch routing selection
9. Proposal type decision
10. LearningCandidate preview
11. Semantic popup for LogCode
12. Semantic popup for EpisodeCode
13. Sixiang mode display
14. Send to Learning Gate
```

---

## 6. Non-Goals

Do not implement:

```text
1. Real backend database
2. Full server architecture
3. Dreamer / RSSM
4. Prediction model
5. Vector database
6. Full production deployment
7. Autonomous unreviewed mutation
```

This is a local browser dashboard feature with deterministic demo data.

---

## 7. Required Output Form

You may extend the existing dashboard or create a dedicated page.

Preferred files if creating a dedicated page:

```text
web_dashboard\proposal_generator.html
web_dashboard\proposal_generator.css
web_dashboard\proposal_generator.js
web_dashboard\data\demo_proposal_generator.json
web_dashboard\README-proposal-generator.md
```

If integrating into existing dashboard, update:

```text
web_dashboard\index.html
web_dashboard\styles.css
web_dashboard\app.js
```

Do not break the existing Sprint 6 learning tree / retrieval dashboard.

---

## 8. Required UI Sections

The Proposal Generator view must include these sections.

---

### A. Scenario Mode Selector

Provide a dropdown:

```text
情境模式
```

Options:

```text
1. 強化既有 Pattern
2. 在既有 Impression 下新增 Pattern
3. 新增 Impression 分支
4. 修正既有 Pattern
5. 修正既有 Impression
6. 測試非法直接修改
```

The selected scenario should guide the default routing and proposal type, but the user should still be able to modify LogSequence and target routing.

---

### B. LogSequence Builder

Provide a visual builder where the user can compose a LogSequence using dropdowns.

Each Log row must allow selecting:

```text
lower_bagua
upper_bagua
```

Example:

```text
Log 1:
  lower_bagua = 坎
  upper_bagua = 巽
  -> automatically resolves LOG-21 / SEMHEX-21

Log 2:
  lower_bagua = 巽
  upper_bagua = 乾
  -> automatically resolves LOG-33 / SEMHEX-33
```

Required behavior:

```text
1. User can add Log row.
2. User can remove Log row.
3. User can reorder Log row if practical.
4. System validates continuity:
   log_i.upper_bagua == log_{i+1}.lower_bagua
5. System displays each LogCode.
6. System displays SemanticHexagram reference when available.
7. System highlights invalid continuity.
```

Canonical example must work:

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
```

Forbidden mapping:

```text
巽 -> 乾 != LOG-37
```

---

### C. EpisodeCode Auto Deriver

The system must automatically derive EpisodeCode from the LogSequence:

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

Example:

```text
LogSequence:
  LOG-21: 坎 -> 巽
  LOG-33: 巽 -> 乾

first_log.lower_bagua = 坎
last_log.upper_bagua = 乾

EpisodeCode = 坎乾 = EP-17
```

UI must show:

```text
自動推導 EpisodeCode
EP-17 / 坎乾
推導方式：first lower = 坎, last upper = 乾
```

If LogSequence is invalid or discontinuous, the EpisodeCode should show:

```text
無法推導
```

and explain why.

---

### D. Retrieval / Target Routing Selector

Provide dropdown selectors:

#### RetrievalResult Selector

```text
RetrievalResult:
- RR-000001：命中 IMP-000001 / PAT-000001
- RR-000002：命中 IMP-000001，但無合適 Pattern
- RR-000003：無合適 Impression
- RR-BLOCK-001：非法直接修改測試
```

#### Top Impression Selector

```text
Top Impression:
- IMP-000001：加入既有 Impression A
- IMP-000002：加入既有 Impression B
- IMP-000003：加入既有 Impression C
- NEW_IMPRESSION：新增 Impression 分支
```

#### Top Pattern Selector

```text
Top Pattern:
- PAT-000001：加入 / 強化既有 Pattern
- PAT-000002：加入 / 強化既有 Pattern
- NEW_PATTERN_UNDER_SELECTED_IMPRESSION：在目前 Impression 下新增 Pattern
- NONE：無命中 Pattern
```

The UI must let the user decide:

```text
1. 加入既有 Impression
2. 加入既有 Pattern
3. 在既有 Impression 下新增 Pattern
4. 新增全新 Impression 分支
```

---

### E. Proposal Type Decision Panel

Based on scenario mode + LogSequence + EpisodeCode + Retrieval / Target routing, automatically decide proposal type.

Use this decision table:

| Condition | Proposal Type |
|---|---|
| Existing Impression + Existing Pattern | update_existing_pattern_support |
| Existing Impression + NEW_PATTERN | create_pattern_under_existing_impression |
| NEW_IMPRESSION + NEW_PATTERN | create_new_impression_with_first_pattern |
| Existing Impression + NONE Pattern | suggest_create_pattern_under_existing_impression |
| No Retrieval Match | suggest_create_new_impression |
| Human Correction | correction_pattern_or_impression |
| Direct Mutation Attempt | blocked_requires_learning_candidate |

The UI must display the current decision in Traditional Chinese.

Examples:

```text
判斷結果：更新既有 Pattern support_count
判斷結果：在 IMP-000001 底下新增 Pattern
判斷結果：新增 Impression 分支
判斷結果：阻擋直接修改，必須建立 LearningCandidate
```

---

### F. LearningCandidate Preview

After proposal type decision, display a LearningCandidate preview.

Example for updating existing Pattern:

```yaml
learning_candidate_id: LC-UPDATE-PATTERN-001
candidate_state: proposed
source:
  source_type: retrieval_result
  source_ref: RR-000001
  source_trace_ref: RT-000001

proposal:
  target_object_type: pattern
  target_object_ref: PAT-000001
  mutation_action: update
  mutation_target_field: support_metrics
  proposed_change:
    support_count_delta: 1
    occurrence_count_delta: 1
    source_episode_refs_add:
      - EPI-NEW-001

evidence:
  episode_code_refs:
    - EP-17
  log_code_refs:
    - LOG-21
    - LOG-33
  semantic_hexagram_refs:
    - SEMHEX-21
    - SEMHEX-33
    - SEMHEX-17
```

Example for creating new Pattern:

```yaml
learning_candidate_id: LC-CREATE-PATTERN-001
candidate_state: proposed
source:
  source_type: retrieval_result
  source_ref: RR-000002

proposal:
  target_object_type: impression
  target_object_ref: IMP-000001
  mutation_action: create
  mutation_target_field: source_patterns
  proposed_object_type: pattern
  proposed_object_ref: PAT-CAND-000001

evidence:
  episode_code_refs:
    - EP-17
  log_code_refs:
    - LOG-21
    - LOG-33
```

Example for creating new Impression:

```yaml
learning_candidate_id: LC-CREATE-IMPRESSION-001
candidate_state: proposed
source:
  source_type: retrieval_result
  source_ref: RR-000003

proposal:
  target_object_type: impression_tree
  target_object_ref: IMPRESSION-TREE-ROOT
  mutation_action: create
  mutation_target_field: impressions
  proposed_object_type: impression
  proposed_object_ref: IMP-CAND-000001
  child_pattern_ref: PAT-CAND-000002

evidence:
  episode_code_refs:
    - EP-17
  log_code_refs:
    - LOG-21
    - LOG-33
```

The preview must clearly show:

```text
這只是提案，尚未正式更新 Memory。
```

---

### G. Proposal Validation Checklist

Before sending to Learning Gate, validate:

```text
1. LogSequence continuous
2. EpisodeCode derived
3. RetrievalResult selected
4. target routing valid
5. mutation_action allowed
6. mutation_target_field explicit
7. evidence exists
8. source refs preserved
9. external_transition / basin_route_evidence not mixed
10. ready_for_learning_gate
```

Show each as:

```text
通過 / 失敗 / 等待中
```

If critical validation fails, disable or block:

```text
送入 Learning Gate
```

and explain why.

---

### H. Send to Learning Gate

Add a button:

```text
送入 Learning Gate
```

When clicked:

```text
1. Create / register the proposed LearningCandidate in UI state.
2. Pass it to existing Learning Gate visualization if available.
3. Do not mutate tree immediately.
4. Do not create MutationRecord yet.
```

The flow must remain:

```text
LearningCandidate
  -> Learning Gate
    -> MutationRecord
      -> AuditRecord
        -> Tree Update
```

---

## 9. Required Semantic Popup for LogCode

When the user clicks any Log row or LogCode badge, show a semantic popup / modal / side card.

Example for:

```text
坎 -> 巽 = LOG-21
```

The popup must display:

```text
LogCode:
LOG-21

上下卦:
下卦：坎
上卦：巽

外部五行狀態:
坎 = 缺水 過火 缺木
巽 = 過水 過火 缺木

external_transition:
缺水過火缺木 -> 過水過火缺木
changed_axes = 水

語意卦辭:
SEMHEX-21
從求生探索找到成長路徑

四象模式:
下卦坎 / lower position = 防守
上卦巽 / upper position = 專家

basin_route_evidence:
坎 + 防守
缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水

注意:
basin_route_evidence 是輔助證據，不等於 external_transition。
```

If exact semantic text is unavailable, display the semantic reference and a placeholder:

```text
語意說明待補，請參照 CB-07 / SemanticHexagram。
```

But for canonical LOG-21 and LOG-33, provide demo semantic text.

---

## 10. Required Semantic Popup for EpisodeCode

When the user clicks EpisodeCode, show an Episode semantic popup / modal / side card.

Example for:

```text
EP-17 / 坎乾
```

The popup must display:

```text
EpisodeCode:
EP-17

Episode 起點 / 終點:
start_bagua = 坎
end_bagua = 乾

由 LogSequence 自動推導:
LOG-21：坎 -> 巽
LOG-33：巽 -> 乾

EpisodeCode derivation:
first_log.lower_bagua = 坎
last_log.upper_bagua = 乾
=> EP-17

語意卦辭:
SEMHEX-17
坎乾的整體語意摘要

Episode 內容:
不是單一 Log，而是完整 LogSequence:
LOG-21 + LOG-33

四象模式摘要:
起點坎 lower = 防守
中繼巽 upper / lower = 依位置顯示
終點乾 upper = 專家

注意:
EpisodeCode 是摘要，不可以取代 LogSequence。
```

If exact semantic text is unavailable, display reference and placeholder.

---

## 11. Required Sixiang Mode Display

The UI must show internal mode / Sixiang mode using CB-03.

For each Log:

```text
lower_bagua + lower position -> internal mode
upper_bagua + upper position -> internal mode
```

Canonical example:

```text
坎 lower = 防守
巽 upper = 專家
巽 lower = 混亂
乾 upper = 專家
```

Also show Sixiang bits when available:

```text
專家 = 11 = 過土 過金
防守 = 10 = 過土 缺金
創造 = 01 = 缺土 過金
混亂 = 00 = 缺土 缺金
```

---

## 12. Required Codebook Mapping Rules

Use the correct Bagua order:

```text
乾, 離, 坎, 坤, 巽, 艮, 震, 兌
```

LogCode / EpisodeCode index rule:

```text
index = (row_index - 1) * 8 + column_index
```

Required canonical mappings:

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

Forbidden mapping:

```text
巽 -> 乾 != LOG-37
```

External Bagua bits:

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

---

## 13. Required Data Model

Create or update demo data for proposal generation.

Suggested JSON:

```text
web_dashboard\data\demo_proposal_generator.json
```

Must include canonical Bagua order, canonical Logs, canonical Episode, and RetrievalResults.

Minimum required content:

```json
{
  "baguaOrder": ["乾", "離", "坎", "坤", "巽", "艮", "震", "兌"],
  "canonicalLogs": [
    {
      "logCode": "LOG-21",
      "lowerBagua": "坎",
      "upperBagua": "巽",
      "semanticRef": "SEMHEX-21",
      "semanticSummary": "從求生探索找到成長路徑"
    },
    {
      "logCode": "LOG-33",
      "lowerBagua": "巽",
      "upperBagua": "乾",
      "semanticRef": "SEMHEX-33",
      "semanticSummary": "從成長路徑進入穩定展開"
    }
  ],
  "canonicalEpisode": {
    "episodeCode": "EP-17",
    "startBagua": "坎",
    "endBagua": "乾",
    "semanticRef": "SEMHEX-17",
    "logSequence": ["LOG-21", "LOG-33"]
  },
  "retrievalResults": [
    {
      "id": "RR-000001",
      "topImpression": "IMP-000001",
      "topPattern": "PAT-000001",
      "description": "命中既有 Impression 與 Pattern"
    },
    {
      "id": "RR-000002",
      "topImpression": "IMP-000001",
      "topPattern": null,
      "description": "命中既有 Impression，但沒有合適 Pattern"
    },
    {
      "id": "RR-000003",
      "topImpression": null,
      "topPattern": null,
      "description": "沒有合適 Impression"
    }
  ]
}
```

You may adapt the structure, but the same information must be available.

---

## 14. Required Repeated Proposal Generation

The user must be able to repeatedly generate proposals.

Required behavior:

```text
1. Every generated proposal gets a unique LearningCandidate ID.
2. Repeated clicks do not silently fail.
3. The same scenario can generate LC-...-001, LC-...-002, LC-...-003.
4. Proposal History records each generated proposal.
5. The UI can clear current proposal without clearing history.
```

Suggested counters:

```text
proposal_counter
learning_candidate_counter
pattern_candidate_counter
impression_candidate_counter
episode_candidate_counter
```

---

## 15. Required Proposal History

Add a proposal history panel.

Each history item must show:

```text
learning_candidate_id
proposal_type
source_ref
target_object_ref
episode_code_ref
log_code_refs
status
created_at_or_demo_step
```

Statuses:

```text
draft
validated
sent_to_learning_gate
approved
rejected
mutated
audited
blocked
```

---

## 16. Required Visual Flow

Add a flow strip:

```text
[情境模式]
    ↓
[LogSequence 組成]
    ↓
[EpisodeCode 自動生成]
    ↓
[Retrieval / Target Routing]
    ↓
[Proposal Type 判斷]
    ↓
[LearningCandidate 預覽]
    ↓
[送入 Learning Gate]
```

Each step should show:

```text
pending / active / valid / invalid / completed
```

---

## 17. Required Traditional Chinese UI Labels

Use Traditional Chinese labels.

Examples:

```text
提案生成器
情境模式
LogSequence 組成
新增 Log
刪除 Log
連續性檢查
自動推導 EpisodeCode
檢索結果
目標 Impression
目標 Pattern
新增 Impression 分支
新增 Pattern 分支
提案類型
LearningCandidate 預覽
送入 Learning Gate
語意卦辭
四象模式
外部五行狀態
輔助路徑證據
提案歷史
尚未正式更新 Memory
```

Technical IDs can remain English.

---

## 18. Required Validation Tests / Manual Checks

At minimum provide manual validation checklist.

If frontend tests already exist, add appropriate checks.

Manual checks must include:

### Test A — Canonical LogSequence to EpisodeCode

```text
1. Select Log 1 = 坎 -> 巽.
2. Select Log 2 = 巽 -> 乾.
3. Confirm LOG-21 and LOG-33 appear.
4. Confirm EpisodeCode auto-derives EP-17.
5. Confirm LogSequence continuity is valid.
```

### Test B — Existing Pattern proposal

```text
1. Select scenario = 強化既有 Pattern.
2. Select RR-000001.
3. Select IMP-000001.
4. Select PAT-000001.
5. Confirm proposal type = 更新既有 Pattern support_count.
6. Confirm LearningCandidate preview target = PAT-000001.
```

### Test C — New Pattern proposal

```text
1. Select scenario = 在既有 Impression 下新增 Pattern.
2. Select RR-000002.
3. Select IMP-000001.
4. Select NEW_PATTERN_UNDER_SELECTED_IMPRESSION.
5. Confirm proposal type = 新增 Pattern.
6. Confirm proposed_object_ref = PAT-CAND-...
```

### Test D — New Impression proposal

```text
1. Select scenario = 新增 Impression 分支.
2. Select RR-000003.
3. Select NEW_IMPRESSION.
4. Select NEW_PATTERN.
5. Confirm proposal type = 新增 Impression.
6. Confirm proposed_object_ref = IMP-CAND-...
```

### Test E — Semantic popup

```text
1. Click LOG-21.
2. Confirm popup shows 坎 -> 巽, SEMHEX-21, external_transition, 四象模式.
3. Click EP-17.
4. Confirm popup shows derived from LOG-21 + LOG-33 and EpisodeCode is summary not replacement.
```

---

## 19. Required Pre-Implementation Report

Before coding, report:

```text
1. Repository root detected.
2. Whether web_dashboard exists.
3. Existing dashboard files found.
4. Which files will be created.
5. Which files will be modified.
6. How LogSequence dropdown builder will be implemented.
7. How EpisodeCode auto derivation will be implemented.
8. How RetrievalResult / Top Impression / Top Pattern selectors will be implemented.
9. How semantic popup will be implemented.
10. How repeated proposal generation IDs will be generated.
```

Do not start coding until this report is produced.

---

## 20. Required Final Report

After implementation, report:

```text
1. Files created.
2. Files modified.
3. How to open the page.
4. How to create a LogSequence.
5. How to verify EpisodeCode auto derivation.
6. How to choose RetrievalResult / Target Impression / Target Pattern.
7. How to generate LearningCandidate preview.
8. How to open Log semantic popup.
9. How to open Episode semantic popup.
10. How to run manual validation checklist.
11. Known limitations.
```

---

## 21. Acceptance Criteria

This task is accepted only if:

```text
1. User can select scenario mode.
2. User can compose LogSequence with dropdowns.
3. LOG-21 and LOG-33 are auto-resolved for canonical path.
4. EP-17 is auto-derived from LOG-21 + LOG-33.
5. User can select RetrievalResult.
6. User can select existing Impression or NEW_IMPRESSION.
7. User can select existing Pattern or NEW_PATTERN.
8. Proposal type is automatically decided.
9. LearningCandidate preview is shown.
10. Proposal does not directly update tree.
11. User can click LogCode and see semantic hexagram / upper-lower bagua / Sixiang mode.
12. User can click EpisodeCode and see semantic summary / derivation / Sixiang mode.
13. Repeated proposal generation works with unique IDs.
14. UI is mostly Traditional Chinese.
```

---

## 22. Forbidden Behavior

Do not:

```text
1. Make the proposal appear without visible input.
2. Let EpisodeCode be manually fixed without showing derivation.
3. Hide LogSequence continuity validation.
4. Treat EpisodeCode as replacement for LogSequence.
5. Treat basin_route_evidence as external_transition.
6. Let proposal directly update Pattern / Impression tree.
7. Let RetrievalResult directly create MutationRecord.
8. Use transition_path as runtime field.
9. Use LOG-37 for 巽 -> 乾.
10. Swap 巽 and 兌 mapping.
```

---

## 23. Quick Summary

Build a Proposal Generator that lets the user:

```text
1. Select a scenario.
2. Build LogSequence using dropdowns.
3. Automatically derive EpisodeCode.
4. Choose RetrievalResult / Top Impression / Top Pattern routing.
5. Decide whether to join existing Pattern / Impression or create new branches.
6. Preview LearningCandidate.
7. Click Log / Episode to view semantic hexagram and Sixiang mode.
8. Send proposal to Learning Gate.
```

The goal is to make proposal generation transparent and visually understandable.
