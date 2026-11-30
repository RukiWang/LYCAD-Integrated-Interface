# 整合備註

- Backend API 以 `backend/app.py` 及 `docs/api_spec.md` 為準。
- 醫師端入口 `/`；工程師端入口 `/engineer`。
- 醫師端不再寫死 confidence query，使用後端持久化正式設定。
- DICOM 不在目前後端支援格式內；前端僅接受 PNG/JPG/JPEG。
- 工程師端模型、指標、設定及曲線資料皆由現有 API 取得，不使用假資料。
