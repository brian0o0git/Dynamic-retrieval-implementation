# CODEX PROMPT — Sprint 6 Web GUI Visualization & Sprint Validation

```text
Prompt Type: Codex Implementation Prompt
Prompt ID: CODEX-PROMPT-Sprint6-Web-GUI-Visualization-Validation
Version: v1.0
Workspace Name: 0714-MEMORY
Repository Root:
  - C:\Users\a5201\Desktop\0714-MEMORY

Target Sprint:
  - Sprint 6: Web GUI Visualization / Tree Dashboard / Sprint Validation

Execution Environment:
  - Windows
  - uv
  - pytest
  - Local browser execution
  - Openable by Chrome / Edge using local html file
```

---

## 1. Role

You are Codex acting as the implementation worker for the `0714-MEMORY` project.

Your task is to implement a **browser-based visualization dashboard** for the VET-C memory system.

This Sprint must visualize:

```text
Memory Block
  -> Impression Tree
    -> Impression
      -> Pattern
        -> Episode
          -> Log
```

and also visualize the **dynamic retrieval process**:

```text
1. New Episode Code In
2. Leaf Activation
3. Pattern Matching
4. Branch Pruning
5. Impression Convergence
6. Update Count Sequence
7. Retrieval Complete
```

The page must help validate the results and contracts from Sprint 1 ~ Sprint 5.

---

## 2. Mandatory Repository Root

Use this repository root:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

If environment variable exists:

```text
MEMORY_REPO_ROOT
```

you may use it as override.

Otherwise always default to:

```text
C:\Users\a5201\Desktop\0714-MEMORY
```

---

## 3. Required Folder Reading Protocol

Before implementation, read all project docs from:

```text
docs\codebooks
docs\constitution
docs\schemas
docs\rfc
```

You must not wait for a separate user prompt telling you to read them.

Start from the registries:

```text
docs\codebooks\CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md
docs\constitution\CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md
docs\schemas\SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md
docs\rfc\RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md
```

Then read all relevant files required by the visualized system, especially:

### Codebooks

```text
CB-01 External Bagua 8
CB-02 Internal Sixiang 4
CB-03 Bagua Position -> Internal Mode
CB-04 Route Candidate / Cycle Path
CB-05 LogCode64
CB-06 EpisodeCode64
CB-07 SemanticHexagram64
```

### Constitutions

```text
CONST-01 Memory Core
CONST-02 Log Episode Boundary
CONST-03 Pattern Impression
CONST-04 Retrieval
CONST-05 Learning Mutation
CONST-06 Prediction Simulation
```

### Schemas

```text
SCHEMA-01 RegimeObservation
SCHEMA-02 LogInstance
SCHEMA-03 EpisodeInstance
SCHEMA-04 Pattern
SCHEMA-05 Impression
SCHEMA-06 Retrieval Query / Result / Trace
SCHEMA-07 LearningCandidate / MutationRecord / AuditRecord
SCHEMA-08 PredictionCandidate / SimulationTrace / PredictionErrorRecord
```

### RFCs

```text
RFC-1000
RFC-1001
RFC-1002
RFC-1003
RFC-1004
RFC-1005
RFC-1006
RFC-1007
RFC-1008
RFC-1010
RFC-1011
```

If required files are missing, stop and report clearly before coding.

---

## 4. Primary Goal of This Sprint

Build a **web visualization dashboard** that can:

```text
1. Display Memory Block and Impression Tree
2. Display dynamic retrieval flow step by step
3. Display Pattern / Impression / Episode relationships visually
4. Let user input or select EpisodeCode
5. Highlight the matched branches dynamically
6. Dim pruned branches during retrieval
7. Show convergence to best Impression
8. Show count sequence updates
9. Show retrieval result summary
10. Help validate Sprint 1 ~ Sprint 5 outputs
```

---

## 5. Non-Goals

Do not implement:

```text
1. Full backend server
2. Real database
3. Dreamer / RSSM
4. Real prediction model
5. External API service
6. Multi-user auth
7. Complex deployment pipeline
```

A local browser dashboard with local data loading is enough.

---

## 6. Required Output Form

Implement a **local web page** that can be opened directly in browser, for example:

```text
C:\Users\a5201\Desktop\0714-MEMORY\web_dashboard\index.html
```

The user should be able to open it in Chrome or Edge.

Suggested structure:

```text
web_dashboard\
  index.html
  styles.css
  app.js
  data\
  assets\
```

You may also create a Python helper script that exports demo JSON data if needed, but the main interface must be browser-based.

---

## 7. Required Layout

The visual layout must follow the lecture-style examples provided by the user.

### Top / Main Visual Area

The **middle-upper area** of the page must primarily show the **tree-style memory structure**, visually similar to the lecture diagram:

