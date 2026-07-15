# Proposal Generator / LogSequence Builder

這個頁面用來把 LearningCandidate 的產生過程拆開顯示，讓使用者看到：

```text
情境模式
  -> LogSequence Builder
  -> EpisodeCode 自動推導
  -> Retrieval / Target Routing
  -> Proposal Type Decision
  -> LearningCandidate Preview
  -> Send to Learning Gate
```

## 開啟方式

直接用瀏覽器開啟：

```text
C:\Users\a5201\Desktop\0714-MEMORY\web_dashboard\proposal_generator.html
```

頁面可用 `file://` 直接開啟；若透過本機靜態伺服器開啟，會讀取 `web_dashboard/data/demo_proposal_generator.json`。

## 操作方式

- 選擇「情境模式」設定預設 RetrievalResult 與目標路由。
- 在 LogSequence 建構器中用 lower / upper Bagua 下拉選單組合 Log。
- canonical 組合 `LI -> XUN` 與 `XUN -> QIAN` 會顯示 `LOG-21`、`LOG-33`。
- EpisodeCode 由第一列 lower 與最後一列 upper 自動推導，canonical 結果是 `EP-17`。
- 選擇 RetrievalResult、目標 Impression、目標 Pattern 後，系統會顯示提案類型。
- 按「產生 LearningCandidate 預覽」會建立新的 `LC-*`，並加入 Proposal History。
- 按「送入 Learning Gate」只會把提案狀態改成 sent，不會建立 MutationRecord。

## 手動驗證

- Test A：確認 canonical LogSequence 產生 `LOG-21`、`LOG-33`，並自動推導 `EP-17`。
- Test B：選 `RR-000001`、`IMP-000001`、`PAT-000001`，確認提案類型為更新既有 Pattern support。
- Test C：選 `RR-000002` 與新增 Pattern，確認 preview 內有 `PAT-CAND-*`。
- Test D：選 `RR-000003` 與新增 Impression，確認 preview 內有 `IMP-CAND-*`。
- Test E：點擊 `LOG-21` 或 EpisodeCode badge，確認 popup 顯示 `SEMHEX-*`、Sixiang、external_transition 與 basin_route_evidence 分離說明。
