# SCHEMA-05 Impression Schema

```text
Document Type: Schema
Schema ID: SCHEMA-05
Name: Impression Schema
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Data Contract
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0
  - CONST-03 Pattern-Impression Constitution v2.2
  - CONST-05 Learning-Mutation Constitution v2.1

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 定義 Impression 的資料格式
  - 固定 Impression 必須由 approved Pattern 或通過 Learning Gate 的 PatternCandidate 形成
  - 固定 Impression 是長期抽象記憶，不得取代 source Pattern / Episode / Log trace
  - 固定 Impression 必須保留 source_pattern_refs
  - 固定 Impression 不得把 basin_route_evidence 誤當成 external_transition
  - 固定 Impression 不得由 Retrieval / Prediction / Simulation 直接寫入
```

---

## 1. Purpose

SCHEMA-05 定義 `Impression` 的最小資料契約。

Impression 是由多個 Pattern 進一步收斂出的長期抽象記憶。

它表示：

```text
多個 Pattern 之間穩定、可反覆驗證、可供檢索與推理使用的高層印象。
```

它不表示：

```text
單一 EpisodeInstance
單一 Pattern
RetrievalResult
PredictionResult
MutationRecord
```

Impression 的核心責任是：

```text
保存長期抽象。
保留 source Pattern。
提供 Memory retrieval 的高層入口。
提供後續 Learning / Prediction 的參照基礎。
```

---

## 2. Authority and Dependencies

SCHEMA-05 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-04 Retrieval Constitution v2.1
CONST-05 Learning-Mutation Constitution v2.1
CONST-INDEX Constitution Registry Manifest v2.1
```

SCHEMA-05 必須引用：

```text
CB-INDEX v2.2
CB-05 LogCode64 Codebook v2.0
CB-06 EpisodeCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-04 Pattern Schema v1.0
```

SCHEMA-05 不直接依賴：

```text
SCHEMA-01 RegimeObservation Schema
SCHEMA-02 LogInstance Schema
SCHEMA-03 EpisodeInstance Schema
```

但 Impression 必須可透過 source Pattern 追溯到：

```text
Pattern
  -> source EpisodeInstance
    -> source LogInstance
      -> source RegimeObservation
```

---

## 3. Core Object

```yaml
Impression:
  schema_id: SCHEMA-05
  schema_version: v1.0

  impression_id: string
  impression_state: enum
  impression_kind: enum

  agent_scope:
    agent_id: string | null
    scope_policy: enum

  source_patterns:
    source_pattern_refs:
      - SourcePatternRef
    source_pattern_count: integer
    source_pattern_selection_policy: enum
    source_pattern_window: SourcePatternWindow | null

  impression_signature:
    signature_id: string
    signature_kind: enum
    title: string | null
    abstract_summary: string | null
    episode_code_abstraction: list[string] | null
    log_code_abstraction: list[string] | null
    semantic_hexagram_abstraction: list[string] | null
    external_transition_abstraction: list[ExternalTransitionAbstraction] | null
    basin_route_evidence_abstraction: list[BasinRouteEvidenceAbstraction] | null
    context_tags: list[string]

  consolidation_metrics:
    support_pattern_count: integer
    support_episode_count: integer | null
    occurrence_count: integer
    first_seen_at: datetime | null
    last_seen_at: datetime | null
    stability_score: float | null
    confidence: float | null
    confidence_method: string | null

  validation:
    all_source_patterns_exist: boolean
    all_source_patterns_approved_or_audited: boolean
    source_pattern_trace_preserved: boolean
    source_episode_trace_reachable: boolean
    transition_evidence_boundary_preserved: boolean
    no_direct_retrieval_write: boolean
    no_direct_prediction_write: boolean
    validation_state: enum
    validation_notes: string | null

  retrieval_interface:
    retrievable: boolean
    retrieval_scope: enum
    retrieval_keys: list[string]
    explanation_allowed: boolean

  lifecycle:
    created_at: datetime
    updated_at: datetime | null
    consolidated_at: datetime | null
    deprecated: boolean
    superseded_by: string | null
    needs_revalidation: boolean

  audit:
    created_by: string | null
    updated_by: string | null
    consolidated_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap
    audit_notes: string | null
