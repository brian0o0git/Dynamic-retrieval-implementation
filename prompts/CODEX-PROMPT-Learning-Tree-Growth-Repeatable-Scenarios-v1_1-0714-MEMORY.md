# CODEX PROMPT — Learning Tree Growth / Repeatable Scenarios Upgrade

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Learning-Tree-Growth-Repeatable-Scenarios
Version: v1.1
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY
Execution Environment:
  - Windows
  - uv
  - pytest
  - browser-based local web dashboard
Primary Goal:
  - Upgrade the Pattern / Impression learning tree visualization so it can:
    1. support more learning scenarios
    2. allow repeated clicking / repeated execution
    3. visibly grow new Pattern branches
    4. visibly grow new Impression branches
    5. show count growth and structural growth at the same time
```

---

## 1. Your Role

You are Codex, the implementation worker for the `0714-MEMORY` project.

You must upgrade the existing web learning-tree visualization / dashboard so the user can clearly observe:

- Memory growth
- Pattern growth
- Impression growth
- repeated learning actions
- repeated scenario execution
- the tree becoming larger over time

This page must no longer feel like a one-time static demo.

It must behave like a **repeatable learning simulator**.

---

## 2. Mandatory Repository Root

Always use this repository root:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

Do not use D drive paths.

If `MEMORY_REPO_ROOT` exists, you may use it as override.
Otherwise default to the C drive path above.

---

## 3. Mandatory Document Reading

Before implementation, read the repository documents from these folders:

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
prompts
```

Start from the registry/index files when they exist.

Important references include:

```text
docs\constitution\CONST-03-Pattern-Impression-Constitution-v2_2-0714-MEMORY.md
docs\constitution\CONST-04-Retrieval-Constitution-v2_1-0714-MEMORY.md
docs\constitution\CONST-05-Learning-Mutation-Constitution-v2_1-0714-MEMORY.md
docs\constitution\CONST-06-Prediction-Simulation-Constitution-v2_1-0714-MEMORY.md

docs\schemas\SCHEMA-04-Pattern-Schema-v1_0-0714-MEMORY.md
docs\schemas\SCHEMA-05-Impression-Schema-v1_0-0714-MEMORY.md
docs\schemas\SCHEMA-06-Retrieval-Query-Result-Trace-Schema-v1_0-0714-MEMORY.md
docs\schemas\SCHEMA-07-LearningCandidate-MutationRecord-AuditRecord-Schema-v1_0-0714-MEMORY.md

docs\rfc\RFC-1005-Pattern-Builder-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1006-Impression-Consolidation-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1007-Retrieval-Runtime-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1008-Learning-Gate-Mutation-Pipeline-v1_0-0714-MEMORY.md
docs\rfc\RFC-1011-Runtime-Orchestration-API-Contract-v1_0-0714-MEMORY.md
```

Also read the previously implemented learning-tree prompt and current web dashboard files.

If anything required is missing, report it before coding.

---

## 4. Problem To Solve

Current issues reported by the user:

1. Scenario count is too small.
2. Scenario actions feel one-time only.
3. Buttons effectively only work once per scenario.
4. The tree does not visibly keep growing after repeated actions.
5. Pattern growth is not obvious enough.
6. Impression growth is not obvious enough.
7. The user wants to see **new Pattern nodes added**.
8. The user wants to see **new Impression nodes added**.
9. The user wants repeated interactions to feel like the tree is actually “growing stronger / larger”.

You must solve these issues directly.

---

## 5. High-Level Upgrade Goals

Upgrade the dashboard so it supports:

```text
A. More scenarios
B. Repeatable execution
C. Accumulative memory growth
D. Actual Pattern node creation
E. Actual Impression node creation
F. Clear count growth
G. Visible branch expansion
H. Resettable but also replayable learning
```

---

## 6. Core Functional Change

The page must no longer be a fixed, one-pass scenario demo.

It must become a **stateful learning-growth simulator** with two modes:

### Mode A — Demo Scenario Mode
- deterministic
- good for explanation
- user selects a scenario
- clicks through proposal / approval / mutation / audit / tree update
- can replay scenario again
- can repeat same scenario multiple times

### Mode B — Growth Sandbox Mode
- accumulative
- user can repeatedly trigger learning events
- each approved event can actually expand the tree
- counts and branch sizes should evolve over time
- the tree should visibly become more complex

