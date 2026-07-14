# CONST-02 Log-Episode Boundary Constitution

```text
Document Type: Constitution
Constitution ID: CONST-02
Name: Log-Episode Boundary Constitution
Version: v2.2
Status: Draft for Constitution Regeneration
Supersedes:
  - CONST-02-Log-Episode-Boundary-Constitution-v2_1-0714-MEMORY.md
  - CONST-02-Log-Episode-Boundary-Constitution-v2_0-0714-MEMORY.md
Authority Level: Child Constitution
Parent Constitution:
  - CONST-01 VET-C Memory Core Constitution v2.0

Workspace Name: 0714-MEMORY
Project Lineage:
  - Five-Element
  - VET-C
Repository Root:
  - D:\Users\a5201\Desktop\0714-MEMORY
Suggested Placement:
  - D:\Users\a5201\Desktop\0714-MEMORY\docs\constitution

Primary Purpose:
  - 定義 LogInstance 的成立條件與 boundary rule
  - 定義 external_transition、basin_route_evidence、observed_atomic_route 的責任邊界
  - 定義 endpoint evidence 不足時不得 finalized upper_bagua
  - 定義 intra-path micro-cycle 與 self-transition LogCode 的差異
  - 定義 EpisodeInstance 作為 LogSequence 的連續性與邊界規則
  - 定義 EpisodeCode64 如何由 LogSequence 推出，且不得取代 LogSequence
  - 定義 finalized LogInstance 與 finalized EpisodeInstance 的正式語意
```

---

## 1. Purpose

CONST-02 是 Log / Episode 邊界憲法。

它負責細化 CONST-01 中與下列主題有關的規則：

```text
Log boundary
Episode boundary
external_transition / basin_route_evidence / observed_atomic_route legality
endpoint evidence
intra-path micro-cycle
self-transition LogCode
LogSequence continuity
EpisodeCode derivation
```

CONST-02 不定義完整資料欄位。完整欄位應放在 LogInstance Schema 與 EpisodeInstance Schema。

CONST-02 不定義具體演算法。具體流程應放在 Log-Episode Builder Blueprint。

---

## 1.1 Change Log from v2.0 to v2.1

| Change | Description |
|---|---|
| Added finalization semantics | 新增 finalized LogInstance 與 finalized EpisodeInstance 的正式定義 |
| Clarified finalized meaning | finalized 代表「目前證據下通過憲法檢查，可供下游記憶使用」，不代表絕對真理或永不可修正 |
| Clarified finalized Log usage | finalized LogInstance 可以進入 EpisodeInstance 的 LogSequence |
| Clarified finalized Episode usage | finalized EpisodeInstance 可以作為 Retrieval 與 PatternCandidate 的來源 |
| Added audit requirement | finalized 後若要修正、降級、deprecated，必須留下 audit trail |
| Added downstream eligibility | 明確區分 finalized object 與 candidate / pending / anomalous object 的下游使用權限 |

---

## 1.2 Change Log from v2.1 to v2.2

| Change | Description |
|---|---|
| Split transition evidence terms | 將舊有 `observed_atomic_route / basin_route_evidence` 拆分為 `external_transition`、`basin_route_evidence`、`observed_atomic_route`、`transition_validation` |
| Updated CB-04 dependency | CB-04 從 v2.1 更新為 v2.2 |
| Clarified CB-04 route_path boundary | CB-04 route_path 只代表 Bagua + Internal Mode 的 basin internal route candidate，不代表 LogCode64 pair 的 external_transition |
| Fixed example code | 將巽乾範例修正為 LOG-33 |
| Preserved Log/Episode semantics | LogInstance 仍是 lower_bagua -> upper_bagua directed edge；EpisodeInstance 仍是 LogSequence |

---

## 2. Authority and Dependencies

CONST-02 必須遵守：

```text
CONST-01 VET-C Memory Core Constitution v2.0
```

CONST-02 必須引用下列 Codebook：

```text
CB-01 External Bagua 8 v2.0
CB-03 Bagua Position Internal Mode v2.0
CB-04 Route Candidate / Cycle Path v2.2
CB-05 LogCode64 v2.0
CB-06 EpisodeCode64 v2.0
CB-07 SemanticHexagram64 v2.0
CB-INDEX v2.2
```