```text
Memory Block
  ↓
Impression Tree
  ↓
Impression A / Impression B / Impression C
  ↓
Pattern nodes
  ↓
Episode nodes
  ↓
(optional) Log evidence nodes or small route glyphs
```

### Important Layout Rule

The tree must look like a **real tree / hierarchy**, not a plain table.

It should visually resemble the provided reference images:

```text
top node = Memory Block
below = Impression Tree
then multiple Impression branches
each Impression expands to Patterns
each Pattern expands to Episodes
branches are clearly drawn
```

### Lower Area

All controls / status / validation panels should be placed in the **lower part** of the webpage.

---

## 8. Required Main Sections

The page must contain these sections:

### A. Memory Tree Visualization Panel

Large main panel for:

```text
Memory Block
Impression Tree
Impression nodes
Pattern nodes
Episode nodes
```

This should be the dominant area.

---

### B. Dynamic Retrieval Flow Panel

A visual process flow showing:

```text
1. New Episode Code In
2. Leaf Activation
3. Pattern Matching
4. Branch Pruning
5. Impression Convergence
6. Update Count Sequence
7. Retrieval Complete
```

This panel should be visually styled like the lecture flow chart:

```text
box-based
ordered left to right or top to bottom
active step highlighted
completed steps shown clearly
pruned state visible
```

---

### C. Episode Input / Control Panel

Provide controls for:

```text
1. Select Episode Code
2. Manual input or dropdown selection
3. Random episode selection
4. Start retrieval
5. Step-by-step playback
6. Reset retrieval
7. Run canonical validation demo
```

The Episode input should support:

```text
EP-xx style selection
or canonical code display such as 坎乾 / EP-17
```

---

### D. Retrieval Progress Panel

Must show:

```text
query episode
active branches
pruned branches
matched patterns
matched impressions
retrieval status
current step
```

---

### E. Convergence Result Panel

Must show:

```text
best impression
best pattern
confidence
predicted next candidate (if available)
retrieval result summary
```

Note: Prediction display can be placeholder / deterministic, not a real model.

---

### F. Count Sequence Panel

Must show:

```text
Pattern count sequence
Impression count sequence
updated repetition count
```

It should visually reflect step 6:

```text
Update Count Sequence
```

---

### G. Sprint Validation Panel

Must help validate Sprint 1 ~ 5.

Show validation results for:

```text
Sprint 1: registry / loading / validation foundation
Sprint 2: manual observation -> log -> episode
Sprint 3: pattern -> impression formation
Sprint 4: retrieval runtime
Sprint 5: learning candidate -> mutation -> audit
```

Each sprint should have:

```text
status: pass / fail / pending
validation notes
example IDs / example outputs
```

---

## 9. Required Visual Behavior

### 9.1 Tree Highlighting

When an Episode is input:

```text
- matching Episode nodes light up
- their parent Pattern nodes also light up
- their parent Impression nodes also light up
- the active path is clearly emphasized
```

### 9.2 Branch Pruning

If branches are not compatible during retrieval:

```text
- those branches must dim
- the entire unmatched branch segment should fade
- only active candidate branches remain highlighted
```

### 9.3 Reset Rule

When a new retrieval session starts:

```text
- previously dimmed branches return to normal default state
- new matching process starts from clean visual state
```

### 9.4 Step Playback

The user should be able to see the retrieval process evolve through:

```text
Leaf Activation
Pattern Matching
Branch Pruning
Impression Convergence
```

not just final result.

---

## 10. Required Data Model Mapping in UI

The UI must respect the existing system concepts:

```text
Log = internal basin traversal evidence
Episode = basin-level transition record
Pattern = repeated Episode structure
Impression = repeated Pattern structure
Memory Block = collection of Impression trees
```

Important:

```text
Do not misrepresent Episode as Log.
```

Episode visualization should emphasize:

```text
entry basin -> exit basin
EpisodeCode64 abstraction
source LogSequence preserved underneath
```

If showing Log evidence visually, keep it secondary.

---

## 11. Required Canonical Demo Content

The dashboard must include demo content based on the canonical chain already used in earlier sprints.

At minimum include:

```text
坎 -> 巽 = LOG-21
巽 -> 乾 = LOG-33
坎 -> 乾 = EP-17
```

and demonstrate how:

```text
LogSequence: LOG-21 + LOG-33
=> Episode: EP-17
=> Pattern
=> Impression
=> Retrieval
=> LearningCandidate
=> MutationRecord
=> AuditRecord
```

---

## 12. Required Demo Tree Content

Build a demo Impression Tree similar to the lecture style.

Example shape:

```text
Memory Block
  -> Impression A
      -> Pattern P1
          -> Ep17
          -> Ep32
      -> Pattern P2
          -> Ep08
          -> Ep17
  -> Impression B
      -> Pattern P3
          -> Ep45
          -> Ep11
      -> Pattern P4
          -> Ep52
          -> Ep09
  -> Impression C
      -> Pattern P5
          -> Ep32
          -> Ep18
      -> Pattern P6
          -> Ep11
          -> Ep07
```