```

---

## 4. Required Fields

每一筆 Impression 至少必須有：

```text
schema_id
schema_version
impression_id
impression_state
impression_kind
agent_scope
source_patterns
impression_signature
consolidation_metrics
validation
retrieval_interface
lifecycle
audit
```

若 `impression_state = consolidated`，則必須有：

```text
source_patterns.source_pattern_refs 至少一筆
source_patterns.source_pattern_count >= 1
impression_signature.signature_id
consolidation_metrics.support_pattern_count >= 1
validation.all_source_patterns_exist = true
validation.all_source_patterns_approved_or_audited = true
validation.source_pattern_trace_preserved = true
validation.source_episode_trace_reachable = true
validation.transition_evidence_boundary_preserved = true
validation.no_direct_retrieval_write = true
validation.no_direct_prediction_write = true
lifecycle.consolidated_at
```

---

## 5. Field Definitions

### 5.1 schema_id

固定值：

```text
SCHEMA-05
```

---

### 5.2 schema_version

目前固定值：

```text
v1.0
```

---

### 5.3 impression_id

Impression instance 的唯一 ID。

建議格式：

```text
IMP-00000001
IMP-YYYYMMDD-000001
```

不得使用：

```text
PAT-xx
EPI-xx
EP-xx
LOG-xx
SEMHEX-xx
```

---

### 5.4 impression_state

合法值：

```text
candidate
approved
consolidated
rejected
anomalous
deprecated
superseded
needs_revalidation
```

語意：

| State | Meaning |
|---|---|
| candidate | 可能形成 Impression，但尚未通過 validation |
| approved | 已通過初步 Impression validation |
| consolidated | 已成為可供 Retrieval 使用的長期抽象記憶 |
| rejected | 不成立的 Impression candidate |
| anomalous | 有異常但保留供 audit / debug |
| deprecated | 不再作為穩定來源，但保留歷史 |
| superseded | 已被另一個 Impression 取代 |
| needs_revalidation | 來源 Pattern / Episode / Log 或憲法變更後需要重新驗證 |

Impression 不使用 `finalized`。

`finalized` 是 LogInstance / EpisodeInstance 的語意。

---

### 5.5 impression_kind

合法值：

```text
semantic_abstraction
episode_code_abstraction
log_code_abstraction
external_transition_abstraction
basin_route_abstraction
contextual_impression
agent_profile_impression
hybrid
```

說明：

| Kind | Meaning |
|---|---|
| semantic_abstraction | 以 SemanticHexagram / human-readable meaning 為主要抽象 |
| episode_code_abstraction | 以 EpisodeCode pattern 為主要抽象 |
| log_code_abstraction | 以 LogCode motif 為主要抽象 |
| external_transition_abstraction | 以 Log pair external_transition 為主要抽象 |
| basin_route_abstraction | 以 basin_route_evidence / observed_atomic_route 為輔助抽象 |
| contextual_impression | 以 context tag / situation 為主要抽象 |
| agent_profile_impression | 以 agent identity 或 agent behavior 為主要抽象 |
| hybrid | 混合多種 abstraction |

---

## 6. Agent Scope

```yaml
agent_scope:
  agent_id: string | null
  scope_policy: single_agent | cross_agent | global | unknown
```

若 Impression 只屬於某個 Agent：

```text
scope_policy = single_agent
agent_id = AGENT-xxx
```

若 Impression 是跨 Agent 的一般性抽象：

```text
scope_policy = cross_agent / global
agent_id = null
```

不得在沒有 scope_policy 的情況下混合不同 Agent 的 Pattern。

---

## 7. Source Patterns

### 7.1 source_pattern_refs

```yaml
SourcePatternRef:
  pattern_ref: string
  pattern_state_at_capture: approved | consolidated_source | manual_audited
  pattern_kind: string
  source_weight: float | null
  captured_at: datetime