其中：

```text
CB-04 v2.2 = observed_atomic_route / basin_route_evidence atomic legality authority
CB-05 v2.0 = LogCode64 lookup authority
CB-06 v2.0 = EpisodeCode64 lookup authority
CB-07 v2.0 = SemanticHexagram64 meaning reference authority
```

---

## 3. Core Definitions

### 3.1 Bagua / Meta-Regime

Bagua / Meta-Regime 是節點。

```text
Bagua = node
Meta-Regime = node
```

例如：

```text
坎
巽
乾
```

節點本身不是 Log。

---

### 3.2 LogInstance

LogInstance 是一段實際發生的 directed transition event。

```text
LogInstance = lower_bagua -> upper_bagua
```

例如：

```text
坎 -> 巽
```

它必須引用一個 LogCode64：

```text
坎 -> 巽 = LOG-21
```

但：

```text
LOG-21 = LogCode type
LogInstance = actual occurrence
```

兩者不可混淆。

---

### 3.3 LogInstance Transition Evidence Boundary

LogInstance 必須區分四種不同資料：

```text
1. external_transition
2. basin_route_evidence
3. observed_atomic_route
4. transition_validation
```

這四者不得混用。

---

#### 3.3.1 external_transition

`external_transition` 是 LogCode64 pair 的正式外部狀態轉換。

它回答：

```text
lower_bagua 的 external state 如何變成 upper_bagua 的 external state？
```

例如：

```text
坎 -> 巽
```

其 external_transition 是：

```text
坎 external state = 缺水、過火、缺木
巽 external state = 過水、過火、缺木
changed_axes = 水：缺 -> 過
```

因此：

```text
external_transition = lower_bagua external state -> upper_bagua external state
```

---

#### 3.3.2 basin_route_evidence

`basin_route_evidence` 是 CB-04 v2.2 提供的 Bagua + Internal Mode 內部 route reference。

例如：

```text
坎 + 防守
-> 缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

這代表：

```text
坎這個 basin 在防守模式下的 basin internal route candidate
```

它不代表：

```text
坎 -> 巽 的 external_transition
```

---

#### 3.3.3 observed_atomic_route

`observed_atomic_route` 是一次觀測或除錯中實際記錄到的 Atomic Five-Element State 序列。

它可以與 CB-04 v2.2 的 route_path 比對，也可以用 CB-04 v2.2 的 legal edge table 檢查單步合法性。

但 observed_atomic_route 不得直接決定：

```text
Log boundary
Episode boundary
finalized LogInstance
finalized EpisodeInstance
```

---

#### 3.3.4 transition_validation

`transition_validation` 是 LogInstance 的檢查結果區。

它至少應能表示：

```text
log_code_resolved
endpoint_evidence_confirmed
external_transition_consistent
observed_atomic_route_checked_by_CB04
basin_route_evidence_attached
route_evidence_is_boundary_decider = false
```

其中：

```text
route_evidence_is_boundary_decider 必須為 false
```

因為 CB-04 route candidate 只能作為 route evidence / audit evidence，不得直接決定 Log boundary。

---

### 3.4 EpisodeInstance

EpisodeInstance 是一組連續 LogInstance 的有序序列。

```text
EpisodeInstance = ordered LogSequence
```

例如：

```text
LOG-21 坎巽
LOG-33 巽乾
```

EpisodeInstance 不是單一 EpisodeCode。

---

### 3.5 EpisodeCode64

EpisodeCode64 是 EpisodeInstance 的摘要碼。

```text
EpisodeCode64 = first_log.lower_bagua + last_log.upper_bagua
```

例如：

```text
LogSequence:
  坎 -> 巽
  巽 -> 乾

