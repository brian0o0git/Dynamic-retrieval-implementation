# SCHEMA-03 EpisodeInstance Schema

```text
Document Type: Schema
Schema ID: SCHEMA-03
Name: EpisodeInstance Schema
Version: v1.0
Status: Draft for Schema Regeneration
Authority Level: Data Contract
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0
  - CONST-02 Log-Episode Boundary Constitution v2.2

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\schemas

Primary Purpose:
  - 定義 EpisodeInstance 的資料格式
  - 固定 EpisodeInstance 必須由 ordered LogSequence 組成
  - 固定 EpisodeCode64 只能由 first_log.lower_bagua + last_log.upper_bagua 推出
  - 固定 EpisodeCode64 是 lossy summary，不得取代 LogSequence
  - 固定 finalized EpisodeInstance 必須由 finalized LogInstance 組成
  - 固定 EpisodeInstance 必須保留每個 LogInstance 的 external_transition / basin_route_evidence 分層語意
```

---

## 1. Purpose

SCHEMA-03 定義 `EpisodeInstance` 的最小資料契約。

EpisodeInstance 是一段可追溯的記憶單位。

它表示：

```text
一組依照時間或序列順序排列的 LogInstance。
```

也就是：

```text
EpisodeInstance = ordered LogSequence
```

EpisodeInstance 不等於 EpisodeCode64。

EpisodeCode64 只是 EpisodeInstance 的摘要碼：

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

---

## 2. Authority and Dependencies

SCHEMA-03 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
CONST-02 Log-Episode Boundary Constitution v2.2
CONST-03 Pattern-Impression Constitution v2.2
CONST-INDEX Constitution Registry Manifest v2.1
```

SCHEMA-03 必須引用：

```text
CB-INDEX v2.2
CB-01 External Bagua 8 Codebook v2.0
CB-05 LogCode64 Codebook v2.0
CB-06 EpisodeCode64 Codebook v2.0
CB-07 SemanticHexagram64 Codebook v2.0
SCHEMA-02 LogInstance Schema v1.0
```

SCHEMA-03 不直接建立：

```text
Pattern
Impression
RetrievalResult
MutationRecord
PredictionCandidate
```

---

## 3. Core Object

```yaml
EpisodeInstance:
  schema_id: SCHEMA-03
  schema_version: v1.0

  episode_instance_id: string
  episode_state: enum
  episode_kind: enum

  agent_id: string | null
  source_ref: string | null
  source_type: enum | string
  created_from: enum | string

  temporal_extent:
    start_time: datetime | null
    end_time: datetime | null
    duration_ms: integer | null
    sequence_start_index: integer | null
    sequence_end_index: integer | null

  log_sequence:
    sequence_order: enum
    logs:
      - LogSequenceItem

  episode_boundary:
    start_boundary:
      bagua: BaguaRef
      source_log_ref: string
      source_field: first_log.lower_bagua
    end_boundary:
      bagua: BaguaRef
      source_log_ref: string
      source_field: last_log.upper_bagua
    boundary_evidence:
      start_confirmed: boolean
      end_confirmed: boolean
      evidence_refs: list[string]
      boundary_notes: string | null

  episode_code:
    episode_code_ref: EpisodeCodeRef
    semantic_hexagram_ref: SemanticHexagramRef | null
    derivation:
      derived_from_first_log_lower_bagua: boolean
      derived_from_last_log_upper_bagua: boolean
      manually_overridden: boolean
      derivation_notes: string | null

  continuity_validation:
    continuity_checked: boolean
    all_adjacent_logs_continuous: boolean
    gap_detected: boolean
    gap_records: list[GapRecord]
    invalid_links: list[InvalidLinkRecord]
    validation_state: enum

  source_integrity:
    all_logs_exist: boolean
    all_logs_finalized: boolean
    all_logs_use_SCHEMA02: boolean
    full_logsequence_preserved: boolean
    episodecode_does_not_replace_logsequence: boolean
    transition_evidence_preserved: boolean

  status_flags:
    contains_anomalous_log: boolean
    contains_deprecated_log: boolean
    needs_revalidation: boolean
    deprecated: boolean
    superseded_by: string | null

  confidence:
    value: float | null
    method: string | null

  audit:
    created_at: datetime
    created_by: string | null
    finalized_at: datetime | null
    finalized_by: string | null
    codebook_versions: CodebookVersionMap
    constitution_versions: ConstitutionVersionMap
    schema_versions: SchemaVersionMap
    audit_notes: string | null