```

`pattern_ref` 必須引用 SCHEMA-04 的 Pattern。

若 source Pattern 後續被標記：

```text
deprecated
superseded
anomalous
needs_revalidation
```

則 Impression 必須同步標記：

```text
needs_revalidation = true
```

必要時可轉為：

```text
deprecated
superseded
anomalous
```

---

### 7.2 source_pattern_count

```yaml
source_pattern_count: integer
```

必須等於：

```text
len(source_pattern_refs)
```

---

### 7.3 source_pattern_selection_policy

合法值：

```text
pattern_promotion
learning_gate_approved
manual_audited
similarity_threshold
retrieval_candidate
hybrid
```

若來源是 Retrieval 命中結果，只能先建立：

```text
ImpressionCandidate
```

不能直接建立：

```text
consolidated Impression
```

---

## 8. Impression Signature

ImpressionSignature 是 Impression 的高層摘要。

```yaml
impression_signature:
  signature_id: string
  signature_kind: enum
  title: string | null
  abstract_summary: string | null
  episode_code_abstraction: list[string] | null
  log_code_abstraction: list[string] | null
  semantic_hexagram_abstraction: list[string] | null
  external_transition_abstraction: list[ExternalTransitionAbstraction] | null
  basin_route_evidence_abstraction: list[BasinRouteEvidenceAbstraction] | null
  context_tags: list[string]
```

---

### 8.1 title

人類可讀標題。

例如：

```text
從求生探索找到成長路徑
```

title 只能作為 human-readable label。

不得作為：

```text
source evidence
codebook authority
validation authority
```

---

### 8.2 abstract_summary

Impression 的文字摘要。

用途：

```text
retrieval explanation
human review
debug note
```

不得用 abstract_summary 取代：

```text
source_pattern_refs
source_episode_refs
source LogSequence
```

---

### 8.3 episode_code_abstraction

```yaml
episode_code_abstraction:
  - EP-17
  - EP-21
```

用途：

```text
摘要來源 Pattern 中反覆出現的 EpisodeCode64 結構。
```

限制：

```text
episode_code_abstraction 是摘要，不是來源證據本體。
```

---

### 8.4 log_code_abstraction

```yaml
log_code_abstraction:
  - LOG-21
  - LOG-33
```

用途：

```text
摘要來源 Pattern 中反覆出現的 LogCode motif。
```

限制：

```text
LogCode abstraction 不能取代 source Pattern / Episode / Log trace。
```

---

### 8.5 semantic_hexagram_abstraction

```yaml
semantic_hexagram_abstraction:
  - SEMHEX-21
  - SEMHEX-33
```

用途：

```text
提供語意抽象與人類可讀解釋。
```

禁止用途：

```text
用 SemanticHexagram 決定 Impression 是否成立
用 SemanticHexagram 取代 source Pattern
用 SemanticHexagram 取代 source Episode / Log evidence
```

---

### 8.6 external_transition_abstraction

```yaml
ExternalTransitionAbstraction:
  from_bagua: string
  to_bagua: string
  changed_axes: list[string]
  abstraction_label: string | null
  support_pattern_count: integer
```

用途：

```text
摘要來源 Pattern 中的 external_transition。
```

例如：

```yaml
from_bagua: 坎
to_bagua: 巽
changed_axes: [水]
abstraction_label: 從缺水轉為過水
support_pattern_count: 3
```

---

### 8.7 basin_route_evidence_abstraction

```yaml
BasinRouteEvidenceAbstraction:
  bagua: string
  internal_mode: string | null
  route_source: CB-04
  route_motif_label: string | null
  route_motif: list[string] | null
  support_pattern_count: integer
  usage: auxiliary_evidence
```

用途：

```text
摘要來源 Pattern 中的 basin_route_evidence / observed_atomic_route。
```

核心限制：

```text
basin_route_evidence_abstraction 不得被當成 external_transition_abstraction。
```

也就是：

```text
坎 + 防守 route_path
不等於
坎 -> 巽 external_transition
```

---

## 9. Consolidation Metrics

```yaml
consolidation_metrics:
  support_pattern_count: integer
  support_episode_count: integer | null
  occurrence_count: integer
  first_seen_at: datetime | null
  last_seen_at: datetime | null
  stability_score: float | null
  confidence: float | null
  confidence_method: string | null