You may adapt the exact demo data as long as it stays consistent with the docs and is useful for retrieval demonstration.

---

## 13. Required Browser Features

The dashboard should support:

```text
1. Open directly in browser
2. No backend dependency required for the demo
3. Load demo JSON / embedded data
4. Responsive enough for desktop viewing
5. Clear Chinese labels in UI
```

Preferred UI language:

```text
Traditional Chinese
```

Technical variable names may remain English.

---

## 14. Required Validation Functions

Add a validation mode in the UI.

Suggested buttons:

```text
Run Sprint 1 Validation
Run Sprint 2 Validation
Run Sprint 3 Validation
Run Sprint 4 Validation
Run Sprint 5 Validation
Run All Validations
```

Expected validation ideas:

### Sprint 1

```text
registry files loaded
codebook / constitution / schema / rfc manifests readable
```

### Sprint 2

```text
manual input of 坎, 巽, 乾
creates LOG-21
creates LOG-33
creates EP-17
preserves LogSequence
```

### Sprint 3

```text
Episode can be grouped into Pattern
Pattern can be consolidated into Impression
source refs preserved
```

### Sprint 4

```text
input query Episode
matching branches highlight
non-matching branches prune
best impression returned
retrieval trace visible
```

### Sprint 5

```text
RetrievalResult can produce LearningCandidate
approved LearningCandidate can produce MutationRecord
MutationRecord can produce AuditRecord
AuditRecord append-only
```

---

## 15. Required Files

Suggested files:

```text
web_dashboard\index.html
web_dashboard\styles.css
web_dashboard\app.js
web_dashboard\data\demo_memory_tree.json
web_dashboard\data\demo_validation_cases.json
web_dashboard\README.md
```

Optional helper files:

```text
scripts\export_demo_web_data.py
```

if needed to generate JSON from Python objects.

---

## 16. Required Visual Style

The page should visually resemble the lecture-style diagrams:

```text
clean academic diagram style
white / light background
branch boxes
rounded rectangles
connection lines
obvious hierarchy
color grouping by Impression family
active highlight glow
dimmed pruned branches
count sequence visibly annotated
```

The result should feel like:

```text
lecture diagram + validation dashboard
```

not like a raw admin panel.

---

## 17. Required Testing

Create tests or validation helpers as appropriate.

At minimum provide a way to verify:

```text
1. page loads locally
2. demo data renders
3. inputting Episode updates tree highlight
4. pruning logic visually updates state
5. sprint validation panel shows deterministic results
```

Python tests are optional for front-end rendering itself, but if helper scripts exist, test them with:

```bash
uv run pytest
```

If you create a local smoke test or validation script, document how to run it.

---

## 18. Required Pre-Implementation Report

Before coding, report:

```text
1. Repository root detected
2. Whether docs\codebooks exists
3. Whether docs\constitution exists
4. Whether docs\schemas exists
5. Whether docs\rfc exists
6. Which files will be created
7. Which existing files may be modified
8. What the web folder structure will be
9. Whether demo data will be embedded or loaded from json
10. How Sprint 1 ~ 5 validation will be represented in UI
```

Do not start coding until this report is shown.

---

## 19. Required Final Report

After implementation, report:

```text
1. Files created
2. Files modified
3. How to open the dashboard
4. Which browser was assumed
5. How to run any helper scripts
6. How to validate Sprint 1 ~ 5 from the UI
7. Known limitations
8. Any missing docs or ambiguities
```

---

## 20. Acceptance Criteria

Sprint 6 is accepted only if:

```text
1. A browser-openable dashboard exists
2. Memory Block / Impression Tree is shown in tree form
3. Dynamic retrieval flow is visualized
4. Episode input can trigger matching visualization
5. Pattern and Impression highlight together with Episode
6. Non-matching branches dim during pruning
7. Count sequence update is visible
8. Sprint 1 ~ 5 validation panel exists
9. UI labels are clear and mostly in Traditional Chinese
10. The top/main visual area is dominated by the tree visualization
```

---

## 21. Forbidden Behavior

Do not:

```text
1. Replace the tree with only tables
2. Hide the tree in a tiny panel
3. Skip branch pruning visualization
4. Skip Pattern / Impression highlighting
5. Convert everything into raw JSON-only display
6. Depend on a server just to open the page
7. Break earlier Sprint data assumptions
```

---

## 22. Quick Summary

What you are building:

```text
A local browser-based VET-C memory visualization dashboard
with:
- tree-style Memory Block / Impression Tree
- dynamic retrieval flow
- Episode query input
- branch activation / pruning
- convergence result
- count sequence update
- Sprint 1 ~ 5 validation
```

The upper main area must look like the lecture-style tree diagram.

The lower area must contain controls, progress, result, and validation panels.
