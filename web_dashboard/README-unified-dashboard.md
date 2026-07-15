# Unified Three-Page Memory Dashboard

Open `index.html` directly in a browser.

This dashboard keeps one shared `DashboardState` in `localStorage` and presents three switchable pages:

1. Proposal Generator / LogSequence Builder / Episode semantic popup
2. Pattern / Impression Learning Growth Simulator
3. Dynamic Retrieval Dashboard

The canonical scenario is:

```text
KAN -> XUN = LOG-21
XUN -> QIAN = LOG-33
KAN -> QIAN = EP-17
```

Page handoff contract:

```text
Page 1 proposal -> onProposalGenerated(...) -> Page 2 active LearningCandidate
Page 2 update -> onMemoryMutationApplied(...) -> Page 3 refreshed memory tree
Page 3 retrieval -> onRetrievalCompleted(...) -> Page 1 RetrievalResult selector
```

Retrieval remains read-only. Memory updates are visible only after Learning Gate approval, MutationRecord creation, and append-only AuditRecord creation.

Page 3 retrieval stepper:

```text
開始 -> Step 1 only
下一步 -> advances exactly one visual step
重置 -> clears the running retrieval state
Step 4 -> visually prunes unmatched Impression branches only
Step 7 -> creates RetrievalResult / RetrievalTrace and broadcasts back to Page 1
```

The semantic popup shows user-facing LOG / EP summaries and the CB-04 five-element cycle path conceptually. Internal semantic references remain available for lookup, but they are not displayed as user-facing labels.

CB-07 semantic data is exported from `docs/codebooks/CB-07-SemanticHexagram64-Codebook-v2_0-0714-MEMORY.md` into:

```text
web_dashboard/data/cb07_semantic_hexagram64.json
web_dashboard/data/cb07_semantic_hexagram64.js
```

Regenerate it with:

```bash
uv run python scripts/export_cb07_semantics.py
```
