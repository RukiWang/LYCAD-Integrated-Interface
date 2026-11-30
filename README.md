# LYCAD 整合專案

以 `LYCAD-AI-Backend` v2.1.0 為唯一後端來源，整合舊版 `LYCAD` 醫師端介面，並新增由真實 API 驅動的工程師管理中心。

## 介面
- 醫師端：`http://127.0.0.1:8000/`
- 工程師端：`http://127.0.0.1:8000/engineer`
- Swagger：`http://127.0.0.1:8000/docs`
- Health：`http://127.0.0.1:8000/health`

## Windows PowerShell 啟動
建議 Python 3.10；PyTorch 請依 CPU / CUDA 環境安裝相容版本。

```powershell
cd LYCAD-integrated
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000 --workers 1
```

請使用單一 Uvicorn worker；目前模型及設定管理不支援多 worker process 同步。

## 整合內容
### 醫師端
- 保留原醫師端主要版面與影像檢視介面。
- 僅接受 PNG / JPG / JPEG，與後端 `/predict` 支援格式一致。
- 推論不再寫死 confidence，使用後端正式設定。
- 依 API 原始影像 pixel 座標繪製 bounding box。
- 不再生成展示用假偵測框或假患者資料。
- 掃描歷史限目前頁面工作階段，不將影像及患者資料寫入 localStorage。
- 報告編輯、下載及列印屬於前端本機功能，不會上傳或儲存至後端。

### 工程師端
- `/api/models`、`/api/models/active` 讀取模型清單及正式模型。
- `/api/models/activate` 切換五個註冊模型。
- `/api/config`、`/update_config`、`/api/config/reset` 管理正式推論參數。
- `/predict?conf=...&iou=...&max_det=...` 執行不影響正式設定的測試推論。
- `/api/metrics/{model_id}` 顯示驗證指標、訓練歷史及 per-class AP。
- `/api/metrics/{model_id}/curves/{curve_type}` 顯示後端曲線圖片。

## 限制
- 不支援 DICOM 直接上傳；後端只接受 PNG、JPG、JPEG。請先用合規工具轉成影像格式。
- 不提供網頁訓練、上傳/刪除權重、Kaggle/WBF 比較、即時硬體監控或使用者權限管理，因後端沒有對應 API。
- 報告及掃描歷史不是後端資料庫功能，不是跨裝置或伺服器端病歷紀錄。
- 模型輸出僅供研究與輔助判讀，不能作為正式醫療診斷依據。
- 正式部署前需加入登入驗證、角色權限、HTTPS、醫療影像存取控管及稽核紀錄。本版本僅供本機開發測試。

## 目錄
```text
LYCAD-integrated/
├── backend/ models/ metrics/ configs/ scripts/ docs/
├── index.html / script.js / style.css       # 醫師端
└── engineer.html / engineer.js / engineer.css # 工程師端
```