```

### 9.1 support_pattern_count

表示有多少不同 Pattern 支持這個 Impression。

必須滿足：

```text
support_pattern_count <= source_pattern_count
support_pattern_count >= 0
```

若 `impression_state = consolidated`：

```text
support_pattern_count >= 1
```

---

### 9.2 support_episode_count

可選欄位。

表示 source Patterns 背後總共可追溯到多少 finalized EpisodeInstance。

必須可由 source Pattern 追溯推得。

不得手寫不可追溯的數值。

---

### 9.3 occurrence_count

表示 Impression 在來源中出現的總次數。

`occurrence_count` 可以大於 `support_pattern_count`。

---

### 9.4 stability_score

範圍：

```text
0.0 <= stability_score <= 1.0
```

代表 Impression 在時間、來源、情境中的穩定程度。

stability_score 不等於 confidence。

---

### 9.5 confidence

Impression-level confidence。

範圍：

```text
0.0 <= confidence <= 1.0
```

它不等於：

```text
Pattern confidence
Episode confidence
Retrieval score
Prediction confidence
```

---

## 10. Validation

```yaml
validation:
  all_source_patterns_exist: boolean
  all_source_patterns_approved_or_audited: boolean
  source_pattern_trace_preserved: boolean
  source_episode_trace_reachable: boolean
  transition_evidence_boundary_preserved: boolean
  no_direct_retrieval_write: boolean
  no_direct_prediction_write: boolean
  validation_state: unchecked | valid | invalid | anomalous
  validation_notes: string | null
```

### 10.1 Required validation

Impression validation 至少檢查：

```text
1. 所有 source_pattern_refs 都存在。
2. 所有 source Pattern 都是 approved 或 manual_audited。
3. source_pattern_count == len(source_pattern_refs)。
4. source Pattern trace 沒有被 Impression 壓縮掉。
5. source Episode trace 可以從 source Pattern 追溯。
6. external_transition 與 basin_route_evidence 沒有混用。
7. Impression 不是由 RetrievalResult 直接寫入。
8. Impression 不是由 Prediction / Simulation 直接寫入。
9. SemanticHexagram 只作為語意參照。
```

---

### 10.2 Transition evidence boundary

Impression 必須保留 CONST-02 v2.2 的分層語意：

```text
external_transition = Log pair 的外部狀態轉換
basin_route_evidence = CB-04 route_path 的 basin internal route evidence
observed_atomic_route = 實際觀測 / 除錯記錄到的 atomic route
transition_validation = LogInstance validation result
```

Impression 可以抽象這些資訊，但不得混用。

---

## 11. Retrieval Interface

```yaml
retrieval_interface:
  retrievable: boolean
  retrieval_scope: primary | auxiliary | explanation_only | disabled
  retrieval_keys: list[string]
  explanation_allowed: boolean
```

若 `impression_state = consolidated`，通常允許：

```text
retrievable = true
retrieval_scope = primary / auxiliary
```

Retrieval 可以讀取 Impression，但不得修改 Impression。

---

## 12. Lifecycle

```yaml
lifecycle:
  created_at: datetime
  updated_at: datetime | null
  consolidated_at: datetime | null
  deprecated: boolean
  superseded_by: string | null
  needs_revalidation: boolean
```

若 source Pattern 改變，Impression 不得無痕修改。

必須採用：

```text
new version
superseded_by
deprecated
needs_revalidation
audit note
```

---

## 13. Audit

```yaml
audit:
  created_by: string | null
  updated_by: string | null
  consolidated_by: string | null
  codebook_versions:
    CB-INDEX: v2.2
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-03: v2.2
    CONST-04: v2.1
    CONST-05: v2.1
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-04: v1.0
    SCHEMA-05: v1.0
  audit_notes: string | null
