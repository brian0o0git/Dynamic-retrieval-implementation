# 0714-MEMORY Web Dashboard

這是 Sprint 6 的本機靜態儀表板，用來視覺化：

- Memory Block -> Impression Tree -> Impression -> Pattern -> Episode -> Log
- EpisodeCode 檢索流程
- Branch activation / pruning / convergence
- Sprint 1 到 Sprint 5 的驗證摘要

## 開啟方式

直接用 Chrome 或 Edge 開啟：

```text
C:\Users\a5201\Desktop\0714-MEMORY\web_dashboard\index.html
```

頁面會嘗試載入 `data\demo_memory_tree.json` 與 `data\demo_validation_cases.json`。若瀏覽器用 `file://` 開啟時阻擋 JSON 讀取，頁面會自動使用 `app.js` 內建的 embedded demo data。

## 操作

- 選擇或輸入 `EP-17` 等 EpisodeCode
- 按「開始」啟動檢索流程
- 按「單步」逐步查看 leaf activation、pattern matching、branch pruning、impression convergence 與 count update
- 按「執行 canonical validation demo」直接跑完整 canonical 展示與 Sprint 1-5 驗證