```

---

## 4. Required Fields

每一筆 EpisodeInstance 至少必須有：

```text
schema_id
schema_version
episode_instance_id
episode_state
episode_kind
source_type
created_from
log_sequence
episode_boundary
episode_code
continuity_validation
source_integrity
status_flags
audit
```

若 `episode_state = finalized`，則必須有：

```text
log_sequence.logs 至少一筆
每一筆 log_sequence.logs[*].log_instance_ref
每一筆 log_sequence.logs[*].log_code_ref
episode_boundary.start_boundary.bagua
episode_boundary.end_boundary.bagua
episode_code.episode_code_ref
continuity_validation.continuity_checked = true
continuity_validation.all_adjacent_logs_continuous = true
source_integrity.all_logs_exist = true
source_integrity.all_logs_finalized = true
source_integrity.full_logsequence_preserved = true
source_integrity.episodecode_does_not_replace_logsequence = true
audit.finalized_at
```

---

## 5. Field Definitions

### 5.1 schema_id

固定值：

```text
SCHEMA-03
```

---

### 5.2 schema_version

目前固定值：

```text
v1.0
```

---

### 5.3 episode_instance_id

EpisodeInstance instance 的唯一 ID。

建議格式：

```text
EPI-00000001
EPI-YYYYMMDD-000001
```

不得使用：

```text
EP-xx
LOG-xx
SEMHEX-xx
```

因為：

```text
EPI-* = EpisodeInstance occurrence
EP-* = EpisodeCode64 type
```

兩者不可混淆。

---

### 5.4 episode_state

合法值：

```text
candidate
pending
finalized
rejected
anomalous
deprecated
superseded
```

語意：

| State | Meaning |
|---|---|
| candidate | 可能形成 Episode，但資料不足 |
| pending | 有 LogSequence 雛形，但尚未完成檢查 |
| finalized | 已通過 Episode 最低憲法檢查，可供 Retrieval / PatternCandidate 使用 |
| rejected | 不成立的 Episode candidate |
| anomalous | 有異常但保留供 audit / debug |
| deprecated | 不再作為穩定來源，但保留歷史 |
| superseded | 已被另一個 EpisodeInstance 取代 |

---

### 5.5 episode_kind

合法值：

```text
observed
imported
manual_audited
debug
hypothetical
simulation
```

注意：

```text
episode_kind = hypothetical / simulation 不得搭配 episode_state = finalized
```

除非後續有真實 observation confirmation，並經 CONST-02 / CONST-05 處理。

---

## 6. LogSequence

### 6.1 log_sequence

```yaml
log_sequence:
  sequence_order: chronological | provided_order | audited_order
  logs:
    - sequence_no: integer
      log_instance_ref: string
      log_code_ref: string
      lower_bagua: string
      upper_bagua: string
      log_state: enum
      semantic_hexagram_ref: string | null
      transition_evidence_ref: TransitionEvidenceRef
```

### 6.2 LogSequenceItem

```yaml
LogSequenceItem:
  sequence_no: integer
  log_instance_ref: string
  log_code_ref: string
  lower_bagua: BaguaName
  upper_bagua: BaguaName
  log_state: enum
  semantic_hexagram_ref: string | null
  transition_evidence_ref:
    external_transition_ref: string | null
    basin_route_evidence_ref: string | null
    observed_atomic_route_ref: string | null
    transition_validation_ref: string | null
```

`log_instance_ref` 必須引用 SCHEMA-02 的 LogInstance。

`log_code_ref` 必須引用 CB-05 的 LogCode64。

若 `episode_state = finalized`，則每個 LogSequenceItem 的 `log_state` 必須是：

```text
finalized
```

除非 Episode 被標記為：

```text
anomalous
debug
manual_audited_exception
```

---

## 7. Continuity Rule

EpisodeInstance 的 LogSequence 必須連續。

對任意相鄰兩筆 Log：

```text
log_i.upper_bagua == log_{i+1}.lower_bagua
```

例如：

```text
LOG-21 坎巽
LOG-33 巽乾
```

是連續的，因為：

```text
第一筆 upper_bagua = 巽
第二筆 lower_bagua = 巽
```

若不連續，必須記錄：

```text
gap_detected = true
gap_records
invalid_links
```

不連續 Episode 不得 finalized，除非經人工審核並標記 exception。

---

## 8. Episode Boundary

### 8.1 start_boundary

Episode 起點必須來自：

```text
first_log.lower_bagua
```

```yaml
start_boundary:
  bagua:
    bagua_name: 坎
    bagua_bits: "010"
    codebook_ref: CB-01
  source_log_ref: LOGI-000001
  source_field: first_log.lower_bagua