```

若 Impression 後續被 deprecated / superseded / rollback，必須新增 audit record，不得覆蓋原始 consolidation record。

---

## 14. Forbidden Fields / Forbidden Behavior

Impression 不得包含或直接修改：

```text
raw RegimeObservation values
LogInstance endpoint_evidence
EpisodeInstance LogSequence content as editable source
Pattern support_count as editable source
Retrieval ranking score as authority
PredictionCandidate as fact
MutationRecord as automatic result
```

Impression 禁止：

```text
1. 使用 candidate Pattern 作為 consolidated Impression 的正式來源。
2. 只保存 abstract_summary 而丟棄 source_pattern_refs。
3. 只保存 semantic label 而丟棄 source trace。
4. 把 basin_route_evidence 當成 external_transition。
5. 用 SemanticHexagram 決定 Impression 成立。
6. 由 RetrievalResult 直接新增或修改。
7. 由 Prediction / Simulation 直接新增或修改。
8. 因檢索命中就自動更新 occurrence_count。
9. 無 audit trail 地修改 source_pattern_refs。
```

---

## 15. Relationship to Pattern

合法路徑：

```text
approved Pattern
  -> ImpressionCandidate
    -> Impression validation / Learning Gate
      -> approved / consolidated Impression
```

非法路徑：

```text
candidate Pattern
  -> consolidated Impression
```

Impression 必須保留 source Pattern reference。

---

## 16. Relationship to Episode / Log

Impression 不直接引用或修改 Episode / Log 作為主來源。

但 Impression 必須可追溯：

```text
Impression
  -> source Pattern
    -> source Episode
      -> source Log
```

若此追溯鏈斷裂，必須標記：

```text
source_episode_trace_reachable = false
validation_state = invalid / anomalous
```

---

## 17. Relationship to Retrieval

Retrieval 可以讀取 consolidated Impression。

Retrieval 可以使用 Impression 的：

```text
impression_signature
abstract_summary
episode_code_abstraction
log_code_abstraction
semantic_hexagram_abstraction
external_transition_abstraction
basin_route_evidence_abstraction
context_tags
```

但 Retrieval 不得直接更新：

```text
source_pattern_refs
support_pattern_count
occurrence_count
stability_score
confidence
lifecycle
```

若 Retrieval 發現新規律，應產生：

```text
LearningCandidate
ImpressionUpdateCandidate
```

---

## 18. Relationship to Learning / Mutation

Impression 的正式新增、更新、合併、淘汰，必須經過 Learning Gate 或同等憲法允許的 validation flow。

合法流程：

```text
LearningCandidate
  -> Learning Gate
    -> ImpressionMutationRecord
      -> Impression updated / superseded
```

禁止：

```text
RetrievalResult -> direct Impression mutation
PredictionError -> direct Impression mutation
```

---

## 19. Relationship to Prediction / Simulation

Prediction / Simulation 可以讀取 Impression 作為 context。

Prediction / Simulation 可以產生：

```text
HypotheticalImpression
ImpressionPredictionCandidate
```

但不得直接產生：

```text
approved Impression
consolidated Impression
```

若 Impression 來自 simulation，必須標記：

```text
impression_state = candidate
impression_kind = hypothetical / simulation-derived
```

---

## 20. Example: Impression from 坎巽 -> 巽乾 Pattern

```yaml
schema_id: SCHEMA-05
schema_version: v1.0
impression_id: IMP-000001
impression_state: consolidated
impression_kind: hybrid

agent_scope:
  agent_id: AGENT-001
  scope_policy: single_agent

source_patterns:
  source_pattern_refs:
    - pattern_ref: PAT-000001
      pattern_state_at_capture: approved
      pattern_kind: hybrid
      source_weight: 1.0
      captured_at: "2026-07-14T10:45:00+08:00"
    - pattern_ref: PAT-000006
      pattern_state_at_capture: approved
      pattern_kind: external_transition_motif
      source_weight: 0.8
      captured_at: "2026-07-14T10:50:00+08:00"
  source_pattern_count: 2
  source_pattern_selection_policy: learning_gate_approved
  source_pattern_window:
    first_seen_at: "2026-07-14T10:41:00+08:00"
    last_seen_at: "2026-07-14T10:50:00+08:00"