EpisodeCode = 坎 -> 乾 = EP-17
```

EpisodeCode 是 lossy summary，不得取代 LogSequence。

---

## 4. Log Lifecycle

## 4.0 Finalization Semantics

### 4.0.1 finalized 的一般語意

`finalized` 代表某個記憶物件已經通過目前憲法要求的最低成立檢查，並且可以被下游記憶流程正式引用。

```text
finalized = constitutionally accepted for downstream memory use under current evidence
```

finalized 不代表：

```text
絕對真理
永遠不可修正
永遠不可降級
永遠不可 deprecated
```

finalized 代表：

```text
目前證據下已通過憲法檢查
可被正式放入下一層記憶流程
後續若發現錯誤，必須透過 audit trail 修正、降級或 deprecated
```

---

### 4.0.2 finalized LogInstance

finalized LogInstance 是一筆已通過最低憲法檢查的 LogInstance。

它表示：

```text
lower_bagua -> upper_bagua transition 已被目前系統正式接受
```

finalized LogInstance 至少必須具備：

```text
lower_bagua confirmed
upper_bagua confirmed
endpoint evidence confirmed
observed_atomic_route / basin_route_evidence atomic legality checked by CB-04 v2.2
LogCode64 resolved by CB-05
namespace valid
audit state recorded
```

finalized LogInstance 可以被正式放入：

```text
EpisodeInstance.log_sequence
```

finalized LogInstance 不代表：

```text
這筆 Log 永遠不會被修正
這筆 Log 已經形成 Pattern
這筆 Log 已經形成 Impression
這筆 Log 可以無條件覆蓋其他 Log
```

若後續發現 evidence 衝突，finalized LogInstance 可以被標記為：

```text
anomalous
needs_revalidation
deprecated
superseded
```

但不得無痕改寫。

---

### 4.0.3 finalized EpisodeInstance

finalized EpisodeInstance 是一組已通過最低憲法檢查的 EpisodeInstance。

它表示：

```text
ordered LogSequence 已被目前系統正式接受為一段 Episode memory unit
```

finalized EpisodeInstance 至少必須具備：

```text
contains at least one finalized LogInstance
all logs in LogSequence are finalized
LogSequence continuity checked
episode_start_bagua resolved from first_log.lower_bagua
episode_end_bagua resolved from last_log.upper_bagua
EpisodeCode64 resolved by CB-06
full LogSequence preserved
audit state recorded
```

finalized EpisodeInstance 可以作為：

```text
Retrieval source
PatternCandidate source
MemoryTree stored unit
Episode-level explanation source
```

finalized EpisodeInstance 不代表：

```text
Episode 已經形成 Pattern
Episode 已經形成 Impression
EpisodeCode 可以取代 LogSequence
Episode 永遠不可修正
```

若後續來源 Log 被標記 anomaly，該 EpisodeInstance 必須同步標記：

```text
needs_revalidation
```

必要時可經 Learning Gate 或人工審核後 deprecated / superseded。

---

### 4.0.4 Downstream Eligibility

不同狀態的 Log / Episode 下游使用權限如下：

| Object State | May enter finalized Episode LogSequence | May serve as Retrieval source | May serve as PatternCandidate source | Notes |
|---|---:|---:|---:|---|
| candidate Log | No | No | No | 只能暫存等待證據 |
| pending Log | No | Limited debug only | No | 不可進正式 Episode |
| finalized Log | Yes | Yes, through Episode | Yes, through Episode | 可進入 Episode LogSequence |
| anomalous Log | No, unless exception approved | Debug only | No | 必須標記 anomaly |
| finalized Episode | N/A | Yes | Yes | 可作正式下游來源 |
| anomalous Episode | N/A | Debug / audited retrieval only | No by default | 需 revalidation |
| deprecated Episode | N/A | Historical trace only | No | 不作新 Pattern 來源 |

---

### 4.0.5 Finalization Audit Rule

任何 finalized LogInstance 或 finalized EpisodeInstance 都必須留下最低限度 audit state。

至少包括：

```text
finalized_at
finalized_by or finalized_process
source_evidence_ref
validation_status
codebook_versions
constitution_versions
```

若 finalized 物件被修正、降級或 deprecated，必須新增 audit record，不得覆蓋原始 finalization record。

---

LogInstance 必須經過以下生命週期之一：

```text
candidate
pending
finalized
rejected
anomalous
```

### 4.1 candidate

candidate 表示可能存在一段 transition，但證據尚不足。

常見原因：

```text
upper_bagua 尚未確認
endpoint evidence 不足
observed_atomic_route 尚未完成
atomic legality 尚未檢查
```

candidate 不得寫成 finalized LogInstance。

---

### 4.2 pending

pending 表示 transition 已有初步證據，但還在等待補足資料。

例如：

```text
lower_bagua 已確認
observed_atomic_route 部分合法
candidate upper_bagua 已出現
endpoint_confirmed = false
```

pending 可以被暫存，但不得成為正式 Episode 的 finalized LogSequence 成員。

---

### 4.3 finalized

finalized 表示 LogInstance 已通過 finalization semantics，並可進入 EpisodeInstance 的 LogSequence。

finalized LogInstance 至少必須滿足：

```text
lower_bagua confirmed
upper_bagua confirmed
endpoint evidence confirmed
LogCode64 resolved from CB-05
observed_atomic_route / basin_route_evidence atomic legality checked
namespace valid
```

如果 observed_atomic_route / basin_route_evidence 存在 anomaly，必須明確標記並經過 exception policy，不能默默 finalized。

---

### 4.4 rejected

rejected 表示候選 Log 不成立。

常見原因：

```text
endpoint evidence 失敗
upper_bagua 無法確認
observed_atomic_route / basin_route_evidence 違反 atomic legality 且無 exception
Log boundary 誤判
```

---

### 4.5 anomalous

anomalous 表示 transition 有異常，但不立即丟棄。

常見原因：

```text
observed_atomic_route / basin_route_evidence 包含非法 atomic edge
route candidate 無法匹配
endpoint evidence 與 external_transition / route evidence 矛盾
LogCode 與 lower/upper_bagua 不一致
```

anomalous 不等於 finalized。anomalous 必須保留 audit reason。

---

## 5. Log Boundary Rule

Log boundary 只有在「起點與終點都成立」時才能 finalized。

一個 finalized LogInstance 必須具備：

```text
lower_bagua
upper_bagua
external_transition evidence and route evidence when available
endpoint evidence
resolved LogCode64
```

禁止只因為 observed_atomic_route / basin_route_evidence 內出現某個小循環，就自動建立 Log boundary。

禁止只因為 route candidate 表中有相似路徑，就自動建立 Log boundary。

禁止只因為 SemanticHexagram 有語意，就自動建立 Log boundary。

---

## 6. Lower Bagua Rule

lower_bagua 必須來自可信來源。

合法來源包括：

```text
previous finalized LogInstance.upper_bagua
Episode start observation
confirmed RegimeObservation
manual audited annotation
validated upstream encoder output
```

如果 lower_bagua 來自 previous Log，必須滿足：

```text
current_log.lower_bagua == previous_log.upper_bagua
```

若不滿足，Episode continuity 斷裂，必須開新 Episode 或標記 anomaly。

---

## 7. Upper Bagua Rule

upper_bagua 必須由 endpoint evidence 確認。

禁止：

```text
看到 candidate_next_bagua 就直接 finalized
看到 route candidate 終點就直接 finalized
看到 SemanticHexagram ref 就直接 finalized
```

upper_bagua confirmed 後，才能查 CB-05 形成 LogCode64。

---

## 8. Endpoint Evidence Rule

endpoint evidence 是 upper_bagua finalization 的必要條件。

endpoint evidence 可以來自：

```text
confirmed RegimeObservation
Basin Transition Detector
validated endpoint marker
manual audited endpoint annotation
sequence-level consistency proof
```

但不可來自：

```text
SemanticHexagram 語意
Route candidate 名稱
EpisodeCode 反推
PredictionCandidate
Hypothetical rollout
```

沒有 endpoint evidence 時，只能形成：

```text
candidate Log
pending Log
partial transition
```

不得形成 finalized LogInstance。

---

## 9. Observed Atomic Route / Basin Route Evidence Atomic Legality Rule

observed_atomic_route / basin_route_evidence 中每一個相鄰 pair 都必須可由 CB-04 v2.2 的 atomic transition legality table 檢查。

例如：

```text
缺水 -> 缺木
缺木 -> 過土
過土 -> 缺水
```

每一步都必須是合法 directed edge。

若任一步不合法：

```text
route_evidence_status = anomalous
```

除非後續 exception policy 明確允許，否則不得 finalized。

---

## 10. Atomic Legality vs Route Candidate

CB-04 v2.2 有兩層：

```text
Atomic State Transition Legality
Route Candidate Table
```

兩者不可混淆。

### 10.1 Atomic legality

Atomic legality 回答：

```text
這一步能不能走？
```

例如：

```text
缺水 -> 缺木 合法
缺水 -> 過火 合法
```

### 10.2 Route candidate

Route candidate 回答：

```text
這個 Bagua + Internal Mode 有哪些已知路徑候選？
```

例如：

```text
坎 + 防守
-> 缺水 -> 缺木 -> 過土 -> 缺水 -> 過火 -> 缺金 -> 缺水
```

### 10.3 Constitutional rule

一條 observed_atomic_route / basin_route_evidence 可以：

```text
通過 atomic legality
但不完全匹配任何 canonical route candidate
```

這種情況應標記：

```text
route_candidate_match = none / partial / low confidence
```

但不必然等於非法。

反之，如果 route candidate 中出現的路徑違反 atomic legality，必須標記為 Codebook consistency issue，不得直接作為 finalized evidence。

---

## 11. Intra-Path Micro-Cycle Rule

intra-path micro-cycle 是 observed_atomic_route / basin_route_evidence 內部回到某個 Atomic Five-Element State 的現象。

例如：

```text
缺水 -> 過火 -> 過土 -> 缺水
```

這代表 observed_atomic_route / basin_route_evidence 內部有小循環 motif。

它不自動代表：

```text
Log boundary
Episode boundary
self-transition LogCode
```

憲法固定：

```text
intra_path_micro_cycle_detected != log_boundary_detected
```

---

## 12. Self-Transition LogCode Rule

self-transition LogCode 是 lower_bagua 與 upper_bagua 相同的 LogCode。

例如：

```text
坎 -> 坎
乾 -> 乾
巽 -> 巽
```

self-transition LogCode 成立條件：

```text
lower_bagua confirmed
upper_bagua confirmed
lower_bagua == upper_bagua
endpoint evidence confirmed
external_transition evidence and route evidence when available exists
Log boundary confirmed
```

禁止因為 observed_atomic_route / basin_route_evidence 內部有小循環，就直接建立 self-transition LogCode。

例如：

```text
缺水 -> 過火 -> 過土 -> 缺水
```

不得直接推出：

```text
坎 -> 坎
```

除非整個 Log 的 lower_bagua 與 upper_bagua 都經 endpoint evidence 確認為坎。

---

## 13. LogCode64 Resolution Rule

當 lower_bagua 與 upper_bagua 都 confirmed 後，LogCode64 必須查 CB-05。

```text
LogCode64 = CB-05[lower_bagua, upper_bagua]
```

禁止手寫、猜測或由 SemanticHexagram 反推 LogCode。

例如：

```text
lower_bagua = 坎
upper_bagua = 巽
CB-05 -> LOG-21
```

若查表結果與 LogInstance 記錄不一致，視為 constitutional violation。

---

## 14. SemanticHexagram Reference Rule

LogInstance 可以引用 SemanticHexagram 作為語意說明。

```text
LOG-21 -> SEMHEX-21
```

但 SEMHEX 不得用來證明 Log boundary。

```text
SemanticHexagram = meaning reference
not endpoint evidence
not LogInstance
not EpisodeInstance
```

---

## 15. Episode Boundary Rule

Episode boundary 是 LogSequence 的開始與結束規則。

Episode 可以開始於：

```text
first finalized LogInstance
explicit episode_start marker
new observation session
previous Episode closed
continuity break resolved as new Episode
```

Episode 可以結束於：

```text
explicit episode_end marker
Basin traversal completion
session end
retrieval unit closure
continuity break
manual audited closure
```

Episode boundary 的具體偵測流程由 Blueprint 定義。本憲法只規定：

```text
EpisodeInstance 必須由 finalized LogSequence 組成
EpisodeCode 不得取代 LogSequence
```

---

## 16. LogSequence Continuity Rule

在同一個 EpisodeInstance 內，LogSequence 必須連續。

對任意相鄰兩筆 Log：

```text
log_i.upper_bagua == log_{i+1}.lower_bagua
```

例如：

```text
坎 -> 巽
巽 -> 乾
```

合法。

但：

```text
坎 -> 巽
乾 -> 離
```

在同一 Episode 內不連續，除非中間缺失被明確標記為 gap / missing log / audited jump。

若無 gap 記錄，必須：

```text
close current Episode
start new Episode
or mark Episode anomalous
```

---

## 17. EpisodeInstance Composition Rule

finalized EpisodeInstance 至少包含一筆 finalized LogInstance。

```text
EpisodeInstance.min_logs = 1
```

如果只有 pending / candidate Log，不得形成 finalized EpisodeInstance。

EpisodeInstance 可以包含輔助資訊：

```text
episode_start_bagua
episode_end_bagua
episode_code
log_sequence
semantic_summary
duration
source_evidence
audit_trace
```

但核心不可少的是：

```text
ordered finalized LogSequence
```

---

## 18. EpisodeCode64 Derivation Rule

EpisodeCode64 必須由 LogSequence 邊界推出。

```text
episode_start_bagua = first_log.lower_bagua
episode_end_bagua = last_log.upper_bagua
EpisodeCode64 = CB-06[episode_start_bagua, episode_end_bagua]
```

例如：

```text
LogSequence:
  LOG-21 坎巽
  LOG-33 巽乾