```

---

### 8.2 end_boundary

Episode 終點必須來自：

```text
last_log.upper_bagua
```

```yaml
end_boundary:
  bagua:
    bagua_name: 乾
    bagua_bits: "111"
    codebook_ref: CB-01
  source_log_ref: LOGI-000002
  source_field: last_log.upper_bagua
```

---

### 8.3 boundary_evidence

```yaml
boundary_evidence:
  start_confirmed: boolean
  end_confirmed: boolean
  evidence_refs:
    - string
  boundary_notes: string | null
```

Episode boundary 不能由 EpisodeCode 反推。

禁止：

```text
先決定 EP-17，再回填 start_bagua = 坎、end_bagua = 乾
```

正確流程是：

```text
LogSequence
  -> first_log.lower_bagua + last_log.upper_bagua
    -> EpisodeCode64
```

---

## 9. EpisodeCode64

### 9.1 episode_code_ref

```yaml
episode_code:
  episode_code_ref:
    episode_code_id: EP-17
    start_bagua: 坎
    end_bagua: 乾
    six_bit_code: "010111"
    codebook_ref: CB-06
  semantic_hexagram_ref:
    semantic_hexagram_id: SEMHEX-17
    codebook_ref: CB-07
```

EpisodeCode64 必須由 CB-06 查表。

EpisodeCode64 的計算來源必須是：

```text
first_log.lower_bagua + last_log.upper_bagua
```

---

### 9.2 EpisodeCode64 is lossy

EpisodeCode64 是摘要碼，不是 EpisodeInstance 本體。

以下兩個 Episode 可能有相同 EpisodeCode：

```text
Episode A:
  坎 -> 巽 -> 乾

Episode B:
  坎 -> 離 -> 乾
```

兩者的 EpisodeCode 都可能是：

```text
坎 -> 乾
```

但 LogSequence 不同，所以 EpisodeInstance 不同。

因此：

```text
episode_code_ref != log_sequence
```

---

## 10. SemanticHexagramRef

EpisodeInstance 可以引用 CB-07 的 SemanticHexagram64。

用途：

```text
semantic explanation
retrieval explanation
human-readable summary
```

禁止用途：

```text
用 SemanticHexagram 取代 EpisodeCode64
用 SemanticHexagram 取代 LogSequence
用 SemanticHexagram 決定 Episode boundary
```

---

## 11. Source Integrity

```yaml
source_integrity:
  all_logs_exist: boolean
  all_logs_finalized: boolean
  all_logs_use_SCHEMA02: boolean
  full_logsequence_preserved: boolean
  episodecode_does_not_replace_logsequence: boolean
  transition_evidence_preserved: boolean
```

### Required source integrity

若 `episode_state = finalized`，必須滿足：

```text
all_logs_exist = true
all_logs_finalized = true
all_logs_use_SCHEMA02 = true
full_logsequence_preserved = true
episodecode_does_not_replace_logsequence = true
transition_evidence_preserved = true
```

其中 `transition_evidence_preserved = true` 代表來源 LogInstance 中的下列欄位沒有被 Episode 壓縮掉：

```text
external_transition
basin_route_evidence
observed_atomic_route
transition_validation
```

---

## 12. Status Flags

```yaml
status_flags:
  contains_anomalous_log: boolean
  contains_deprecated_log: boolean
  needs_revalidation: boolean
  deprecated: boolean
  superseded_by: string | null
```

若任一 source LogInstance 被標記：

```text
anomalous
deprecated
superseded
needs_revalidation
```

EpisodeInstance 必須同步標記：

```text
needs_revalidation = true
```

必要時可轉為：

```text
anomalous
deprecated
superseded
```

但不得無痕修改原 EpisodeInstance。

---

## 13. Confidence

```yaml
confidence:
  value: float | null
  method: string | null