impression_signature:
  signature_id: ISIG-000001
  signature_kind: hybrid
  title: 從求生探索找到成長路徑
  abstract_summary: 多次出現由坎轉巽、再由巽轉乾的路徑，代表從壓力探索轉向穩定成長的長期印象。
  episode_code_abstraction:
    - EP-17
  log_code_abstraction:
    - LOG-21
    - LOG-33
  semantic_hexagram_abstraction:
    - SEMHEX-21
    - SEMHEX-33
  external_transition_abstraction:
    - from_bagua: 坎
      to_bagua: 巽
      changed_axes: [水]
      abstraction_label: 從缺水轉為過水
      support_pattern_count: 2
    - from_bagua: 巽
      to_bagua: 乾
      changed_axes: [木]
      abstraction_label: 從缺木轉為過木
      support_pattern_count: 2
  basin_route_evidence_abstraction:
    - bagua: 坎
      internal_mode: 防守
      route_source: CB-04
      route_motif_label: 防守模式下的坎 basin 內部循環
      route_motif: [缺水, 缺木, 過土, 缺水, 過火, 缺金, 缺水]
      support_pattern_count: 2
      usage: auxiliary_evidence
  context_tags:
    - transition_learning
    - adaptive_growth
    - route_evidence_available

consolidation_metrics:
  support_pattern_count: 2
  support_episode_count: 4
  occurrence_count: 5
  first_seen_at: "2026-07-14T10:31:00+08:00"
  last_seen_at: "2026-07-14T10:50:00+08:00"
  stability_score: 0.82
  confidence: 0.88
  confidence_method: approved_pattern_consolidation

validation:
  all_source_patterns_exist: true
  all_source_patterns_approved_or_audited: true
  source_pattern_trace_preserved: true
  source_episode_trace_reachable: true
  transition_evidence_boundary_preserved: true
  no_direct_retrieval_write: true
  no_direct_prediction_write: true
  validation_state: valid
  validation_notes: null

retrieval_interface:
  retrievable: true
  retrieval_scope: primary
  retrieval_keys:
    - EP-17
    - LOG-21
    - LOG-33
    - adaptive_growth
  explanation_allowed: true

lifecycle:
  created_at: "2026-07-14T10:51:00+08:00"
  updated_at: null
  consolidated_at: "2026-07-14T10:51:30+08:00"
  deprecated: false
  superseded_by: null
  needs_revalidation: false

audit:
  created_by: ImpressionBuilder
  updated_by: null
  consolidated_by: LearningGate
  codebook_versions:
    CB-INDEX: v2.2
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-03: v2.2
    CONST-04: v2.1
    CONST-05: v2.1
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-04: v1.0
    SCHEMA-05: v1.0
  audit_notes: null
