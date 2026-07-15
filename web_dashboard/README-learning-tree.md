# Pattern / Impression Learning Tree Growth GUI

這個頁面是 Sprint 6 後續擴充的本機瀏覽器模擬器，用來驗證 LearningCandidate -> Learning Gate -> MutationRecord -> AuditRecord -> Memory Tree Update 的可重複成長流程。

## 開啟方式

直接用瀏覽器開啟：

```text
C:\Users\a5201\Desktop\0714-MEMORY\web_dashboard\learning_tree.html
```

頁面支援 `file://` 直接開啟；若透過本機靜態伺服器開啟，會載入 `web_dashboard/data` 內的 JSON 展示資料。

## 重複成長情境

頁面目前內建 20 個情境，分成 5 類：

- Pattern growth：重複增加 `support_count`、`occurrence_count`、Episode refs。
- New Pattern growth：在既有 Impression 下新增多個 Pattern branch。
- New Impression growth：新增 Impression branch，或由多個 Pattern candidate consolidation 成新的 Impression。
- Correction / revision：修正 metadata、deprecate Pattern 並替換、supersede Impression。
- Blocked / governance：展示 Retrieval 直接 mutation、未批准 mutation、先 audit、禁用欄位更新等阻擋案例。

## 操作重點

- `Run Full Flow`：一次跑完提案、批准、mutation、audit、正式更新。
- `重複同情境`：用新的 Candidate / Mutation / Audit ID 再跑一次同一情境。
- `新增另一個 Pattern`：快速在既有 Impression 底下長出新的 Pattern。
- `新增另一個 Impression`：快速長出新的 Impression branch。
- `Run All Validation`：更新下方靜態驗證清單。
- `Replay Growth History`：顯示目前 session 的成長歷史。

## 驗證觀察

- `Growth Summary` 會累積 impressions、patterns、episode refs、LearningCandidates、MutationRecords、AuditRecords。
- Pattern 節點 badge 的 `S` 與 `O` 代表 support / occurrence，可重複增加。
- 新增 Pattern 或 Impression 後，樹上會立即出現新的 branch。
- Audit Trail 只會 append，不會改寫既有紀錄。
- Blocked 情境會停在治理阻擋狀態，不會更新正式樹。