---

## 7. Required New Scenario Set

Increase scenario coverage.

At minimum implement these scenario groups:

### Scenario Group 1 — Existing Pattern Growth
1. Update existing Pattern support_count
2. Update existing Pattern occurrence_count
3. Add new Episode reference into existing Pattern
4. Repeated reinforcement of same Pattern

### Scenario Group 2 — New Pattern Growth
5. Create new Pattern under existing Impression
6. Create second new Pattern under same Impression
7. Create Pattern under another Impression
8. Repeatedly add Pattern candidates and approve them one by one

### Scenario Group 3 — New Impression Growth
9. Create new Impression from approved Pattern set
10. Create second new Impression
11. Grow existing Impression by attaching new Pattern
12. Consolidate multiple Pattern candidates into a new Impression

### Scenario Group 4 — Correction / Revision
13. Correct existing Pattern metadata
14. Correct existing Impression metadata
15. Deprecate a wrong Pattern and create a replacement Pattern
16. Supersede an Impression with a revised Impression branch

### Scenario Group 5 — Blocked / Governance Cases
17. Attempt direct Retrieval -> Memory mutation (must be blocked)
18. Attempt mutation without approved LearningCandidate (must be blocked)
19. Attempt audit append before mutation exists (must be blocked)
20. Attempt forbidden field update (must be blocked)

These 20 scenarios do not need to be fully independent pages.
They may be grouped in a single scenario selector with categories.

---

## 8. Repeatable Interaction Requirement

The user must be able to repeat actions.

### Mandatory behavior:
- the same scenario can be run again without refreshing the browser
- “Approve Candidate”, “Apply Mutation”, “Append Audit”, “Update Tree” should work on repeated scenario runs
- after one scenario finishes, the user can:
  - rerun the same scenario
  - run it with a new generated candidate id
  - run it multiple times in sequence
- repeated runs must not silently do nothing

### Required design approach:
Implement a scenario state manager with:

```text
session_state
scenario_run_counter
candidate_counter
mutation_counter
audit_counter
pattern_counter
impression_counter
```

Each rerun should generate unique IDs where appropriate.

For example:

```text
LC-ADD-PATTERN-001
LC-ADD-PATTERN-002
LC-ADD-PATTERN-003
...
MUT-ADD-PATTERN-001
MUT-ADD-PATTERN-002
...
AUD-ADD-PATTERN-001
AUD-ADD-PATTERN-002
...
```

---

## 9. Actual Growth Requirement

This is the most important requirement.

The user must visually see that the tree is growing.

### Pattern growth must include:
- support_count increases
- occurrence_count increases
- source_episode_refs increase
- count badges increase
- repeated reinforcement visual effect
- optional width / badge / glow change for stronger patterns

### New Pattern growth must include:
- a new Pattern node actually appears in the tree
- it attaches under an Impression branch
- it gains its own episode children / references
- it appears first as candidate (dashed)
- after approval/mutation/audit it becomes formal (solid)

### Impression growth must include:
- a new Impression node actually appears in the tree
- it attaches under the Memory Block / Impression Tree root
- it can contain its own Pattern branches
- it should not merely update a counter label only
- it should be visually obvious that the tree gained a whole new major branch

This is mandatory.

---

## 10. Required Visual Growth Behaviors

The tree must visually represent growth using one or more of the following:

- new nodes appear with animation
- candidate node fades in
- approved node solidifies
- new Pattern branch expands downward
- new Impression branch expands outward / downward
- count badges increment visibly
- recently updated node gets temporary highlight glow
- “new” badge or “+1” badge may appear briefly

The result should make the user feel:

```text
這棵樹真的在長大
```

---

## 11. Required Node Types

At minimum support these node types:

```text
MemoryBlock
ImpressionTreeRoot
ImpressionNode
PatternNode
EpisodeRefNode
LearningCandidateNode (optional overlay / side panel)
MutationRecordNode (optional side panel)
AuditRecordNode (optional side panel)
```

Tree display still focuses on:

```text
MemoryBlock
 -> Impression
   -> Pattern
     -> Episode refs
```

LearningCandidate / Mutation / Audit may remain in side panels or workflow panels.

---

## 12. Required Growth Policies

Support both:

### Policy A — Reinforcement
No new structure added, but an existing Pattern or Impression becomes stronger.