```

`value` 範圍：

```text
0.0 <= value <= 1.0
```

confidence 代表 Episode-level confidence。

它不等於：

```text
Pattern confidence
Impression confidence
Retrieval score
Prediction confidence
```

---

## 14. Audit

```yaml
audit:
  created_at: datetime
  created_by: string | null
  finalized_at: datetime | null
  finalized_by: string | null
  codebook_versions:
    CB-INDEX: v2.2
    CB-01: v2.0
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-03: v2.2
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-02: v1.0
    SCHEMA-03: v1.0
  audit_notes: string | null
```

若 Episode 後續被 deprecated / superseded / rollback，必須新增 audit record，不得覆蓋原始 finalization record。

---

## 15. Forbidden Fields / Forbidden Behavior

EpisodeInstance 不得直接包含或自行產生：

```text
raw water/fire/wood/earth/metal value
RegimeObservation encoding logic
Pattern support count
Impression occurrence count
Retrieval ranking score
MutationRecord
PredictionCandidate
```

EpisodeInstance 禁止：

```text
1. 用 EpisodeCode64 取代 LogSequence。
2. 先決定 EpisodeCode，再倒推 LogSequence。
3. 接受不連續 LogSequence 而不標記 gap / anomaly。
4. 包含 candidate / pending Log 卻標成 finalized。
5. 將 basin_route_evidence 當成 external_transition。
6. 將 SemanticHexagram 當成 Episode boundary evidence。
7. 無 audit trail 地修正 source Log refs。
```

---

## 16. Relationship to RegimeObservation

合法路徑：

```text
RegimeObservation sequence
  -> LogInstance sequence
    -> EpisodeInstance
```

非法路徑：

```text
RegimeObservation
  -> EpisodeInstance
```

EpisodeInstance 不直接從單一 RegimeObservation 建立。

---

## 17. Relationship to Pattern

EpisodeInstance 可以作為 PatternCandidate 的來源，但必須滿足：

```text
episode_state = finalized
source_integrity.full_logsequence_preserved = true
source_integrity.transition_evidence_preserved = true
```

Pattern 不得只保存 EpisodeCode sequence 而丟棄 source_episode_refs。

---

## 18. Relationship to Retrieval

Retrieval 可以讀取 finalized EpisodeInstance。

Retrieval 可以使用：

```text
episode_code_ref
log_sequence
semantic_hexagram_ref
external_transition summary
basin_route_evidence summary
```

但 Retrieval 不得修改 EpisodeInstance。

---

## 19. Relationship to Learning / Mutation

若 EpisodeInstance 需要修正，必須透過 Learning Gate。

合法流程：

```text
LearningCandidate
  -> Learning Gate
    -> MutationRecord
      -> updated / superseded EpisodeInstance
```

禁止：

```text
RetrievalResult -> direct Episode mutation
PredictionError -> direct Episode mutation
```

---

## 20. Relationship to Prediction / Simulation

Prediction / Simulation 可以產生：

```text
HypotheticalEpisode
SimulatedLogSequence
```

但不得直接產生：

```text
finalized EpisodeInstance
```

若 episode_kind 為：

```text
hypothetical
simulation
```

則必須標記：

```text
episode_state != finalized
```

除非有真實 observation confirmation，並通過 CONST-02 / CONST-05。

---

## 21. Example: 坎 -> 巽 -> 乾 Episode

```yaml
schema_id: SCHEMA-03
schema_version: v1.0
episode_instance_id: EPI-000001
episode_state: finalized
episode_kind: observed

agent_id: AGENT-001
source_ref: LOGSEQ-000001
source_type: LogSequenceBuilder
created_from: finalized_log_sequence

temporal_extent:
  start_time: "2026-07-14T10:30:00+08:00"
  end_time: "2026-07-14T10:31:00+08:00"
  duration_ms: 60000
  sequence_start_index: 1
  sequence_end_index: 3

log_sequence:
  sequence_order: chronological
  logs:
    - sequence_no: 1
      log_instance_ref: LOGI-000001
      log_code_ref: LOG-21
      lower_bagua: 坎
      upper_bagua: 巽
      log_state: finalized
      semantic_hexagram_ref: SEMHEX-21
      transition_evidence_ref:
        external_transition_ref: LOGI-000001.external_transition
        basin_route_evidence_ref: LOGI-000001.basin_route_evidence
        observed_atomic_route_ref: LOGI-000001.observed_atomic_route
        transition_validation_ref: LOGI-000001.transition_validation

    - sequence_no: 2
      log_instance_ref: LOGI-000002
      log_code_ref: LOG-33
      lower_bagua: 巽
      upper_bagua: 乾
      log_state: finalized
      semantic_hexagram_ref: SEMHEX-33
      transition_evidence_ref:
        external_transition_ref: LOGI-000002.external_transition
        basin_route_evidence_ref: LOGI-000002.basin_route_evidence
        observed_atomic_route_ref: LOGI-000002.observed_atomic_route
        transition_validation_ref: LOGI-000002.transition_validation