```

---

## 21. Minimal JSON-Like Contract

```json
{
  "schema_id": "SCHEMA-05",
  "schema_version": "v1.0",
  "impression_id": "IMP-000001",
  "impression_state": "consolidated",
  "impression_kind": "hybrid",
  "agent_scope": {
    "agent_id": "AGENT-001",
    "scope_policy": "single_agent"
  },
  "source_patterns": {
    "source_pattern_refs": [
      {
        "pattern_ref": "PAT-000001",
        "pattern_state_at_capture": "approved",
        "pattern_kind": "hybrid",
        "source_weight": 1.0,
        "captured_at": "2026-07-14T10:45:00+08:00"
      }
    ],
    "source_pattern_count": 1,
    "source_pattern_selection_policy": "learning_gate_approved"
  },
  "impression_signature": {
    "signature_id": "ISIG-000001",
    "signature_kind": "hybrid",
    "title": "從求生探索找到成長路徑",
    "abstract_summary": "多次出現由坎轉巽、再由巽轉乾的路徑。",
    "episode_code_abstraction": ["EP-17"],
    "log_code_abstraction": ["LOG-21", "LOG-33"],
    "semantic_hexagram_abstraction": ["SEMHEX-21", "SEMHEX-33"],
    "context_tags": ["transition_learning", "adaptive_growth"]
  },
  "consolidation_metrics": {
    "support_pattern_count": 1,
    "support_episode_count": 2,
    "occurrence_count": 2,
    "stability_score": 0.82,
    "confidence": 0.88,
    "confidence_method": "approved_pattern_consolidation"
  },
  "validation": {
    "all_source_patterns_exist": true,
    "all_source_patterns_approved_or_audited": true,
    "source_pattern_trace_preserved": true,
    "source_episode_trace_reachable": true,
    "transition_evidence_boundary_preserved": true,
    "no_direct_retrieval_write": true,
    "no_direct_prediction_write": true,
    "validation_state": "valid",
    "validation_notes": null
  },
  "retrieval_interface": {
    "retrievable": true,
    "retrieval_scope": "primary",
    "retrieval_keys": ["EP-17", "LOG-21", "LOG-33"],
    "explanation_allowed": true
  }
}
```

---

## 22. Validation Checklist

每筆 consolidated Impression 至少檢查：

```text
1. schema_id == SCHEMA-05
2. impression_id exists
3. impression_state in allowed enum
4. source_pattern_refs 至少一筆
5. source_pattern_count == len(source_pattern_refs)
6. 所有 source Pattern 存在
7. 所有 source Pattern 為 approved 或 manual_audited
8. source Pattern trace preserved
9. source Episode trace reachable
10. Impression signature 不取代 source_pattern_refs
11. external_transition_abstraction 與 basin_route_evidence_abstraction 未混用
12. SemanticHexagram 只作語意參照
13. support_pattern_count >= 1
14. occurrence_count >= support_pattern_count
15. no_direct_retrieval_write = true
16. no_direct_prediction_write = true
17. audit.codebook_versions exists
18. audit.constitution_versions exists
19. audit.schema_versions exists
```

---

## 23. Machine-Readable Schema Summary

```yaml
SCHEMA-05:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  object_type: Impression
  authority_level: data_contract

  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-03 v2.2
      - CONST-04 v2.1
      - CONST-05 v2.1
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-04 v1.0

  required_fields:
    - schema_id
    - schema_version
    - impression_id
    - impression_state
    - impression_kind
    - agent_scope
    - source_patterns
    - impression_signature
    - consolidation_metrics
    - validation
    - retrieval_interface
    - lifecycle
    - audit

  immutable_rules:
    - impression_requires_source_pattern_refs
    - consolidated_impression_requires_approved_or_audited_pattern_sources
    - impression_signature_must_not_replace_source_trace
    - source_episode_trace_must_be_reachable
    - semantic_hexagram_is_meaning_reference_only
    - external_transition_abstraction_must_be_separated_from_basin_route_evidence_abstraction
    - basin_route_evidence_must_not_be_treated_as_external_transition
    - retrieval_must_not_directly_write_impression
    - prediction_must_not_directly_write_impression
    - impression_mutation_requires_learning_gate

  downstream_allowed_use:
    - retrieval_source
    - prediction_context
    - learning_candidate_source
    - audit_debug_source

  downstream_forbidden_use:
    - direct_memory_mutation_by_retrieval
    - direct_memory_mutation_by_prediction
    - direct_source_pattern_mutation
    - direct_episode_or_log_mutation
```

---

## 24. Quick Check

Impression 是：

```text
多個 approved Pattern 收斂出的長期抽象記憶
```

不是：

```text
Pattern
Episode
Log
RetrievalResult
PredictionResult
```

Impression 可以摘要：

```text
EpisodeCode abstraction
LogCode abstraction
SemanticHexagram abstraction
external_transition abstraction
basin_route_evidence abstraction
context tags
```

但不能丟掉：

```text
source_pattern_refs
source Pattern trace
source Episode trace
transition evidence boundary
```

核心規則：

```text
Impression signature 是長期抽象。
source_pattern_refs 才是來源證據。
```