### Policy B — Structural Growth
A new Pattern or Impression branch is created.

### Policy C — Revision Growth
A deprecated node remains visible, but a replacement node is added.

The simulator must show these three growth styles clearly.

---

## 13. Required Control Panel Upgrades

Upgrade the control section.

Required controls include:

- Scenario category dropdown
- Scenario dropdown
- Run Proposal
- Approve Candidate
- Reject Candidate
- Apply Mutation
- Append Audit
- Update Tree
- Run Full Flow
- Repeat Same Scenario
- Auto Generate Next Candidate ID
- Add Another Pattern
- Add Another Impression
- Reset Current Scenario
- Reset Session
- Replay Growth History
- Show Diff
- Run All Learning Validation

If current button logic is too rigid, refactor it.

---

## 14. Required “Run Full Flow” Mode

Add a convenient full flow mode:

```text
Run Full Flow
```

This button should execute:

```text
proposal -> approval -> mutation -> audit -> tree update
```

This helps fast validation.

But manual step-by-step buttons must still remain available.

---

## 15. Required Growth History

Add a history panel or log.

The dashboard must show a chronological learning history such as:

```text
#1  Created Pattern Candidate PAT-CAND-000002
#2  Approved LearningCandidate LC-CREATE-PATTERN-001
#3  Created MutationRecord MUT-CREATE-PATTERN-001
#4  Appended AuditRecord AUD-CREATE-PATTERN-001
#5  Added Pattern PAT-000003 under Impression I1

#6  Created Impression Candidate IMP-CAND-000001
#7  Approved LearningCandidate LC-CREATE-IMPRESSION-001
#8  Created MutationRecord MUT-CREATE-IMPRESSION-001
#9  Appended AuditRecord AUD-CREATE-IMPRESSION-001
#10 Added Impression IMP-000004 to Memory Tree
```

This helps the user see repeated growth.

---

## 16. Required Counts / Metrics Panel

Add a “Growth Summary” panel with at least:

- total_impressions
- total_patterns
- total_episode_refs
- total_learning_candidates
- total_mutation_records
- total_audit_records
- total_approved_updates
- total_blocked_updates
- most_recent_growth_type
- strongest_pattern
- newest_impression
- newest_pattern

These must change over time.

---

## 17. Required Scenario Output Examples

### Example A — Existing Pattern reinforcement
After repeated runs:
- Pattern P1 support_count: 1 -> 2 -> 3 -> 4
- Impression I1 total support or branch score updates accordingly

### Example B — New Pattern growth
After repeated runs:
- I1 originally has P1, P2
- after one run: I1 has P1, P2, P3
- after second run: I1 has P1, P2, P3, P4

### Example C — New Impression growth
After repeated runs:
- Memory originally has I1, I2, I3
- after one run: add I4
- after another run: add I5

This must be visible in the tree.

---

## 18. Required Impression Growth Design

When a new Impression is created, it must not be abstract only.

It must visibly include:
- Impression node label
- support/consolidation badge
- at least one child Pattern node
- episode references or pattern summary shown underneath

If needed, the new Impression can be generated from predefined demo templates.

For example:

```text
I4:
  P7
  P8

I5:
  P9
```

These can be deterministic, as long as they visibly appear.

---

## 19. Required Repeated-Click Safety

The dashboard must prevent “dead buttons”.

Current problem: user can effectively click only once.

You must redesign state transitions so that buttons can be used repeatedly.

### Requirements:
- after each completed run, the scenario returns to a reusable state
- or auto-prepares the next candidate
- buttons do not remain permanently disabled after one run unless intentionally blocked by validation
- if disabled, show why
- allow explicit “Prepare Next Run” if needed

---

## 20. Required Blocked-State Explanation

When actions are blocked, explain why.

Examples:

- 尚未建立 LearningCandidate
- 尚未核准 LearningCandidate
- 尚未建立 MutationRecord
- 尚未追加 AuditRecord
- 此欄位禁止更新
- Retrieval 不可直接修改 Memory
- 當前情境已完成，請點選「重複同情境」或「準備下一輪」

Show readable Traditional Chinese explanations.

---

## 21. Required Traditional Chinese UI Text

Use Traditional Chinese labels in the interface.

Examples:

```text
情境與控制
學習更新情境
重複同情境
新增另一個 Pattern
新增另一個 Impression
正式變更
追加稽核
更新樹
完整執行
重設情境
重設整個 Session
成長摘要
成長歷程
新增成功
已核准
已拒絕
已套用
已追加
樹已更新
禁止直接修改
```

Technical IDs can remain English.

---

## 22. Required Frontend Files

You may extend existing files or create new ones.

Possible target files:

```text
web_dashboard\index.html
web_dashboard\styles.css
web_dashboard\app.js
web_dashboard\data\demo_learning_tree_updates.json
web_dashboard\data\demo_growth_templates.json
web_dashboard\README-learning-growth.md
```

If a separate page is easier, you may create:

```text
web_dashboard\learning_growth.html
web_dashboard\learning_growth.css
web_dashboard\learning_growth.js
```

But do not break the existing working dashboard.

---

## 23. Required Validation Coverage

Add or update validation so the user can verify:

1. repeated scenario execution works
2. same scenario can be run multiple times
3. new Pattern nodes actually appear
4. new Impression nodes actually appear
5. support_count can increase repeatedly
6. MutationRecord and AuditRecord count increases over time
7. blocked direct mutation remains blocked
8. Growth Summary updates correctly

If you already have tests, update them.
If only manual validation is practical, provide a clear manual checklist.

When running tests, use:

```bash
uv run pytest
```

---

## 24. Required Manual Validation Checklist

Provide a manual verification flow such as:

### Test A — Repeat Pattern reinforcement
1. Select “更新既有 Pattern support_count”
2. Click `完整執行`
3. Confirm Pattern support_count increases
4. Click `重複同情境`
5. Click `完整執行` again
6. Confirm support_count increases again
7. Confirm growth history appended another record

### Test B — Add multiple Patterns
1. Select “在既有 Impression 下新增 Pattern”
2. Run full flow
3. Confirm new Pattern node appears
4. Click `新增另一個 Pattern`
5. Run full flow again
6. Confirm another new Pattern node appears

### Test C — Add multiple Impressions
1. Select “新增 Impression”
2. Run full flow
3. Confirm a whole new Impression branch appears
4. Click `新增另一個 Impression`
5. Run full flow again
6. Confirm another Impression branch appears

This checklist must be included in the final report.

---

## 25. Required Pre-Implementation Report

Before coding, report:

1. repository root detected
2. whether web dashboard currently exists
3. current learning page / file names
4. which files will be modified
5. which files will be created
6. how repeated execution will be implemented
7. how Pattern growth will be represented
8. how Impression growth will be represented
9. how new IDs will be generated
10. how growth history will be stored
11. whether this is in-place refactor or separate new page

Do not start coding until this pre-implementation report is produced.

---

## 26. Required Final Report

After implementation, report:

1. files created
2. files modified
3. how to open the page
4. how to run repeatable scenarios
5. how to add multiple Patterns
6. how to add multiple Impressions
7. how to verify support_count repeated growth
8. how to verify Audit / Mutation accumulation
9. manual validation commands or steps
10. known limitations

---

## 27. Acceptance Criteria

This task is accepted only if all of the following are true:

1. There are clearly more scenarios than before.
2. The user can repeat the same scenario without refreshing the page.
3. Buttons no longer behave like one-time-only buttons.
4. Existing Pattern counts can grow repeatedly.
5. New Pattern nodes can be added repeatedly.
6. New Impression nodes can be added repeatedly.
7. The tree visually grows over time.
8. Growth Summary / counts update over time.
9. MutationRecord and AuditRecord accumulate over time.
10. Blocked governance cases still remain blocked.
11. The interface is understandable in Traditional Chinese.
12. The user can feel the tree is “茁壯成長”.

---

## 28. Forbidden Behavior

Do not:

- keep the tree structurally static while only changing text
- allow only one-time clicks with no reuse path
- fake Impression growth using only a counter without adding a new branch
- fake Pattern growth using only side text without adding a node
- remove LearningCandidate / Mutation / Audit governance
- break existing Sprint 6 visualization
- silently ignore repeated button clicks

---

## 29. Quick Summary

Upgrade the learning-tree dashboard into a repeatable growth simulator.

The user must be able to:

- run more scenarios
- repeat scenarios many times
- see Pattern branches added
- see Impression branches added
- see support_count grow repeatedly
- see Mutation / Audit history accumulate
- visually feel the Impression Tree is actually growing