episode_boundary:
  start_boundary:
    bagua:
      bagua_name: 坎
      bagua_bits: "010"
      codebook_ref: CB-01
    source_log_ref: LOGI-000001
    source_field: first_log.lower_bagua
  end_boundary:
    bagua:
      bagua_name: 乾
      bagua_bits: "111"
      codebook_ref: CB-01
    source_log_ref: LOGI-000002
    source_field: last_log.upper_bagua
  boundary_evidence:
    start_confirmed: true
    end_confirmed: true
    evidence_refs:
      - LOGI-000001.endpoint_evidence
      - LOGI-000002.endpoint_evidence
    boundary_notes: null

episode_code:
  episode_code_ref:
    episode_code_id: EP-17
    start_bagua: 坎
    end_bagua: 乾
    six_bit_code: "010111"
    codebook_ref: CB-06
  semantic_hexagram_ref:
    semantic_hexagram_id: SEMHEX-17
    codebook_ref: CB-07
  derivation:
    derived_from_first_log_lower_bagua: true
    derived_from_last_log_upper_bagua: true
    manually_overridden: false
    derivation_notes: null

continuity_validation:
  continuity_checked: true
  all_adjacent_logs_continuous: true
  gap_detected: false
  gap_records: []
  invalid_links: []
  validation_state: valid

source_integrity:
  all_logs_exist: true
  all_logs_finalized: true
  all_logs_use_SCHEMA02: true
  full_logsequence_preserved: true
  episodecode_does_not_replace_logsequence: true
  transition_evidence_preserved: true

status_flags:
  contains_anomalous_log: false
  contains_deprecated_log: false
  needs_revalidation: false
  deprecated: false
  superseded_by: null

confidence:
  value: 0.95
  method: finalized_log_sequence_validation

audit:
  created_at: "2026-07-14T10:31:01+08:00"
  created_by: EpisodeBuilder
  finalized_at: "2026-07-14T10:31:02+08:00"
  finalized_by: EpisodeBuilder
  codebook_versions:
    CB-INDEX: v2.2
    CB-01: v2.0
    CB-05: v2.0
    CB-06: v2.0
    CB-07: v2.0
  constitution_versions:
    CONST-01: v2.0
    CONST-02: v2.2
    CONST-03: v2.2
    CONST-INDEX: v2.1
  schema_versions:
    SCHEMA-02: v1.0
    SCHEMA-03: v1.0
  audit_notes: null