episode_start_bagua = 坎
episode_end_bagua = 乾
EpisodeCode64 = EP-17 坎乾
```

禁止：

```text
先決定 EpisodeCode，再倒推 LogSequence
```

EpisodeCode 是摘要結果，不是 Episode 的來源。

---

## 19. EpisodeCode Lossiness Rule

EpisodeCode64 是 lossy summary。

例如下列兩個 Episode 可能有相同 EpisodeCode：

```text
Episode A:
  坎 -> 巽
  巽 -> 乾

Episode B:
  坎 -> 離
  離 -> 乾
```

兩者 EpisodeCode 都可能是：

```text
坎 -> 乾
```

但 LogSequence 不同。

因此：

```text
EpisodeCode 相同 != EpisodeInstance 相同
```

Retrieval 可以使用 EpisodeCode 作為 key，但不得丟棄 LogSequence。

---

## 20. Episode Anomaly Rule

EpisodeInstance 若出現以下情況，必須標記 anomaly：

```text
LogSequence 不連續
EpisodeCode 與 first/last Log 不一致
包含 pending / candidate Log 卻被 finalized
LogCode 與 lower/upper_bagua 不一致
使用 SemanticHexagram 取代 Log
observed_atomic_route / basin_route_evidence 有非法 edge 但未標記
```

anomalous Episode 不得作為穩定 Pattern promotion 的直接來源，除非經過 Learning Gate 或人工審核。

---

## 21. Boundary Evidence Priority

當多種 evidence 衝突時，優先順序為：

```text
1. confirmed RegimeObservation / validated endpoint marker
2. finalized previous Log continuity
3. CB-04 atomic legality check
4. CB-04 route candidate similarity
5. CB-07 SemanticHexagram explanation
```

其中：

```text
CB-07 SemanticHexagram explanation 不具 boundary 決定權
CB-04 route candidate similarity 不具 endpoint finalization 權
```

---

## 22. Forbidden Operations

以下操作禁止：

```text
1. 用 route candidate 直接決定 Log boundary。
2. 用 SemanticHexagram 直接決定 Log boundary。
3. 用 EpisodeCode 取代 LogSequence。
4. 用 intra-path micro-cycle 直接建立 self-transition LogCode。
5. 用 pending Log 建立 finalized Episode。
6. 用 PredictionCandidate 建立 finalized Log。
7. 在 Episode 內接受不連續 LogSequence 而不標記 gap / anomaly。
8. 不查 CB-05 就手寫 LogCode。
9. 不查 CB-06 就手寫 EpisodeCode。
10. observed_atomic_route / basin_route_evidence 有非法 atomic edge 卻不標記 anomaly。
```

---

## 23. Minimal Validation Requirements

### 23.1 LogInstance validation

每筆 finalized LogInstance 至少檢查：

```text
lower_bagua exists
upper_bagua exists
lower_bagua valid in CB-01
upper_bagua valid in CB-01
endpoint evidence confirmed
LogCode64 resolved by CB-05
observed_atomic_route / basin_route_evidence checked by CB-04 v2.2
micro-cycle not treated as boundary
SemanticHexagram only used as reference
```

---

### 23.2 EpisodeInstance validation

每筆 finalized EpisodeInstance 至少檢查：

```text
has at least one finalized LogInstance
all logs are finalized
LogSequence order exists
adjacent logs are continuous
EpisodeCode64 resolved by CB-06
EpisodeCode matches first lower + last upper
LogSequence preserved
anomaly flag absent or explicitly handled
```

---

## 24. Out of Scope

CONST-02 不處理：

```text
Pattern promotion rule
Impression update rule
Retrieval ranking algorithm
Learning mutation workflow
Prediction / Dreamer rollout workflow
完整 LogInstance Schema 欄位
完整 EpisodeInstance Schema 欄位
Python class implementation
UI layout
Codex prompt
```

這些由其他 Constitution / Schema / Blueprint 負責。

---

## 25. Machine-Readable Constitution Summary

```yaml
CONST-02:
  workspace_name: 0714-MEMORY
  project_lineage:
    - Five-Element
    - VET-C
  repository_root: "D:\\Users\\a5201\\Desktop\\0714-MEMORY"
  suggested_placement: "D:\\Users\\a5201\\Desktop\\0714-MEMORY\\docs\\constitution"
  version: v2.2
  parent_constitution:
    - CONST-01 VET-C Memory Core Constitution v2.0

  depends_on:
    - CB-INDEX v2.2
    - CB-01 v2.0
    - CB-03 v2.0
    - CB-04 v2.2
    - CB-05 v2.0
    - CB-06 v2.0
    - CB-07 v2.0

  log_lifecycle:
    - candidate
    - pending
    - finalized
    - rejected
    - anomalous

  immutable_rules:
    - log_instance_is_directed_transition_event
    - external_transition_must_be_separated_from_basin_route_evidence
    - cb04_route_path_must_not_be_treated_as_log_pair_external_transition
    - finalized_means_accepted_for_downstream_use_not_absolute_truth
    - finalized_log_can_enter_episode_logsequence
    - finalized_episode_can_serve_as_retrieval_and_pattern_candidate_source
    - finalized_log_requires_confirmed_lower_and_upper_bagua
    - finalized_log_requires_endpoint_evidence
    - observed_atomic_route_or_basin_route_evidence_must_be_checked_by_CB04_atomic_legality
    - route_candidate_similarity_is_not_log_boundary
    - semantic_hexagram_is_not_endpoint_evidence
    - intra_path_micro_cycle_is_not_self_transition_logcode
    - self_transition_logcode_requires_confirmed_lower_equals_upper
    - logcode64_must_be_resolved_by_CB05
    - episode_instance_is_ordered_logsequence
    - episode_logsequence_must_be_continuous
    - episodecode64_must_be_derived_from_first_lower_and_last_upper
    - episodecode64_is_lossy_summary
    - episodecode64_must_not_replace_logsequence

  required_validations:
    log_instance:
      - lower_bagua_valid
      - upper_bagua_valid
      - endpoint_evidence_confirmed
      - logcode_resolved_by_CB05
      - observed_atomic_route_or_basin_route_evidence_checked_by_CB04
      - micro_cycle_not_used_as_boundary
    episode_instance:
      - contains_finalized_logs
      - logsequence_continuous
      - episodecode_resolved_by_CB06
      - episodecode_matches_sequence_boundary
      - logsequence_preserved
```

---

## 26. Quick Check

核心判斷：

```text
缺水 -> 過火 -> 過土 -> 缺水
```

這是：

```text
observed_atomic_route / basin_route_evidence 內部 micro-cycle
```

不是：

```text
坎 -> 坎
```

除非：

```text
lower_bagua = 坎
upper_bagua = 坎
endpoint evidence confirmed
Log boundary confirmed
CB-05 resolves self-transition LogCode
```

另一個核心判斷：

```text
LogSequence:
  坎 -> 巽
  巽 -> 乾
```

EpisodeCode 是：

```text
坎 -> 乾
```

但 EpisodeInstance 仍然必須保留：

```text
坎 -> 巽
巽 -> 乾
```