```

---

## 22. Minimal JSON-Like Contract

```json
{
  "schema_id": "SCHEMA-03",
  "schema_version": "v1.0",
  "episode_instance_id": "EPI-000001",
  "episode_state": "finalized",
  "episode_kind": "observed",
  "agent_id": "AGENT-001",
  "source_ref": "LOGSEQ-000001",
  "source_type": "LogSequenceBuilder",
  "created_from": "finalized_log_sequence",
  "log_sequence": {
    "sequence_order": "chronological",
    "logs": [
      {
        "sequence_no": 1,
        "log_instance_ref": "LOGI-000001",
        "log_code_ref": "LOG-21",
        "lower_bagua": "坎",
        "upper_bagua": "巽",
        "log_state": "finalized"
      },
      {
        "sequence_no": 2,
        "log_instance_ref": "LOGI-000002",
        "log_code_ref": "LOG-33",
        "lower_bagua": "巽",
        "upper_bagua": "乾",
        "log_state": "finalized"
      }
    ]
  },
  "episode_boundary": {
    "start_boundary": {
      "bagua": {
        "bagua_name": "坎",
        "bagua_bits": "010",
        "codebook_ref": "CB-01"
      },
      "source_log_ref": "LOGI-000001",
      "source_field": "first_log.lower_bagua"
    },
    "end_boundary": {
      "bagua": {
        "bagua_name": "乾",
        "bagua_bits": "111",
        "codebook_ref": "CB-01"
      },
      "source_log_ref": "LOGI-000002",
      "source_field": "last_log.upper_bagua"
    }
  },
  "episode_code": {
    "episode_code_ref": {
      "episode_code_id": "EP-17",
      "start_bagua": "坎",
      "end_bagua": "乾",
      "six_bit_code": "010111",
      "codebook_ref": "CB-06"
    },
    "derivation": {
      "derived_from_first_log_lower_bagua": true,
      "derived_from_last_log_upper_bagua": true,
      "manually_overridden": false
    }
  },
  "continuity_validation": {
    "continuity_checked": true,
    "all_adjacent_logs_continuous": true,
    "gap_detected": false,
    "validation_state": "valid"
  },
  "source_integrity": {
    "all_logs_exist": true,
    "all_logs_finalized": true,
    "all_logs_use_SCHEMA02": true,
    "full_logsequence_preserved": true,
    "episodecode_does_not_replace_logsequence": true,
    "transition_evidence_preserved": true
  }
}
```

---

## 23. Validation Checklist

每筆 finalized EpisodeInstance 至少檢查：

```text
1. schema_id == SCHEMA-03
2. episode_instance_id exists
3. episode_state in allowed enum
4. log_sequence.logs 至少一筆
5. 每一筆 log_instance_ref 指向 SCHEMA-02 LogInstance
6. 每一筆 log_code_ref 可由 CB-05 查得
7. 每一筆 LogSequenceItem 的 lower_bagua / upper_bagua 與 referenced LogInstance 一致
8. 所有 referenced LogInstance 狀態為 finalized
9. 相鄰 Log 滿足 log_i.upper_bagua == log_{i+1}.lower_bagua
10. episode_start_bagua = first_log.lower_bagua
11. episode_end_bagua = last_log.upper_bagua
12. episode_code_ref 可由 CB-06 查得
13. episode_code_ref 由 first_log.lower_bagua + last_log.upper_bagua 推出
14. full_logsequence_preserved = true
15. episodecode_does_not_replace_logsequence = true
16. transition_evidence_preserved = true
17. audit.codebook_versions exists
18. audit.constitution_versions exists
19. audit.schema_versions exists
```

---

## 24. Machine-Readable Schema Summary

```yaml
SCHEMA-03:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\schemas"
  version: v1.0

  object_type: EpisodeInstance
  authority_level: data_contract

  depends_on:
    constitutions:
      - CONST-01 v2.0
      - CONST-02 v2.2
      - CONST-03 v2.2
      - CONST-INDEX v2.1
    codebooks:
      - CB-INDEX v2.2
      - CB-01 v2.0
      - CB-05 v2.0
      - CB-06 v2.0
      - CB-07 v2.0
    schemas:
      - SCHEMA-02 v1.0

  required_fields:
    - schema_id
    - schema_version
    - episode_instance_id
    - episode_state
    - episode_kind
    - log_sequence
    - episode_boundary
    - episode_code
    - continuity_validation
    - source_integrity
    - status_flags
    - audit

  immutable_rules:
    - episode_instance_is_ordered_logsequence
    - finalized_episode_requires_finalized_logs
    - adjacent_logs_must_be_continuous
    - episode_start_bagua_must_equal_first_log_lower_bagua
    - episode_end_bagua_must_equal_last_log_upper_bagua
    - episodecode_must_be_derived_from_sequence_boundary
    - episodecode_is_lossy_summary
    - episodecode_must_not_replace_logsequence
    - source_log_transition_evidence_must_be_preserved
    - basin_route_evidence_must_not_be_treated_as_external_transition

  downstream_allowed_use:
    - retrieval_source
    - pattern_candidate_source
    - audit_debug_source
    - learning_candidate_source

  downstream_forbidden_use:
    - direct_pattern_without_learning_gate
    - direct_impression
    - direct_memory_mutation
    - direct_prediction_fact
```

---

## 25. Quick Check

EpisodeInstance 是：

```text
LogSequence
```

不是：

```text
EpisodeCode64
```

正確例子：

```text
LogSequence:
  坎 -> 巽 = LOG-21
  巽 -> 乾 = LOG-33

EpisodeCode:
  坎 -> 乾 = EP-17
```

核心規則：

```text
EpisodeCode = first_log.lower_bagua + last_log.upper_bagua
```

所以：

```text
EP-17 可以摘要這個 Episode
但 EP-17 不能取代完整 LogSequence
```
