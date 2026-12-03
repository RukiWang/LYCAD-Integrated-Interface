const PREPARED_DEMO_ANALYSIS = {
  sourceFile: '',
  imageSrc: '',
  metadata: {
    patientName: '', patientId: '', sex: '', age: '', birthDate: '',
    modality: '', studyDate: '', rows: '', columns: '', pixelSpacing: '',
    transferSyntax: '', photometric: '', manufacturer: ''
  },
  stats: { todayScans: 0, abnormalCount: 0, attentionCount: 0, avgConfidence: 0 },
  detections: [],
  impressionZh: '請上傳 PNG、JPG 或 JPEG 影像以呼叫後端模型。',
  impressionEn: 'Upload a PNG, JPG, or JPEG image to call the backend model.'
};

const EMPTY_ANALYSIS = {
  sourceFile: '',
  imageSrc: '',
  metadata: {
    patientName: '',
    patientId: '',
    sex: '',
    age: '',
    birthDate: '',
    modality: '',
    studyDate: '',
    rows: '',
    columns: '',
    pixelSpacing: '',
    transferSyntax: '',
    photometric: '',
    manufacturer: ''
  },
  stats: { todayScans: '--', abnormalCount: '--', attentionCount: '--', avgConfidence: '--' },
  detections: [],
  impressionZh: '尚未上傳影像。請上傳 PNG、JPG 或 JPEG 以執行模型推論。',
  impressionEn: 'No image uploaded. Upload a PNG, JPG, or JPEG image to run inference.'
};

const LYCAD_BACKEND_CONFIG = {
  baseUrl: (localStorage.getItem('lycad-api-base') || window.location.origin).replace(/\/+$/, '')
};

const I18N = {
  zh: {
    searchPlaceholder: '搜尋患者 ID...', serviceNormal: 'AI 服務正常', todayScan: '本日檔案', abnormalDetected: '異常偵測',
    needsReview: '需複查標註', avgConfidence: '平均信賴度', filesUnit: '件', patientInfo: '患者資訊', age: '年齡', birthDate: '出生日期',
    modality: '影像類型', resolution: '解析度', attendingDoctor: '主治醫師', source: '轉介來源', scanHistory: '掃描歷史', records: '筆',
    studyTitle: '後前位 X 光（PA）', reviewNeeded: '待上傳', brightness: '亮度', contrast: '對比', uploadDicom: '上傳檔案',
    rerun: '重新分析', dicomHint: '僅支援 PNG / JPG / JPEG；上傳後會呼叫後端 YOLO 模型產生候選框', aiResult: 'AI 分析結果',
    abnormalScore: '最高信心分數', highRisk: '高信心候選', reviewNotice: '需注意', detectedAbnormalities: '偵測到的異常', modelEvidence: '模型依據',
    evidence1: '原始影像與 AI 偵測框', evidence2: '後端模型回傳的候選區域', performance: '表現', radiologyImpression: '影像學印象',
    confirmReport: '確認報告', edit: '修改', settings: '設定', interfaceLanguage: '介面語言', notifications: '通知中心', loggedOut: '已登出 LYCAD',
    generateReport: '生成報告', editReport: '編輯報告', reportCenter: 'AI 病症結果預測報告', saveReport: '儲存', downloadReport: '下載 PDF', printReport: '列印', reportEditor: '報告編輯', reportEditorHint: '系統會依上傳 影像與偵測結果自動生成 A4 預測報告，醫師可再編輯、儲存、下載與列印。', reportTitleLabel: '報告標題', reportExamLabel: '檢查名稱', reportSummaryLabel: '摘要', reportFindingsLabel: 'AI 偵測重點', reportImpressionLabel: '影像學印象', reportRecommendationLabel: '建議', reportDoctorLabel: '簽署醫師', reportNoteLabel: '附註', regenerateReport: '重新生成', refreshPreview: '更新預覽', previewUpdated: '預覽已更新', previewUpdating: '更新中…', previewUpdateFailed: '預覽更新失敗，請再試一次', patientNameLabel: '患者姓名', patientIdLabel: '患者 ID', sexLabel: '性別', ageLabel: '年齡', studyDateLabel: '檢查日期', modalityLabel: '影像類型', resolutionLabel: '影像解析度', doctorLabel: '主治醫師', aiSummary: 'AI 分析摘要', detectedCountLabel: '偵測病徵數', riskLevelLabel: '信心區間', reportSummarySection: '報告摘要', reportFindingsSection: 'AI 偵測重點', reportAnnotatedImageSection: '原始影像與標註', reportZoomSection: '症狀局部放大圖', reportImpressionSection: '影像學印象', reportRecommendationSection: '建議', reportNoteSection: '附註', reportGeneratedAt: '生成時間', reportSignedBy: '簽署醫師', reportSaved: '報告已用 JSON 儲存，可從掃描歷史點開繼續修改', reportDownloaded: '報告已下載', reportPrinted: '已開啟列印視窗', reportGenerated: 'AI 預測報告已生成', reportGeneratedButton: '已生成報告', reportAlreadyGenerated: '此檔案已生成過報告，後續請使用「編輯報告」。', generateOnceFirst: '請先按「生成報告」建立一次報告，之後才能編輯。', riskHigh: '高信心', riskMedium: '中度信心', riskLow: '低信心',
    loggedOutDesc: '這是展示用登出畫面，重新進入即可回到系統。', backToSystem: '回到系統', unknownPatient: '尚未上傳', notProvided: '--', dicomFile: '上傳檔案',
    reviewing: '需確認', completed: '已完成', attention: '需注意', high: '高度異常', demoNotice: '這是前端展示分析，非正式醫療診斷。',
    uploadedOk: '影像已載入並新增至本次工作階段', backendRunning: '正在呼叫 LYCAD AI 後端模型...', backendSuccess: '已套用後端 YOLO 模型預測結果', backendFallback: '顯示錯誤：後端模型無法連線，請先啟動 FastAPI 後端模型 API；目前不產生預測框', backendNoFinding: '後端模型未偵測到高於門檻的異常', backendRequiredTitle: 'FastAPI 後端未連線', backendRequiredImpression: '無法連接 LYCAD-AI-Backend FastAPI 模型 API。請先啟動後端 http://127.0.0.1:8000，再重新上傳或按重新分析；目前不顯示預測框。', unsupportedCompressed: '此 DICOM 為壓縮格式，前端使用已轉換展示圖。PNG 檔則會直接顯示。', reportConfirmed: '報告草稿已更新', editMode: '已進入修改狀態',
    uploadFirst: '請先上傳檔案', noScanHistory: '尚無檔案上傳紀錄', noAnalysisTitle: '尚未分析', noAnalysisHint: '上傳 PNG、JPG 或 JPEG 後才會產生偵測框與候選類別。',
    historyLoaded: '已載入這筆掃描紀錄', duplicateScanLoaded: '此檔案已在掃描歷史中，已直接載入既有紀錄', scanRemoved: '已關閉這筆掃描紀錄', scanCloseTitle: '關閉這筆紀錄', historySaved: '掃描與報告已儲存為 JSON', noMeta: '尚未讀取檔案資訊', noImage: '尚未上傳影像', waitingUpload: '等待上傳', readyToUpload: '請上傳檔案開始分析', bboxEdit: '編輯 BBox', bboxAdd: '新增 BBox', bboxDelete: '刪除 BBox', bboxEditGuide: '開啟 BBox 編輯後，可拖拉方框、拖曳角點調整大小，也可新增或刪除 BBox。', bboxEditOn: 'BBox 編輯模式已開啟', bboxEditOff: 'BBox 編輯模式已關閉', bboxUpdated: 'BBox 已更新', bboxAdded: '已新增 BBox', bboxDeleted: '已刪除 BBox', bboxSelectDelete: '請先點選要刪除的 BBox', bboxLabelUpdated: '病徵名稱已更新', reportPhotoTools: '報告照片', reportPhotoSize: '照片大小', reportAddPhoto: '新增照片', reportDeletePhoto: '刪除照片', reportPhotoHint: '點選右側報告中的照片後，可手動調整大小。', reportExtraPhotosSection: '附加照片', reportPhotoAdded: '已新增報告照片', reportPhotoDeleted: '已刪除報告照片', reportPhotoSelectFirst: '請先點選要操作的報告照片', reportPhotoSelected: '已選取報告照片', reportPhotoCannotDeleteAll: '至少保留一張報告照片', clearSignature: '清除簽名', uploadSignatureFile: '上傳簽名檔', signatureFileLoaded: '簽名檔已載入', signatureFileInvalid: '請上傳 PNG / JPG / WEBP / SVG 圖片檔', signatureLabel: '醫師簽名', insertPageBreak: '插入換頁', pageBreakLabel: '換頁', pageBreakInserted: '已插入換頁符號'
  },
  en: {
    searchPlaceholder: 'Search patient ID...', serviceNormal: 'AI Service Online', todayScan: 'Today Files', abnormalDetected: 'Abnormal Findings',
    needsReview: 'Review Labels', avgConfidence: 'Avg Confidence', filesUnit: 'files', patientInfo: 'Patient Information', age: 'Age', birthDate: 'Date of Birth',
    modality: 'Image Type', resolution: 'Resolution', attendingDoctor: 'Attending Doctor', source: 'Referral Source', scanHistory: 'Scan History', records: 'records',
    studyTitle: 'Posterior-Anterior X-ray (PA)', reviewNeeded: 'Waiting Upload', brightness: 'Brightness', contrast: 'Contrast', uploadDicom: 'Upload File',
    rerun: 'Re-analyze', dicomHint: 'Supports PNG / JPG / JPEG; upload an image to call the backend YOLO model', aiResult: 'AI Analysis Result',
    abnormalScore: 'highest confidence', highRisk: 'high-confidence', reviewNotice: 'review notice', detectedAbnormalities: 'Detected Abnormalities', modelEvidence: 'Model Evidence',
    evidence1: 'Original image and AI detection boxes', evidence2: 'Backend model detection regions', performance: 'Performance', radiologyImpression: 'Radiology Impression',
    confirmReport: 'Confirm Report', edit: 'Edit', settings: 'Settings', interfaceLanguage: 'Interface Language', notifications: 'Notifications', loggedOut: 'Logged out of LYCAD',
    generateReport: 'Generate Report', editReport: 'Edit Report', reportCenter: 'AI Predicted Findings Report', saveReport: 'Save', downloadReport: 'Download PDF', printReport: 'Print', reportEditor: 'Report Editor', reportEditorHint: 'The system automatically creates an A4 report from the uploaded image and detected findings. Physicians can edit, save, download, and print it.', reportTitleLabel: 'Report Title', reportExamLabel: 'Exam Name', reportSummaryLabel: 'Summary', reportFindingsLabel: 'AI Findings', reportImpressionLabel: 'Radiology Impression', reportRecommendationLabel: 'Recommendation', reportDoctorLabel: 'Signed By', reportNoteLabel: 'Note', regenerateReport: 'Regenerate', refreshPreview: 'Refresh Preview', previewUpdated: 'Preview updated', previewUpdating: 'Updating...', previewUpdateFailed: 'Preview update failed. Please try again', patientNameLabel: 'Patient Name', patientIdLabel: 'Patient ID', sexLabel: 'Sex', ageLabel: 'Age', studyDateLabel: 'Study Date', modalityLabel: 'Modality', resolutionLabel: 'Resolution', doctorLabel: 'Attending Doctor', aiSummary: 'AI Summary', detectedCountLabel: 'Detected Findings', riskLevelLabel: 'Confidence Band', reportSummarySection: 'Report Summary', reportFindingsSection: 'AI Findings', reportAnnotatedImageSection: 'Annotated Image', reportZoomSection: 'Zoomed Symptom Crops', reportImpressionSection: 'Impression', reportRecommendationSection: 'Recommendation', reportNoteSection: 'Note', reportGeneratedAt: 'Generated At', reportSignedBy: 'Signed By', reportSaved: 'Report saved as JSON. Reopen it from Scan History to edit again', reportDownloaded: 'Report downloaded', reportPrinted: 'Print window opened', reportGenerated: 'AI report generated', reportGeneratedButton: 'Report Generated', reportAlreadyGenerated: 'This file already has a generated report. Please use Edit Report afterwards.', generateOnceFirst: 'Generate the report once first, then use Edit Report afterwards.', riskHigh: 'High Confidence', riskMedium: 'Moderate Confidence', riskLow: 'Low Confidence',
    loggedOutDesc: 'This is a demo logout screen. Return to continue using the system.', backToSystem: 'Back to System', unknownPatient: 'Not Uploaded', notProvided: '--', dicomFile: 'Uploaded File',
    reviewing: 'Reviewing', completed: 'Completed', attention: 'Attention', high: 'High Risk', demoNotice: 'This is a front-end demo analysis, not a formal medical diagnosis.',
    uploadedOk: 'Image loaded and added to this session', unsupportedCompressed: 'This DICOM is compressed, so the front-end uses the prepared converted preview. PNG files are shown directly.', reportConfirmed: 'Report draft updated', editMode: 'Edit mode enabled',
    uploadFirst: 'Please upload a file first', noScanHistory: 'No upload history yet', noAnalysisTitle: 'Not analyzed yet', noAnalysisHint: 'Bounding boxes and candidate classes are returned after uploading a supported image.',
    noMeta: 'No file information has been read yet', noImage: 'No image uploaded', waitingUpload: 'Waiting for upload', readyToUpload: 'Upload a file to start analysis', bboxEdit: 'Edit BBox', bboxAdd: 'Add BBox', bboxDelete: 'Delete BBox', bboxEditGuide: 'Turn on BBox edit mode to drag boxes, resize them from the corner handles, and add or delete BBoxes.', bboxEditOn: 'BBox edit mode enabled', bboxEditOff: 'BBox edit mode disabled', bboxUpdated: 'BBox updated', bboxAdded: 'BBox added', bboxDeleted: 'BBox deleted', bboxSelectDelete: 'Select a BBox to delete first', bboxLabelUpdated: 'Disease label updated', reportPhotoTools: 'Report Photos', reportPhotoSize: 'Photo Size', reportAddPhoto: 'Add Photo', reportDeletePhoto: 'Delete Photo', reportPhotoHint: 'Click a photo in the report preview to resize it.', reportExtraPhotosSection: 'Additional Photos', reportPhotoAdded: 'Report photo added', reportPhotoDeleted: 'Report photo removed', reportPhotoSelectFirst: 'Select a report photo first', reportPhotoSelected: 'Report photo selected', reportPhotoCannotDeleteAll: 'Keep at least one report photo', clearSignature: 'Clear Signature', uploadSignatureFile: 'Upload Signature', signatureFileLoaded: 'Signature image loaded', signatureFileInvalid: 'Please upload a PNG / JPG / WEBP / SVG image', signatureLabel: 'Physician Signature', insertPageBreak: 'Insert Page Break', pageBreakLabel: 'Page Break', pageBreakInserted: 'Page break inserted'
  }
};

const state = {
  lang: localStorage.getItem('lycad-lang') || 'zh',
  theme: localStorage.getItem('lycad-theme') || 'dark',
  doctor: localStorage.getItem('lycad-doctor') || '未設定醫師',
  zoom: 1,
  viewerHidden: new Set(),
  viewerFocus: -1,
  viewerSource: null,
  hasAnalysis: false,
  analysis: structuredClone(EMPTY_ANALYSIS),
  scanHistory: [],
  activeScanKey: '',
  searchQuery: '',
  reportDraft: null,
  reportGeneratedSourceKey: '',
  bboxEditMode: false,
  selectedBBoxIndex: -1,
  bboxDrag: null,
  notificationRead: localStorage.getItem('lycad-notification-read') === '1'
};

const $ = (id) => document.getElementById(id);
const t = (key) => I18N[state.lang][key] || key;
const label = (det) => state.lang === 'en' ? det.labelEn : det.labelZh;
const side = (det) => state.lang === 'en' ? det.sideEn : det.sideZh;
const note = (det) => state.lang === 'en' ? det.noteEn : det.noteZh;

const DISEASE_OPTIONS = [
  { zh: '未分類標註', en: 'Unclassified annotation' },
  { zh: '主動脈擴大', en: 'Aortic enlargement' },
  { zh: '肺不張', en: 'Atelectasis' },
  { zh: '鈣化', en: 'Calcification' },
  { zh: '心臟肥大', en: 'Cardiomegaly' },
  { zh: '實變', en: 'Consolidation' },
  { zh: '間質性肺病', en: 'ILD' },
  { zh: '浸潤', en: 'Infiltration' },
  { zh: '肺部陰影', en: 'Lung Opacity' },
  { zh: '結節/腫塊', en: 'Nodule/Mass' },
  { zh: '其他病灶', en: 'Other lesion' },
  { zh: '肋膜積液', en: 'Pleural effusion' },
  { zh: '肋膜增厚', en: 'Pleural thickening' },
  { zh: '氣胸', en: 'Pneumothorax' },
  { zh: '肺纖維化', en: 'Pulmonary fibrosis' }
];

function getDiseaseOptionByEn(en) {
  return DISEASE_OPTIONS.find(item => item.en === en) || DISEASE_OPTIONS.find(item => item.zh === en) || DISEASE_OPTIONS[0];
}

function createDiseaseSelect(det, idx) {
  const current = getDiseaseOptionByEn(det.labelEn || det.labelZh);
  const options = DISEASE_OPTIONS.map(item => {
    const selected = item.en === current.en ? 'selected' : '';
    const text = state.lang === 'en' ? item.en : item.zh;
    return `<option value="${escapeHtml(item.en)}" ${selected}>${escapeHtml(text)}</option>`;
  }).join('');
  return `<select class="bbox-label-select" data-index="${idx}" title="${state.lang === 'en' ? 'Select disease label' : '選擇病徵名稱'}">${options}</select>`;
}

function updateBBoxDiseaseLabel(index, enLabel) {
  const det = state.analysis.detections[index];
  const option = getDiseaseOptionByEn(enLabel);
  if (!det || !option) return;
  if (det.labelEn === option.en) return;
  markHumanEdited(det);
  det.labelZh = option.zh;
  det.labelEn = option.en;
  det.noteZh = `此 BBox 已由醫師標記為「${option.zh}」，請搭配影像與臨床資料確認。`;
  det.noteEn = `This BBox was marked as ${option.en} by the physician and should be verified with image and clinical context.`;
  state.selectedBBoxIndex = index;
  syncDetectionDerivedData();
  renderStats();
  renderBBoxes();
  renderRightPanel();
  if (state.reportDraft) renderReportPreview();
  upsertCurrentScanRecord();
  updateBBoxEditUI();
  showToast(t('bboxLabelUpdated'));
}


function init() {
  document.body.classList.toggle('light', state.theme === 'light');
  initSidebarState();
  $('languageSelect').value = state.lang;
  setupEvents();
  setupSignaturePad();
  applyLanguage();
  renderAll();
}

function onIfExists(id, eventName, handler) {
  const el = $(id);
  if (el) el.addEventListener(eventName, handler);
}

function setupEvents() {
  const sidebarToggle = $('sidebarToggle');
  const sidebarRestoreBtn = $('sidebarRestoreBtn');
  if (sidebarToggle) sidebarToggle.addEventListener('click', () => setSidebarCollapsed(true));
  if (sidebarRestoreBtn) sidebarRestoreBtn.addEventListener('click', () => setSidebarCollapsed(false));
  $('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('lycad-theme', state.theme);
    document.body.classList.toggle('light', state.theme === 'light');
  });
  $('settingsBtn').addEventListener('click', () => openModal('settingsModal'));
  $('notificationBtn').addEventListener('click', () => {
    markNotificationsRead();
    openModal('notificationModal');
  });
  document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => closeModal(btn.dataset.close)));
  $('languageSelect').addEventListener('change', (e) => {
    state.lang = e.target.value;
    localStorage.setItem('lycad-lang', state.lang);
    applyLanguage();
    renderAll();
  });
  const searchInput = $('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', handlePatientIdSearch);
    searchInput.addEventListener('keydown', handlePatientIdSearchKeydown);
    searchInput.addEventListener('focus', renderSearchSuggestions);
  }
  document.addEventListener('click', handleSearchOutsideClick);
  $('doctorProfileBtn').addEventListener('click', editDoctorName);
  $('logoutBtn').addEventListener('click', () => $('logoutScreen').classList.add('show'));
  $('loginAgainBtn').addEventListener('click', () => $('logoutScreen').classList.remove('show'));
  $('confirmReport').addEventListener('click', generateReportOnce);
  $('editReport').addEventListener('click', openExistingReportForEdit);
  $('reportSaveBtn').addEventListener('click', saveReportDraft);
  $('reportDownloadBtn').addEventListener('click', downloadReportFile);
  $('reportPrintBtn').addEventListener('click', printReportView);
  onIfExists('clearSignatureBtn', 'click', () => { clearSignaturePad(true); showToast(t('clearSignature')); });
  onIfExists('uploadSignatureBtn', 'click', () => $('signatureFileInput')?.click());
  onIfExists('signatureFileInput', 'change', handleSignatureFileUpload);
  wireReportPhotoControls();
  onIfExists('reportAddPhotoBtn', 'click', () => $('reportExtraPhotoInput').click());
  onIfExists('reportExtraPhotoInput', 'change', handleReportExtraPhotoUpload);
  onIfExists('reportDeletePhotoBtn', 'click', deleteSelectedReportPhoto);
  onIfExists('reportRefreshFindingsBtn', 'click', () => {
    if (!state.reportDraft || !window.confirm(t('refreshFindingsConfirm'))) return;
    state.reportDraft.annotationsChanged = false;
    const fresh = createReportDraft(true);
    state.reportDraft.summary = fresh.summary;
    state.reportDraft.findings = fresh.findings;
    state.reportDraft.riskLevel = fresh.riskLevel;
    $('reportSummaryInput').value = fresh.summary;
    $('reportFindingsInput').value = fresh.findings;
    renderReportPreview();
    upsertCurrentScanRecord();
  });
  ['reportTitleInput','reportExamInput','reportSummaryInput','reportFindingsInput','reportImpressionInput','reportRecommendationInput','reportDoctorInput','reportNoteInput'].forEach(id => { $(id).addEventListener('input', async () => { syncReportDraftFromEditor(); await renderReportPreview(); }); });
  $('rerunBtn').addEventListener('click', rerunAnalysis);
  onIfExists('bboxEditToggle', 'click', toggleBBoxEditMode);
  onIfExists('bboxAddBtn', 'click', addManualBBox);
  onIfExists('bboxDeleteBtn', 'click', deleteSelectedBBox);
  onIfExists('imageInput', 'change', handleDicomUpload);
  $('brightnessRange').addEventListener('input', updateImageFilter);
  $('contrastRange').addEventListener('input', updateImageFilter);
  $('zoomIn').addEventListener('click', () => setZoom(state.zoom + 0.1));
  $('zoomOut').addEventListener('click', () => setZoom(state.zoom - 0.1));
  setupAdvancedViewer();
  $('bboxLayer').addEventListener('mousedown', startBBoxPointerAction);
  document.addEventListener('mousemove', handleBBoxPointerMove);
  document.addEventListener('mouseup', endBBoxPointerAction);
  document.addEventListener('click', reportPreviewButtonFallbackHandler);

}



async function refreshReportPreviewFromButton(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const btn = $('reportPreviewBtn');
  const preview = $('reportPreview');

  if (!state.hasAnalysis) {
    showToast(t('uploadFirst'));
    return;
  }

  try {
    if (btn) {
      btn.disabled = true;
      btn.classList.add('loading');
      btn.dataset.originalText = btn.textContent;
      btn.textContent = t('previewUpdating');
    }

    if (!state.reportDraft) {
      state.reportDraft = createReportDraft(false) || createReportDraft(true);
    }

    syncReportDraftFromEditor();
    await renderReportPreview();
    flashReportPreviewUpdated();
    showToast(t('previewUpdated'));
  } catch (err) {
    console.error('refresh preview failed', err);
    showToast(t('previewUpdateFailed'));
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('loading');
      btn.textContent = t('refreshPreview');
    }
    if (preview) preview.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }
}

function flashReportPreviewUpdated() {
  const preview = $('reportPreview');
  if (!preview) return;
  preview.classList.remove('preview-updated');
  void preview.offsetWidth;
  preview.classList.add('preview-updated');
  setTimeout(() => preview.classList.remove('preview-updated'), 1000);
}


function reportPreviewButtonFallbackHandler(event) {
  const btn = event.target.closest('#reportPreviewBtn');
  if (!btn || btn.dataset.previewFallbackHandled === '1') return;
  btn.dataset.previewFallbackHandled = '1';
  setTimeout(() => { btn.dataset.previewFallbackHandled = '0'; }, 300);
  refreshReportPreviewFromButton(event);
}

function reportFallbackClickHandler(event) {
  const btn = event.target.closest('#confirmReport, #editReport');
  if (!btn || btn.disabled || btn.dataset.reportFallbackHandled === '1') return;
  btn.dataset.reportFallbackHandled = '1';
  setTimeout(() => { btn.dataset.reportFallbackHandled = '0'; }, 200);
  if (btn.id === 'confirmReport') generateReportOnce();
  else openExistingReportForEdit();
}

function setSidebarCollapsed(collapsed) {
  document.body.classList.toggle('sidebar-collapsed', collapsed);
  localStorage.setItem('lycad-sidebar-collapsed', collapsed ? '1' : '0');
  setTimeout(() => {
    updateImageFilter();
    if (state.reportDraft) renderReportPreview();
  }, 180);
  showToast(collapsed
    ? (state.lang === 'en' ? 'Left patient panel collapsed.' : '左側患者欄已收起，中間視窗已放大。')
    : (state.lang === 'en' ? 'Left patient panel expanded.' : '左側患者欄已展開。'));
}

function initSidebarState() {
  const collapsed = localStorage.getItem('lycad-sidebar-collapsed') === '1';
  document.body.classList.toggle('sidebar-collapsed', collapsed);
}


function markNotificationsRead() {
  state.notificationRead = true;
  localStorage.setItem('lycad-notification-read', '1');
  updateNotificationDot();
}

function updateNotificationDot() {
  const dot = $('noticeDot') || document.querySelector('.notice-dot');
  if (!dot) return;
  dot.classList.toggle('hidden', !!state.notificationRead);
}

function applyLanguage() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder = t(el.dataset.i18nPlaceholder));
  $('notificationText').textContent = state.hasAnalysis
    ? (state.lang === 'en' ? 'Backend image inference is complete.' : '影像已完成後端推論。')
    : (state.lang === 'en' ? 'No file has been uploaded yet.' : '尚未上傳檔案。');
  updateReportActionButtons();
}


function renderAll() {
  renderDoctor();
  renderStats();
  renderPatient();
  renderScanHistory();
  renderImage();
  renderRightPanel();
  renderSearchSuggestions();
  applyLanguage();
  if (state.reportDraft) {
    populateReportEditor();
    renderReportPreview();
  }
  updateBBoxEditUI();
  updateZoomStageState();
}


function renderDoctor() {
  $('doctorProfileBtn').textContent = state.doctor;
  $('doctorBadge').textContent = state.doctor.trim().charAt(0) || '林';
  $('attendingDoctor').textContent = state.doctor;
}

function isHumanAnnotation(det) { return det.sourceType === 'manual' || det.sourceType === 'manual-edited'; }
function markHumanEdited(det) {
  if (!isHumanAnnotation(det)) {
    det.originalAi = { labelEn: det.labelEn, score: det.score, bbox: { ...det.bbox } };
    det.sourceType = 'manual-edited';
  }
  det.score = null;
  det.severity = 'review';
  det.sideZh = '人工標註區域'; det.sideEn = 'Human-annotated region';
  det.noteZh = '此區域已由使用者調整，非原始 AI 預測，需專業確認。';
  det.noteEn = 'Human-edited region, not an original AI prediction; professional review required.';
}
function annotationScore(det) { return isHumanAnnotation(det) ? t('manualAnnotation') : `${det.score}%`; }
function aiDetections(dets) { return dets.filter(d => !isHumanAnnotation(d) && d.score != null && Number.isFinite(Number(d.score))); }
function refreshDetectionStats(analysis = state.analysis) {
  if (!analysis) return { abnormalCount: '--', attentionCount: '--', avgConfidence: '--' };
  const dets = Array.isArray(analysis.detections) ? analysis.detections : [];
  if (!analysis.stats) analysis.stats = {};

  // 「異常偵測」代表目前影像上實際偵測到的 bbox / 病徵數量，不能只算成 1 筆檔案。
  analysis.stats.abnormalCount = dets.length;
  // 「需複查標註」代表需要醫師確認的標註數，目前每個 AI / 手動 bbox 都需要複查。
  analysis.stats.attentionCount = dets.length;
  // 原 UI 的異常分數使用最高信心分數；保留此顯示邏輯避免掃描歷史與右側異常分數不一致。
  const ai = aiDetections(dets);
  analysis.stats.avgConfidence = ai.length ? Math.max(...ai.map(d => Number(d.score))) : '--';
  return analysis.stats;
}

function renderStats() {
  const s = state.hasAnalysis ? refreshDetectionStats(state.analysis) : state.analysis.stats;
  $('statScans').textContent = (state.scanHistory && state.scanHistory.length) ? state.scanHistory.length : s.todayScans;
  $('statAbnormal').textContent = s.abnormalCount;
  $('statAttention').textContent = s.attentionCount;
  $('statConf').textContent = s.avgConfidence;
}

function renderPatient() {
  const m = state.analysis.metadata;
  if (!state.hasAnalysis) {
    $('patientName').textContent = t('unknownPatient');
    $('patientId').textContent = '--';
    $('patientSex').textContent = '--';
    $('patientAge').textContent = '--';
    $('patientBirth').textContent = '--';
    $('patientModality').textContent = '--';
    $('patientResolution').textContent = '--';
    $('referralSource').textContent = t('uploadFirst');
    $('footerDate').textContent = '--';
    $('footerSize').textContent = '--';
    return;
  }
  const ageNum = String(m.age || '').replace(/[^0-9]/g, '') || '--';
  $('patientName').textContent = m.patientName || t('unknownPatient');
  $('patientId').textContent = m.patientId || t('notProvided');
  $('patientSex').textContent = m.sex || '--';
  $('patientAge').textContent = state.lang === 'en' ? `${ageNum} years` : `${ageNum} 歲`;
  $('patientBirth').textContent = m.birthDate || t('notProvided');
  $('patientModality').textContent = m.modality || '--';
  $('patientResolution').textContent = `${m.rows || '--'} × ${m.columns || '--'}`;
  $('referralSource').textContent = t('dicomFile');
  $('footerDate').textContent = m.patientId || state.analysis.sourceFile;
  $('footerSize').textContent = `${m.rows || '--'}×${m.columns || '--'}`;
}


function stableHash(text) {
  let hash = 0;
  const value = String(text || '');
  for (let i = 0; i < value.length; i++) hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  return Math.abs(hash).toString(36);
}

function scanIdentity(analysis) {
  const m = analysis?.metadata || {};
  return [
    analysis?.uploadSignature || '',
    analysis?.sourceFile || 'file',
    m.patientId || 'patient',
    m.modality || '',
    m.studyDate || '',
    m.rows || '',
    m.columns || ''
  ].join('|').toLowerCase();
}

function makeScanKey(analysis) {
  return `scan-${stableHash(scanIdentity(analysis))}`;
}

function findExistingScanRecord(analysis) {
  const identity = scanIdentity(analysis);
  return (state.scanHistory || []).find(record => {
    const recAnalysis = record?.analysis || {};
    if (recAnalysis.uploadSignature && analysis.uploadSignature && recAnalysis.uploadSignature === analysis.uploadSignature) return true;
    return scanIdentity(recAnalysis) === identity;
  }) || null;
}

function scanDisplayTitle(record) {
  const analysis = record?.analysis || {};
  const m = analysis.metadata || {};
  const modality = m.modality || '--';
  if (state.lang === 'en') return `${modality} Chest X-ray (PA)`;
  return `${modality} 後前位 X光（PA）`;
}

function scanDisplayTime(record) {
  const source = record?.createdAt || record?.analysis?.metadata?.studyDate || new Date().toISOString();
  const d = new Date(source);
  if (Number.isNaN(d.getTime())) return String(source).slice(0, 16);
  return `${d.toISOString().slice(0, 10)} ${d.toTimeString().slice(0, 5)}`;
}

function persistScanHistory() { /* Session-only history: patient images and metadata are not persisted. */ }

function currentScanRecord() {
  if (!state.hasAnalysis) return null;
  const key = state.activeScanKey || state.analysis.scanKey || makeScanKey(state.analysis);
  state.activeScanKey = key;
  state.analysis.scanKey = key;
  return {
    scanKey: key,
    createdAt: state.scanHistory.find(item => item.scanKey === key)?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    reportGeneratedSourceKey: state.reportGeneratedSourceKey || '',
    analysis: structuredClone(state.analysis),
    reportDraft: state.reportGeneratedSourceKey && state.reportDraft ? structuredClone(state.reportDraft) : null
  };
}

function upsertCurrentScanRecord() {
  const record = currentScanRecord();
  if (!record) return;
  const idx = state.scanHistory.findIndex(item => item.scanKey === record.scanKey);
  if (idx >= 0) state.scanHistory[idx] = { ...state.scanHistory[idx], ...record };
  else state.scanHistory.unshift(record);
  state.scanHistory.sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
  state.scanHistory = state.scanHistory.slice(0, 30);
  persistScanHistory();
}

function loadScanRecord(scanKey) {
  const record = state.scanHistory.find(item => item.scanKey === scanKey);
  if (!record) return;
  state.activeScanKey = record.scanKey;
  state.analysis = structuredClone(record.analysis || EMPTY_ANALYSIS);
  state.analysis.scanKey = record.scanKey;
  state.hasAnalysis = !!record.analysis;
  if (state.hasAnalysis) refreshDetectionStats(state.analysis);
  state.reportGeneratedSourceKey = record.reportGeneratedSourceKey || '';
  state.reportDraft = state.reportGeneratedSourceKey && record.reportDraft ? structuredClone(record.reportDraft) : null;
  state.bboxEditMode = false;
  state.selectedBBoxIndex = -1;
  state.bboxDrag = null;
  reportImageCache = { src: '', image: null, promise: null };
  
  renderAll();
  showToast(t('historyLoaded'));
}


function removeScanRecord(scanKey) {
  const idx = state.scanHistory.findIndex(item => item.scanKey === scanKey);
  if (idx < 0) return;

  const wasActive = state.activeScanKey === scanKey;
  state.scanHistory.splice(idx, 1);
  try {
    localStorage.removeItem(`lycad-report-json-${scanKey}`);
  } catch (err) {
    console.warn('remove saved report failed', err);
  }

  if (wasActive) {
    const nextRecord = state.scanHistory[idx] || state.scanHistory[idx - 1] || state.scanHistory[0];
    if (nextRecord) {
      state.activeScanKey = nextRecord.scanKey;
      persistScanHistory();
      loadScanRecord(nextRecord.scanKey);
    } else {
      state.activeScanKey = '';
      state.hasAnalysis = false;
      state.analysis = structuredClone(EMPTY_ANALYSIS);
      state.reportDraft = null;
      state.reportGeneratedSourceKey = '';
      state.bboxEditMode = false;
      state.selectedBBoxIndex = -1;
      reportImageCache = { src: '', image: null, promise: null };
      persistScanHistory();
      renderAll();
    }
  } else {
    persistScanHistory();
    renderScanHistory();
    renderStats();
  }

  showToast(t('scanRemoved'));
}



function getRecordPatientId(record) {
  return String(record?.analysis?.metadata?.patientId || '').trim();
}

function getRecordSearchText(record) {
  return getRecordPatientId(record).toLowerCase();
}

function getSearchQuery() {
  return String(state.searchQuery || '').trim().toLowerCase();
}

function getSearchMatches() {
  const records = state.scanHistory || [];
  const query = getSearchQuery();
  if (!query) return records;
  return records.filter(record => getRecordSearchText(record).includes(query));
}

function getSearchPrefixMatches(limit = 6) {
  const records = state.scanHistory || [];
  const query = getSearchQuery();
  if (!query) return [];
  const prefix = records.filter(record => getRecordSearchText(record).startsWith(query));
  const contains = records.filter(record => !getRecordSearchText(record).startsWith(query) && getRecordSearchText(record).includes(query));
  return [...prefix, ...contains].slice(0, limit);
}

function handlePatientIdSearch(event) {
  state.searchQuery = String(event.target.value || '').trim();
  renderScanHistory();
  renderSearchSuggestions();
}

function handlePatientIdSearchKeydown(event) {
  if (event.key !== 'Enter') return;
  const matches = getSearchPrefixMatches(1);
  if (matches.length) {
    event.preventDefault();
    loadScanRecord(matches[0].scanKey);
    hideSearchSuggestions();
  }
}

function handleSearchOutsideClick(event) {
  const box = event.target.closest?.('.search-box');
  if (!box) hideSearchSuggestions();
}

function hideSearchSuggestions() {
  const panel = $('searchSuggestions');
  if (!panel) return;
  panel.classList.remove('show');
  panel.innerHTML = '';
}

function renderSearchSuggestions() {
  const panel = $('searchSuggestions');
  if (!panel) return;
  const query = getSearchQuery();
  if (!query) {
    hideSearchSuggestions();
    return;
  }
  const matches = getSearchPrefixMatches(6);
  if (!matches.length) {
    panel.innerHTML = `<div class="search-suggestion-empty">${escapeHtml(t('searchNoSuggestion'))}</div>`;
    panel.classList.add('show');
    return;
  }
  panel.innerHTML = `
    <div class="search-suggestion-title">${escapeHtml(t('searchSuggestionsTitle'))}</div>
    ${matches.map(record => {
      const id = getRecordPatientId(record) || '--';
      const title = scanDisplayTitle(record);
      const time = scanDisplayTime(record);
      return `<div class="search-suggestion-item" role="option" data-scan-key="${escapeHtml(record.scanKey)}">
        <strong>${escapeHtml(id)}</strong>
        <span>${escapeHtml(title)}</span>
        <em>${escapeHtml(time)}</em>
      </div>`;
    }).join('')}`;
  panel.classList.add('show');
  panel.querySelectorAll('[data-scan-key]').forEach(item => {
    item.addEventListener('mousedown', (event) => {
      event.preventDefault();
      const record = (state.scanHistory || []).find(row => row.scanKey === item.dataset.scanKey);
      if (record) {
        const input = $('searchInput');
        if (input) input.value = getRecordPatientId(record);
        state.searchQuery = getRecordPatientId(record);
        loadScanRecord(record.scanKey);
        renderScanHistory();
        hideSearchSuggestions();
      }
    });
  });
}


function renderScanHistory() {
  const list = $('scanList');
  list.innerHTML = '';
  const records = state.scanHistory || [];
  const query = getSearchQuery();
  const hasSearch = !!query;
  const matchKeys = new Set(getSearchMatches().map(record => record.scanKey));
  $('historyCount').textContent = records.length;

  if (!records.length) {
    list.innerHTML = `
      <article class="scan-item empty-history">
        <div class="scan-score">--</div>
        <div class="scan-main">
          <h4>${t('noScanHistory')}</h4>
          <time>--</time>
          <span class="status muted">${t('waitingUpload')}</span>
          <p>${t('noAnalysisHint')}</p>
        </div>
      </article>`;
    return;
  }

  list.innerHTML = records.map(record => {
    const analysis = record.analysis || {};
    const score = analysis.stats?.avgConfidence ?? '--';
    const active = record.scanKey === state.activeScanKey ? 'active' : '';
    const searchState = hasSearch ? (matchKeys.has(record.scanKey) ? 'search-match' : 'search-unmatched') : '';
    const generated = !!record.reportGeneratedSourceKey;
    const status = generated
      ? (state.lang === 'en' ? 'Saved' : '已儲存')
      : (state.lang === 'en' ? 'Reviewing' : '需確認');
    const desc = state.lang === 'en'
      ? 'Click to reopen this scan and edit its report'
      : '點擊可重新開啟此檔案並修改報告';
    const title = scanDisplayTitle(record);
    return `
      <article class="scan-item ${active} ${searchState}" data-scan-key="${escapeHtml(record.scanKey)}">
        <button class="scan-close" type="button" data-scan-close="${escapeHtml(record.scanKey)}" title="${escapeHtml(t('scanCloseTitle'))}" aria-label="${escapeHtml(t('scanCloseTitle'))}">×</button>
        <button class="scan-open" type="button" data-scan-open="${escapeHtml(record.scanKey)}">
          <div class="scan-score">${escapeHtml(String(score))}</div>
          <div class="scan-main">
            <h4 class="${title.length > 18 ? 'long-title' : ''}">${escapeHtml(title)}</h4>
            <time>${escapeHtml(scanDisplayTime(record))}</time>
            <span class="patient-id-line">${escapeHtml(getRecordPatientId(record) || '--')}</span>
            <span class="status">${escapeHtml(status)}</span>
            <p>${escapeHtml(desc)}</p>
          </div>
        </button>
      </article>`;
  }).join('');

  list.querySelectorAll('[data-scan-open]').forEach(item => {
    item.addEventListener('click', () => loadScanRecord(item.dataset.scanOpen));
  });
  list.querySelectorAll('[data-scan-close]').forEach(item => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      removeScanRecord(item.dataset.scanClose);
    });
  });
}


function renderImage() {
  const stage = $('xrayStage');
  const img = $('xrayImage');
  const layer = $('bboxLayer');
  if (!state.hasAnalysis) {
    state.bboxEditMode = false;
    state.selectedBBoxIndex = -1;
    stage.classList.add('empty-state');
    stage.classList.remove('has-analysis');
    state.viewerSource = null;
    resetViewerSelection();
    state.zoom = 1;
    img.removeAttribute('src');
    img.style.display = 'none';
    layer.innerHTML = '';
    $('footerView').textContent = t('noImage');
    updateImageFilter();
    updateZoomStageState();
    return;
  }

  stage.classList.remove('empty-state');
  stage.classList.add('has-analysis');
  img.style.display = 'block';
  const nextSrc = state.analysis.imageSrc || '';
  if (state.viewerSource !== state.analysis.scanKey || img.getAttribute('src') !== nextSrc) {
    state.viewerSource = state.analysis.scanKey;
    resetViewerSelection();
    state.zoom = 1;
    stage.scrollLeft = stage.scrollTop = 0;
  }
  if (img.getAttribute('src') !== nextSrc) img.src = nextSrc;
  $('footerView').textContent = 'Image View';
  renderBBoxes();
  updateImageFilter();
  updateZoomStageState();
}

function renderBBoxes() {
  const layer = $('bboxLayer');
  layer.innerHTML = '';
  if (!state.hasAnalysis) return;
  state.analysis.detections.forEach((det, idx) => {
    if (!state.bboxEditMode && state.viewerHidden.has(viewerKey(det, idx))) return;
    const box = document.createElement('div');
    box.className = `bbox ${isHumanAnnotation(det) ? 'human-annotation' : ''} ${severityClass(det)} ${state.bboxEditMode ? 'editable' : ''} ${state.selectedBBoxIndex === idx ? 'selected' : ''} ${state.viewerFocus === idx ? 'viewer-focused' : ''}`;
    box.dataset.index = idx;
    box.style.left = `${det.bbox.x}%`;
    box.style.top = `${det.bbox.y}%`;
    box.style.width = `${det.bbox.w}%`;
    box.style.height = `${det.bbox.h}%`;
    const tagContent = state.bboxEditMode && state.selectedBBoxIndex === idx ? createDiseaseSelect(det, idx) : escapeHtml(label(det));
    box.innerHTML = `<div class="tag viewer-tag">${tagContent}<span class="viewer-tag-score">${escapeHtml(annotationScore(det))}</span></div>`;
    if (state.bboxEditMode) {
      ['nw','ne','sw','se'].forEach(handleType => {
        const handle = document.createElement('i');
        handle.className = `bbox-handle ${handleType}`;
        handle.dataset.handle = handleType;
        box.appendChild(handle);
      });
    }
    layer.appendChild(box);
    const select = box.querySelector('.bbox-label-select');
    if (select) {
      select.addEventListener('mousedown', e => e.stopPropagation());
      select.addEventListener('click', e => e.stopPropagation());
      select.addEventListener('change', e => updateBBoxDiseaseLabel(Number(e.target.dataset.index), e.target.value));
    }
  });
  layoutViewerLabels();
}

function renderRightPanel() {
  const detections = state.analysis.detections || [];
  const list = $('abnormalList');
  if (!state.hasAnalysis) {
    $('scoreNumber').textContent = '--';
    $('scoreBar').style.width = '0%';
    $('highCount').textContent = '0';
    $('reviewCount').textContent = '0';
    list.innerHTML = `
      <article class="ab-card empty-abnormal">
        <div class="ab-top"><h3>${t('noAnalysisTitle')}</h3><span class="percent">--</span></div>
        <div class="ab-side">${t('readyToUpload')}</div>
        <div class="ab-bar"><i style="width:0%"></i></div>
        <span class="severity">${t('waitingUpload')}</span>
        <p>${t('noAnalysisHint')}</p>
      </article>`;
    $('impressionText').textContent = state.lang === 'en' ? state.analysis.impressionEn : state.analysis.impressionZh;
    return;
  }

  if (!detections.length) {
    $('scoreNumber').textContent = 0;
    $('scoreBar').style.width = '0%';
    $('highCount').textContent = '0';
    $('reviewCount').textContent = '0';

    const isBackendError = state.analysis?.backend?.source === 'backend-error';
    list.innerHTML = `
      <article class="ab-card empty-abnormal">
        <div class="ab-top"><h3>${escapeHtml(isBackendError ? t('backendRequiredTitle') : t('noAnalysisTitle'))}</h3><span class="percent">0%</span></div>
        <div class="ab-side">${escapeHtml(isBackendError ? 'FastAPI API' : t('readyToUpload'))}</div>
        <div class="ab-bar"><i style="width:0%"></i></div>
        <span class="severity">${escapeHtml(isBackendError ? t('backendFallback') : t('backendNoFinding'))}</span>
        <p>${escapeHtml(state.lang === 'en' ? state.analysis.impressionEn : state.analysis.impressionZh)}</p>
      </article>`;

    $('impressionText').textContent = state.lang === 'en' ? state.analysis.impressionEn : state.analysis.impressionZh;
    return;
  }

  const ai = aiDetections(detections);
  const maxScore = ai.length ? Math.max(...ai.map(d => d.score)) : 0;
  const high = ai.filter(d => d.score >= 80).length;
  const review = detections.length - high;
  $('scoreNumber').textContent = ai.length ? maxScore : '--';
  $('scoreBar').style.width = `${maxScore}%`;
  $('highCount').textContent = high;
  $('reviewCount').textContent = review;
  list.innerHTML = detections.map((det, idx) => `
    <article class="ab-card ${severityClass(det)}" data-viewer-index="${idx}">
      <div class="ab-top"><h3>${label(det)} <small>${det.labelEn}</small></h3><span class="percent">${annotationScore(det)}</span></div>
      <div class="ab-side">${side(det)}</div>
      <div class="ab-bar"><i style="width:${isHumanAnnotation(det) ? 0 : det.score}%"></i></div>
      <span class="severity">${severityText(det)}</span>
      <p>${note(det)}</p>
      <div class="viewer-card-actions"><button type="button" data-viewer-focus="${idx}">${t('viewerLocate')}</button><button type="button" data-viewer-hide="${idx}">${t('viewerHide')}</button></div>
    </article>`).join('');
  updateViewerCards();
  $('impressionText').textContent = state.lang === 'en' ? state.analysis.impressionEn : state.analysis.impressionZh;
}

function severityClass(det) {
  if (det.score >= 80 || det.severity === 'high') return 'high';
  if (det.severity === 'review') return 'review';
  return 'attention';
}

function severityText(det) {
  if (isHumanAnnotation(det)) return t('manualAnnotation');
  if (det.score >= 80 || det.severity === 'high') return t('high');
  return t('attention');
}

function renderBBoxEditButton() {
  const btn = $('bboxEditBtn');
  if (!btn) return;
  btn.classList.toggle('active-edit', state.bboxEditEnabled);
  btn.textContent = t('bboxEdit') + (state.bboxEditEnabled ? ' ✓' : '');
}

function toggleBBoxEditMode() {
  if (!state.hasAnalysis) return showToast(t('uploadFirst'));
  state.bboxEditEnabled = !state.bboxEditEnabled;
  renderBBoxes();
  renderBBoxEditButton();
  showToast(state.bboxEditEnabled ? t('bboxEditOn') : t('bboxEditOff'));
}

function startBBoxInteraction(event) {
  if (!state.bboxEditEnabled) return;
  event.preventDefault();
  const boxEl = event.currentTarget;
  const handle = event.target.closest('.bbox-handle');
  const idx = Number(boxEl.dataset.index);
  const layerRect = $('bboxLayer').getBoundingClientRect();
  const bbox = state.analysis.detections[idx].bbox;
  state.dragState = {
    idx,
    type: handle ? 'resize' : 'drag',
    startX: event.clientX,
    startY: event.clientY,
    origin: { ...bbox },
    layerRect
  };
  window.addEventListener('pointermove', onBBoxPointerMove);
  window.addEventListener('pointerup', stopBBoxInteraction, { once: true });
}

function onBBoxPointerMove(event) {
  if (!state.dragState) return;
  const { idx, type, startX, startY, origin, layerRect } = state.dragState;
  const dxPct = ((event.clientX - startX) / layerRect.width) * 100;
  const dyPct = ((event.clientY - startY) / layerRect.height) * 100;
  const det = state.analysis.detections[idx];
  if (!det) return;
  if (type === 'drag') {
    det.bbox.x = clamp(origin.x + dxPct, 0, 100 - origin.w);
    det.bbox.y = clamp(origin.y + dyPct, 0, 100 - origin.h);
  } else {
    det.bbox.w = clamp(origin.w + dxPct, 4, 100 - origin.x);
    det.bbox.h = clamp(origin.h + dyPct, 4, 100 - origin.y);
  }
  renderBBoxes();
  if (state.reportDraft && $('reportModal').classList.contains('show')) renderReportPreview();
}

function stopBBoxInteraction() {
  window.removeEventListener('pointermove', onBBoxPointerMove);
  if (state.dragState) showToast(t('bboxMoved'));
  state.dragState = null;
}


function updateBBoxEditUI() {
  const editButton = $('bboxEditToggle');
  if (editButton) { editButton.classList.toggle('active', state.bboxEditMode); editButton.setAttribute('aria-pressed', String(state.bboxEditMode)); editButton.disabled = !state.hasAnalysis; }
  const guide = $('bboxEditGuide');
  if (guide) guide.classList.toggle('show', state.bboxEditMode && state.hasAnalysis);
  const addBtn = $('bboxAddBtn');
  const deleteBtn = $('bboxDeleteBtn');
  if (addBtn) {
    addBtn.disabled = !(state.bboxEditMode && state.hasAnalysis);
  }
  if (deleteBtn) {
    deleteBtn.disabled = !(state.bboxEditMode && state.hasAnalysis && state.selectedBBoxIndex >= 0);
  }
  updateViewerControls();
  updateViewerCards();
}

function toggleBBoxEditMode() {
  if (!state.hasAnalysis) {
    showToast(t('uploadFirst'));
    return;
  }
  state.bboxEditMode = !state.bboxEditMode;
  state.selectedBBoxIndex = state.bboxEditMode ? state.selectedBBoxIndex : -1;
  renderBBoxes();
  updateBBoxEditUI();
  showToast(state.bboxEditMode ? t('bboxEditOn') : t('bboxEditOff'));
}


function syncDetectionDerivedData() {
  const dets = (state.analysis.detections || []).map((det, idx) => ({ ...det, sourceType: det.sourceType || 'auto', detectionId: det.detectionId || `${det.sourceType || 'auto'}-${idx}` }));
  state.analysis.detections = dets;
  refreshDetectionStats(state.analysis);
  if (state.reportDraft) {
    // Preserve user-authored report text. Explicit refresh is available in the editor.
    state.reportDraft.riskLevel = createReportDraft(true).riskLevel;
    state.reportDraft.annotationsChanged = true;
    ensureReportMediaState();
  }
}

function addManualBBox() {
  if (!state.hasAnalysis) {
    showToast(t('uploadFirst'));
    return;
  }
  if (!state.bboxEditMode) {
    state.bboxEditMode = true;
  }
  const dets = state.analysis.detections || (state.analysis.detections = []);
  const offset = (dets.length % 5) * 3;
  const newDet = {
    labelZh: '未分類標註',
    labelEn: 'Unclassified annotation',
    score: null,
    severity: 'review',
    sideZh: '手動新增區域',
    sideEn: 'Manually added region',
    bbox: {
      x: round2(clamp(36 + offset, 2, 78)),
      y: round2(clamp(34 + offset, 2, 78)),
      w: 16,
      h: 14
    },
    noteZh: '此 BBox 由使用者手動新增，非 AI 偵測結果。',
    noteEn: 'Human-added annotation, not an AI detection.',
    sourceType: 'manual',
    detectionId: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  };
  dets.push(newDet);
  state.selectedBBoxIndex = dets.length - 1;
  syncDetectionDerivedData();
  renderAll();
  if (state.reportDraft) { ensureReportMediaState(); if (state.reportDraft.media) state.reportDraft.media.selectedKey = `zoom-${dets.length - 1}`; renderReportPreview(); }
  upsertCurrentScanRecord();
  showToast(t('bboxAdded'));
}

function deleteSelectedBBox() {
  if (!state.hasAnalysis) {
    showToast(t('uploadFirst'));
    return;
  }
  if (state.selectedBBoxIndex < 0 || !state.analysis.detections[state.selectedBBoxIndex]) {
    showToast(t('bboxSelectDelete'));
    return;
  }
  state.viewerHidden.delete(viewerKey(state.analysis.detections[state.selectedBBoxIndex], state.selectedBBoxIndex));
  state.viewerFocus = -1;
  state.analysis.detections.splice(state.selectedBBoxIndex, 1);
  if (state.analysis.detections.length === 0) state.selectedBBoxIndex = -1;
  else state.selectedBBoxIndex = Math.min(state.selectedBBoxIndex, state.analysis.detections.length - 1);
  syncDetectionDerivedData();
  renderAll();
  if (state.reportDraft) { ensureReportMediaState(); renderReportPreview(); }
  upsertCurrentScanRecord();
  showToast(t('bboxDeleted'));
}

function startBBoxPointerAction(event) {
  if (event.button !== 0 || event.ctrlKey || !state.bboxEditMode || !state.hasAnalysis) return;
  if (event.target.closest('.bbox-label-select')) return;
  const boxEl = event.target.closest('.bbox');
  if (!boxEl) return;
  event.preventDefault();
  const idx = Number(boxEl.dataset.index);
  state.selectedBBoxIndex = idx;
  state.viewerFocus = idx;
  updateBBoxEditUI();
  const det = state.analysis.detections[idx];
  const rect = $('bboxLayer').getBoundingClientRect();
  const handle = event.target.dataset.handle || 'move';
  state.bboxDrag = {
    index: idx,
    mode: handle,
    startX: event.clientX,
    startY: event.clientY,
    rectWidth: rect.width,
    rectHeight: rect.height,
    initial: { ...det.bbox }
  };
  renderBBoxes();
}

function handleBBoxPointerMove(event) {
  if (!state.bboxDrag) return;
  event.preventDefault();
  const drag = state.bboxDrag;
  const dx = (event.clientX - drag.startX) / drag.rectWidth * 100;
  const dy = (event.clientY - drag.startY) / drag.rectHeight * 100;
  const b = { ...drag.initial };
  const minSize = 4;

  if (drag.mode === 'move') {
    b.x = clamp(drag.initial.x + dx, 0, 100 - drag.initial.w);
    b.y = clamp(drag.initial.y + dy, 0, 100 - drag.initial.h);
  } else if (drag.mode === 'nw') {
    const newX = clamp(drag.initial.x + dx, 0, drag.initial.x + drag.initial.w - minSize);
    const newY = clamp(drag.initial.y + dy, 0, drag.initial.y + drag.initial.h - minSize);
    b.w = drag.initial.w + (drag.initial.x - newX);
    b.h = drag.initial.h + (drag.initial.y - newY);
    b.x = newX;
    b.y = newY;
  } else if (drag.mode === 'ne') {
    const newY = clamp(drag.initial.y + dy, 0, drag.initial.y + drag.initial.h - minSize);
    const newW = clamp(drag.initial.w + dx, minSize, 100 - drag.initial.x);
    b.h = drag.initial.h + (drag.initial.y - newY);
    b.y = newY;
    b.w = newW;
  } else if (drag.mode === 'sw') {
    const newX = clamp(drag.initial.x + dx, 0, drag.initial.x + drag.initial.w - minSize);
    const newH = clamp(drag.initial.h + dy, minSize, 100 - drag.initial.y);
    b.w = drag.initial.w + (drag.initial.x - newX);
    b.x = newX;
    b.h = newH;
  } else if (drag.mode === 'se') {
    b.w = clamp(drag.initial.w + dx, minSize, 100 - drag.initial.x);
    b.h = clamp(drag.initial.h + dy, minSize, 100 - drag.initial.y);
  }

  if (Math.abs(dx) + Math.abs(dy) > 0.05) {
    markHumanEdited(state.analysis.detections[drag.index]);
    drag.changed = true;
  }
  state.analysis.detections[drag.index].bbox = {
    x: round2(b.x),
    y: round2(b.y),
    w: round2(b.w),
    h: round2(b.h)
  };
  renderBBoxes();
}

function endBBoxPointerAction() {
  if (!state.bboxDrag) return;
  const changed = state.bboxDrag.changed;
  state.bboxDrag = null;
  if (!changed) return;
  syncDetectionDerivedData();
  renderStats(); renderRightPanel(); renderBBoxes();
  if (state.reportDraft) renderReportPreview();
  upsertCurrentScanRecord();
  showToast(t('bboxUpdated'));
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function round2(v) {
  return Math.round(v * 100) / 100;
}

function updateImageFilter() {
  const brightnessValue = Math.max(0, Math.min(100, Number($('brightnessRange').value)));
  const contrastValue = Math.max(0, Math.min(100, Number($('contrastRange').value)));

  // Slider UI uses 0–100; internally map to a useful image filter range.
  // 50 means normal, 0 darker/lower contrast, 100 brighter/higher contrast.
  const b = 0.70 + (brightnessValue / 100) * 0.60;
  const c = 0.70 + (contrastValue / 100) * 0.70;

  $('brightnessValue').textContent = brightnessValue;
  $('contrastValue').textContent = contrastValue;
  $('imageWrap').style.setProperty('--brightness', b.toFixed(2));
  $('imageWrap').style.setProperty('--contrast', c.toFixed(2));
}

// Viewer-only state: no change to normalized BBox coordinates or backend API.
function viewerKey(det, idx) { return det.detectionId || `view-${idx}`; }
function resetViewerSelection() { state.viewerHidden.clear(); state.viewerFocus = -1; }
function updateViewerControls() {
  ['viewerFit','viewerReset','viewerOpacity','zoomIn','zoomOut'].forEach(id => $(id).disabled = !state.hasAnalysis);
  $('viewerFull').disabled = !document.fullscreenEnabled;
  $('viewerFull').setAttribute('aria-pressed', String(!!document.fullscreenElement));
  $('viewerFull').textContent = t(document.fullscreenElement ? 'viewerExitFull' : 'viewerFull');
}
function updateViewerCards() {
  document.querySelectorAll('[data-viewer-index]').forEach(card => {
    const idx = Number(card.dataset.viewerIndex), det = state.analysis.detections[idx];
    if (!det) return;
    const hidden = state.viewerHidden.has(viewerKey(det, idx));
    card.classList.toggle('viewer-card-focused', state.viewerFocus === idx);
    const btn = card.querySelector('[data-viewer-hide]');
    btn.disabled = state.bboxEditMode;
    btn.textContent = t(hidden ? 'viewerShow' : 'viewerHide');
    btn.setAttribute('aria-pressed', String(hidden));
  });
}
function setZoom(value, anchor) {
  if (!state.hasAnalysis || state.bboxDrag) return;
  const stage = $('xrayStage'), wrap = $('imageWrap');
  const sr = stage.getBoundingClientRect(), old = wrap.getBoundingClientRect();
  const x = anchor?.clientX ?? (sr.left + stage.clientWidth / 2);
  const y = anchor?.clientY ?? (sr.top + stage.clientHeight / 2);
  const fx = old.width ? clamp((x - old.left) / old.width, 0, 1) : .5;
  const fy = old.height ? clamp((y - old.top) / old.height, 0, 1) : .5;
  state.zoom = Math.round(clamp(value, .5, 4) * 100) / 100;
  updateZoomStageState();
  const now = wrap.getBoundingClientRect();
  stage.scrollLeft += now.left + fx * now.width - x;
  stage.scrollTop += now.top + fy * now.height - y;
}
function updateZoomStageState() {
  const stage = $('xrayStage'), img = $('xrayImage'), wrap = $('imageWrap'), surface = $('viewerSurface');
  stage.classList.remove('fit-100','zoom-scroll');
  $('zoomText').textContent = `${Math.round(state.zoom * 100)}%`;
  updateViewerControls();
  if (!state.hasAnalysis || !img.naturalWidth || !img.naturalHeight || !stage.clientWidth || !stage.clientHeight) return;
  // Reserve padding and scrollbar space at every scale to keep fit size stable.
  const width = Math.max(1, stage.offsetWidth - 50), height = Math.max(1, stage.offsetHeight - 50);
  const fit = Math.min(width / img.naturalWidth, height / img.naturalHeight);
  const w = Math.max(1, img.naturalWidth * fit * state.zoom);
  const h = Math.max(1, img.naturalHeight * fit * state.zoom);
  wrap.style.width = `${w}px`; wrap.style.height = `${h}px`;
  surface.style.width = `${Math.max(stage.clientWidth, Math.ceil(w + 24))}px`;
  surface.style.height = `${Math.max(stage.clientHeight, Math.ceil(h + 24))}px`;
  layoutViewerLabels();
}
function layoutViewerLabels() {
  const layer = $('bboxLayer');
  if (!layer || !layer.clientWidth || !layer.clientHeight) return;
  const W = layer.clientWidth, H = layer.clientHeight, root = layer.getBoundingClientRect();
  const boxes = [...layer.querySelectorAll('.bbox')].sort((a,b) => Number(b.matches('.selected,.viewer-focused')) - Number(a.matches('.selected,.viewer-focused')));
  const used = [];
  for (const box of boxes) {
    const tag = box.querySelector('.viewer-tag'); if (!tag) continue;
    tag.style.visibility = 'visible'; tag.style.left = '0px'; tag.style.top = '0px';
    tag.style.maxWidth = `${Math.max(1,W)}px`;
    const r = box.getBoundingClientRect(), w = tag.offsetWidth, h = tag.offsetHeight;
    const bx = r.left - root.left + box.clientLeft, by = r.top - root.top + box.clientTop;
    const x = clamp(bx,0,Math.max(0,W-w));
    const candidates = [by-h-4,by+3,by+r.height+4];
    for(let k=1;k<=boxes.length;k++) { candidates.push(by-h-4-k*(h+3),by+3+k*(h+3)); }
    let place = null;
    for (const rawY of candidates) {
      const y=clamp(rawY,0,Math.max(0,H-h));
      if(!used.some(p=>x < p.x+p.w+3 && x+w+3 > p.x && y < p.y+p.h+3 && y+h+3 > p.y)) { place={x,y,w,h}; break; }
    }
    if (!place) { tag.style.visibility='hidden'; continue; }
    used.push(place); tag.style.left=`${place.x-bx}px`; tag.style.top=`${place.y-by}px`;
  }
}
// Ctrl + left-drag scrolls the shared image/BBox surface without editing annotations.
function setupCtrlViewerPan(stage) {
  let pan = null;
  const canPan = () => state.hasAnalysis && !state.bboxDrag &&
    (stage.scrollWidth > stage.clientWidth + 1 || stage.scrollHeight > stage.clientHeight + 1);
  const showGrab = ctrl => stage.classList.toggle('ctrl-pan-ready', !!ctrl && canPan());
  const finish = (event) => {
    if (!pan || (event?.pointerId != null && event.pointerId !== pan.id)) return;
    const id = pan.id;
    pan = null;
    stage.classList.remove('ctrl-panning');
    if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
  };
  // Capture phase runs before the legacy BBox mousedown handler.
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !e.ctrlKey || !canPan() || pan ||
        !e.target.closest('#viewerSurface') || e.target.closest('select,input,button')) return;
    e.preventDefault();
    e.stopPropagation();
    pan = {id:e.pointerId, x:e.clientX, y:e.clientY, left:stage.scrollLeft, top:stage.scrollTop};
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('ctrl-panning');
  }, true);
  stage.addEventListener('pointermove', e => {
    showGrab(e.ctrlKey);
    if (!pan || e.pointerId !== pan.id) return;
    if (!e.ctrlKey || !(e.buttons & 1) || !canPan()) { finish(e); return; }
    e.preventDefault();
    stage.scrollLeft = pan.left - (e.clientX - pan.x);
    stage.scrollTop = pan.top - (e.clientY - pan.y);
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    stage.addEventListener(type, finish);
  }
  stage.addEventListener('dragstart', e => { if (pan || e.ctrlKey) e.preventDefault(); });
  window.addEventListener('keydown', e => { if (e.key === 'Control') showGrab(true); });
  window.addEventListener('keyup', e => {
    if (e.key === 'Control') { finish(); showGrab(false); }
  });
  window.addEventListener('blur', () => { finish(); showGrab(false); });
  // Suppress simultaneous zoom while a pan gesture is active.
  stage.addEventListener('wheel', e => {
    if (pan) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, {capture:true, passive:false});
  for (const id of ['viewerFit','viewerReset','viewerFull']) {
    $(id).addEventListener('click', () => { finish(); showGrab(false); }, true);
  }
}

function setupAdvancedViewer() {
  const stage=$('xrayStage'), img=$('xrayImage');
  setupCtrlViewerPan(stage);
  let frame=0;
  const scheduleLayout=()=>{ if (!frame) frame=requestAnimationFrame(()=>{frame=0;updateZoomStageState();}); };
  img.addEventListener('load',scheduleLayout);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(scheduleLayout).observe(stage);
  window.addEventListener('resize',scheduleLayout);
  $('viewerFit').addEventListener('click',()=>{setZoom(1);stage.scrollLeft=stage.scrollTop=0;});
  $('viewerReset').addEventListener('click',()=>{
    $('brightnessRange').value=50;
    $('contrastRange').value=50;
    $('viewerOpacity').value=$('viewerOpacity').defaultValue;
    $('viewerOpacity').dispatchEvent(new Event('input', {bubbles:true}));
    updateImageFilter();
    setZoom(1);
    stage.scrollLeft=stage.scrollTop=0;
  });
  $('viewerFull').addEventListener('click',async()=>{try{if(document.fullscreenElement) await document.exitFullscreen();else await stage.closest('.viewer-panel').requestFullscreen();}catch(e){showToast(t('viewerFullError'));}});
  document.addEventListener('fullscreenchange',()=>{updateViewerControls();scheduleLayout();});
  $('viewerOpacity').addEventListener('input',()=>{const v=Number($('viewerOpacity').value);stage.style.setProperty('--viewer-fill',v/100);$('viewerOpacityValue').value=`${v}%`;});
  stage.addEventListener('wheel',e=>{if(e.ctrlKey&&state.hasAnalysis){e.preventDefault();setZoom(state.zoom+(e.deltaY<0?.1:-.1),e);}}, {passive:false});
  $('abnormalList').addEventListener('click',e=>{
    const btn=e.target.closest('[data-viewer-focus],[data-viewer-hide]'); if(!btn)return;
    const idx=Number(btn.dataset.viewerFocus??btn.dataset.viewerHide),det=state.analysis.detections[idx]; if(!det)return;
    const key=viewerKey(det,idx);
    if(btn.hasAttribute('data-viewer-hide')) {if(state.bboxEditMode)return;if(state.viewerHidden.has(key))state.viewerHidden.delete(key);else state.viewerHidden.add(key);}
    else {state.viewerHidden.delete(key);state.viewerFocus=idx;if(state.bboxEditMode)state.selectedBBoxIndex=idx;}
    renderBBoxes();updateBBoxEditUI();updateViewerCards();
    if(btn.hasAttribute('data-viewer-focus')) {const box=$('bboxLayer').querySelector(`[data-index="${idx}"]`);if(box){const b=box.getBoundingClientRect(),s=stage.getBoundingClientRect();stage.scrollLeft+=b.left+b.width/2-s.left-stage.clientWidth/2;stage.scrollTop+=b.top+b.height/2-s.top-stage.clientHeight/2;}}
  });
}

function isPngFile(file) {
  return /\.png$/i.test(file?.name || '') || (file?.type || '') === 'image/png';
}

function isJpegFile(file) {
  return /\.(jpg|jpeg)$/i.test(file?.name || '') || /^image\/jpeg$/i.test(file?.type || '');
}

function isModelImageFile(file) {
  return isPngFile(file) || isJpegFile(file);
}

function isDicomFile(file) { return false; }

function loadImageDimensions(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = reject;
    img.src = src;
  });
}


function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src, timeout = 8000) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    let done = false;
    const finish = (ok) => {
      if (done) return;
      done = true;
      img.onload = null;
      img.onerror = null;
      if (ok && img.naturalWidth > 0 && img.naturalHeight > 0) resolve(img);
      else reject(new Error('image load failed'));
    };
    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    setTimeout(() => finish(img.complete && img.naturalWidth > 0), timeout);
    img.src = src;
  });
}

function getReportImageSrc() {
  return safeImageSrcForReport(state.analysis?.imageSrc || '');
}

function safeImageSrcForReport(src) {
  return src || '';
}

function getReportDrawableImage(fallbackImage) {
  if (fallbackImage && fallbackImage.naturalWidth > 0 && fallbackImage.naturalHeight > 0) return fallbackImage;
  const domImg = $('xrayImage');
  if (domImg && domImg.complete && domImg.naturalWidth > 0 && domImg.naturalHeight > 0) return domImg;
  if (reportImageCache.image && reportImageCache.image.complete && reportImageCache.image.naturalWidth > 0) return reportImageCache.image;
  return null;
}

let reportImageCache = { src: '', image: null, promise: null };
let reportRenderSeq = 0;

function loadReportSourceImage(timeout = 8000) {
  const src = getReportImageSrc();
  if (!src) return Promise.reject(new Error('No uploaded image is available for the report.'));
  const domImg = $('xrayImage');
  if (domImg && domImg.getAttribute('src') === src && domImg.complete && domImg.naturalWidth > 0 && domImg.naturalHeight > 0) {
    return Promise.resolve(domImg);
  }
  if (reportImageCache.src === src && reportImageCache.image && reportImageCache.image.complete && reportImageCache.image.naturalWidth > 0) {
    return Promise.resolve(reportImageCache.image);
  }
  if (reportImageCache.src === src && reportImageCache.promise) return reportImageCache.promise;
  const img = new Image();
  img.decoding = 'async';
  reportImageCache = {
    src,
    image: img,
    promise: new Promise((resolve, reject) => {
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        img.onload = null;
        img.onerror = null;
        if (ok && img.naturalWidth > 0 && img.naturalHeight > 0) resolve(img);
        else reject(new Error('report image load failed'));
      };
      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      setTimeout(() => finish(img.complete && img.naturalWidth > 0), timeout);
    })
  };
  img.src = src;
  return reportImageCache.promise;
}

function createReportPlaceholderImage(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 760;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#02070a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#dce8ec';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(text || (state.lang === 'en' ? 'Loading X-ray image...' : 'X 光影像載入中…'), 42, 74);
  return canvas.toDataURL('image/png');
}

function wireReportPhotoControls() {
  const slider = $('reportPhotoScaleInput');
  const preview = $('reportPreview');

  if (slider && slider.dataset.bound !== '1') {
    slider.dataset.bound = '1';
    slider.addEventListener('input', handleReportPhotoScaleChange);
  }

  if (preview && preview.dataset.photoBound !== '1') {
    preview.dataset.photoBound = '1';
    preview.addEventListener('click', handleReportPreviewPhotoClick);
  }
}

async function rerunAnalysis() {
  if (!state.hasAnalysis) {
    showToast(t('uploadFirst'));
    return;
  }

  try {
    const next = structuredClone(state.analysis);
    resetBackendPredictionState(next);
    const modelFile = await imageSourceToModelFile(next.imageSrc || $('xrayImage')?.src, `${(next.sourceFile || 'xray').replace(/\.[^.]+$/, '')}-reanalyze.png`);
    await applyBackendPrediction(next, modelFile);

    state.analysis = next;
    resetViewerSelection();
    state.bboxEditMode = false;
    state.selectedBBoxIndex = -1;
    state.reportDraft = null;
    state.reportGeneratedSourceKey = '';
    reportImageCache = { src: '', image: null, promise: null };
    refreshDetectionStats(state.analysis);
    upsertCurrentScanRecord();
    renderAll();
    showToast(state.analysis.backend?.source === 'backend-error' ? t('backendFallback') : (state.lang === 'en' ? 'Re-analysis complete. Please generate the report again once for the updated result.' : '重新分析完成，請重新生成一次報告。'));
  } catch (err) {
    console.error('re-analysis failed', err);
    resetBackendPredictionState(state.analysis);
    refreshDetectionStats(state.analysis);
    upsertCurrentScanRecord();
    renderAll();
    showToast(t('backendFallback'));
  }
}


function dataUrlToBlob(dataUrl) {
  const [header, base64] = String(dataUrl || '').split(',');
  const mime = (header.match(/data:([^;]+)/) || [])[1] || 'image/png';
  const binary = atob(base64 || '');
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function dataUrlToFile(dataUrl, filename = 'xray-image.png') {
  const blob = dataUrlToBlob(dataUrl);
  return new File([blob], filename, { type: blob.type || 'image/png' });
}

function resetBackendPredictionState(analysis, messageKey = 'backendRequiredImpression') {
  if (!analysis) return;
  analysis.detections = [];
  if (!analysis.stats) analysis.stats = {};
  analysis.stats.avgConfidence = 0;
  analysis.stats.abnormalCount = 0;
  analysis.stats.attentionCount = 0;
  analysis.backend = {
    enabled: false,
    source: 'backend-error',
    apiBase: LYCAD_BACKEND_CONFIG.baseUrl,
    error: t(messageKey)
  };
  analysis.impressionZh = t(messageKey);
  analysis.impressionEn = t(messageKey);
}

async function imageSourceToModelFile(src, filename = 'xray-preview.png') {
  const safeSrc = safeImageSrcForReport(src || '');
  if (/^data:image\//i.test(safeSrc)) return dataUrlToFile(safeSrc, filename);
  const img = await loadImageElement(safeSrc);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width || 1;
  canvas.height = img.naturalHeight || img.height || 1;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return dataUrlToFile(canvas.toDataURL('image/png'), filename);
}

function diseaseZhFromClassName(className) {
  const option = DISEASE_OPTIONS.find(item => item.en.toLowerCase() === String(className || '').toLowerCase());
  return option ? option.zh : String(className || '其他病灶');
}

function inferBackendBBoxSide(det, result) {
  const b = det.bbox || {};
  const w = Number(result?.image_width || 1);
  const cx = ((Number(b.x_min) || 0) + (Number(b.x_max) || 0)) / 2 / w;
  if (cx < 0.42) return { zh: '右肺野', en: 'Right lung field' };
  if (cx > 0.58) return { zh: '左肺野', en: 'Left lung field' };
  return { zh: '縱隔腔', en: 'Mediastinum' };
}

function mapBackendDetectionsToUi(result) {
  const width = Number(result?.image_width || 1);
  const height = Number(result?.image_height || 1);
  return (result?.detections || []).map((det, idx) => {
    const b = det.bbox || {};
    const xMin = Number(b.x_min) || 0;
    const yMin = Number(b.y_min) || 0;
    const xMax = Number(b.x_max) || xMin;
    const yMax = Number(b.y_max) || yMin;
    const score = Math.round((Number(det.confidence) || 0) * 100);
    const labelEn = String(det.class_name || 'Other lesion');
    const labelZh = diseaseZhFromClassName(labelEn);
    const sideInfo = inferBackendBBoxSide(det, result);
    return {
      labelZh,
      labelEn,
      score,
      severity: score >= 80 ? 'high' : 'review',
      sideZh: sideInfo.zh,
      sideEn: sideInfo.en,
      bbox: {
        x: round2(clamp((xMin / width) * 100, 0, 99)),
        y: round2(clamp((yMin / height) * 100, 0, 99)),
        w: round2(clamp(((xMax - xMin) / width) * 100, 1, 100)),
        h: round2(clamp(((yMax - yMin) / height) * 100, 1, 100))
      },
      noteZh: `後端 YOLO 模型偵測到「${labelZh}」，信心分數 ${score}%。此結果仍需由醫師確認。`,
      noteEn: `The backend YOLO model detected "${labelEn}" with ${score}% confidence. Physician confirmation is still required.`,
      sourceType: 'backend',
      detectionId: `backend-${det.class_id ?? idx}-${idx}`
    };
  });
}

async function callLycadBackendPredict(fileForModel) {
  const form = new FormData();
  form.append('file', fileForModel, fileForModel.name || 'xray.png');
  const url = `${LYCAD_BACKEND_CONFIG.baseUrl}/predict`;
  const res = await fetch(url, { method: 'POST', body: form });
  if (!res.ok) throw new Error(`Backend HTTP ${res.status}`);
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Backend prediction failed');
  return data;
}

async function applyBackendPrediction(next, modelFile) {
  try {
    showToast(t('backendRunning'));
    const response = await callLycadBackendPredict(modelFile);
    const mapped = mapBackendDetectionsToUi(response.result);

    next.detections = mapped;
    next.backend = {
      enabled: true,
      source: 'LYCAD-AI-Backend',
      apiBase: LYCAD_BACKEND_CONFIG.baseUrl,
      confidenceThreshold: response.confidence_threshold,
      filename: response.filename
    };

    next.stats.avgConfidence = mapped.length ? Math.max(...mapped.map(d => Number(d.score) || 0)) : 0;
    next.stats.abnormalCount = mapped.length;
    next.stats.attentionCount = mapped.length;

    next.impressionZh = mapped.length
      ? `已連接 LYCAD-AI-Backend，並使用 YOLO11n 模型完成預測，共偵測到 ${mapped.length} 個候選異常區域；結果需由醫師確認。`
      : '已連接 LYCAD-AI-Backend，YOLO11n 模型未偵測到高於門檻的候選異常區域；仍建議由醫師確認。';
    next.impressionEn = mapped.length
      ? `Connected to LYCAD-AI-Backend and completed YOLO11n prediction. ${mapped.length} candidate abnormal regions were detected and require physician review.`
      : 'Connected to LYCAD-AI-Backend. The YOLO11n model detected no candidate abnormal region above threshold; physician review is still recommended.';

    showToast(mapped.length ? t('backendSuccess') : t('backendNoFinding'));
    return true;
  } catch (err) {
    console.error('LYCAD backend prediction failed.', err);

    // 後端沒有開啟或 API 發生錯誤時，不再使用展示用 bbox。
    // 避免使用者誤以為 demo bbox 是模型真正預測結果。
    resetBackendPredictionState(next);
    if (next.backend) next.backend.error = String(err?.message || err);

    showToast(t('backendFallback'));
    return false;
  }
}


async function handleDicomUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!isModelImageFile(file)) {
    showToast(state.lang === 'en'
      ? 'Please upload a PNG, JPG, or JPEG image.'
      : '目前後端僅支援 PNG、JPG、JPEG 影像。');
    event.target.value = '';
    return;
  }

  try {
    const next = structuredClone(EMPTY_ANALYSIS);
    next.sourceFile = file.name;
    next.uploadSignature = `${file.name}|${file.size}|${file.lastModified || 0}`;
    const imageUrl = URL.createObjectURL(file);
    try {
      const dims = await loadImageDimensions(imageUrl);
      next.imageSrc = await fileToDataURL(file);
      next.metadata = {
        ...next.metadata,
        patientName: '',
        patientId: '',
        birthDate: '',
        sex: '',
        age: '',
        modality: isPngFile(file) ? 'PNG' : 'JPEG',
        studyDate: '',
        rows: dims.height,
        columns: dims.width,
        pixelSpacing: '',
        transferSyntax: isPngFile(file) ? 'PNG' : 'JPEG',
        photometric: 'RGB',
        manufacturer: ''
      };
    } finally {
      URL.revokeObjectURL(imageUrl);
    }

    next.detections = [];
    next.stats = { todayScans: 0, abnormalCount: 0, attentionCount: 0, avgConfidence: 0 };
    next.impressionZh = '影像已載入，正在呼叫後端 AI 模型進行候選區域偵測。';
    next.impressionEn = 'Image loaded. Calling the backend AI model to detect candidate regions.';

    const modelInputFile = file;
    const backendOk = await applyBackendPrediction(next, modelInputFile);
    next.detections = (next.detections || []).map((det, idx) => ({
      ...det, sourceType: det.sourceType || 'backend', detectionId: det.detectionId || `backend-${idx}`
    }));
    refreshDetectionStats(next);

    const existingRecord = backendOk ? findExistingScanRecord(next) : null;
    if (existingRecord) {
      loadScanRecord(existingRecord.scanKey);
      showToast(t('duplicateScanLoaded'));
      return;
    }

    state.hasAnalysis = true;
    state.analysis = next;
    state.activeScanKey = makeScanKey(next);
    state.analysis.scanKey = state.activeScanKey;
    state.reportGeneratedSourceKey = '';
    reportImageCache = { src: '', image: null, promise: null };
    state.bboxEditMode = false;
    state.selectedBBoxIndex = -1;
    state.reportDraft = null;
    upsertCurrentScanRecord();
    renderAll();
    showToast(backendOk ? t('uploadedOk') : t('backendFallback'));
  } catch (err) {
    console.error('Image upload failed', err);
    showToast(state.lang === 'en'
      ? 'Image loading failed. Please check the PNG / JPG / JPEG file.'
      : '影像讀取失敗，請確認 PNG、JPG 或 JPEG 檔案。');
  } finally {
    event.target.value = '';
  }
}

function editDoctorName() {
  const next = prompt(state.lang === 'en' ? 'Enter doctor name' : '請輸入醫師名字', state.doctor);
  if (!next || !next.trim()) return;
  state.doctor = next.trim();
  localStorage.setItem('lycad-doctor', state.doctor);
  renderDoctor();
}

function openModal(id) { $(id).classList.add('show'); $(id).setAttribute('aria-hidden', 'false'); }
function closeModal(id) { $(id).classList.remove('show'); $(id).setAttribute('aria-hidden', 'true'); }

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function makeMetaToast() {
  if (!state.hasAnalysis) return t('noMeta');
  const m = state.analysis.metadata;
  return `Rows ${m.rows || '--'} × Columns ${m.columns || '--'} · ${m.transferSyntax || 'Image'}`;
}




function setupSignaturePad() {
  const canvas = $('signaturePad');
  if (!canvas || canvas.dataset.ready === '1') return;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  const setPenStyle = () => {
    const dpr = window.devicePixelRatio || 1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#10303b';
    ctx.lineWidth = Math.max(2.2 * dpr, 2.2);
  };

  const resizeCanvas = () => {
    const oldData = canvas.dataset.ready === '1' ? getSignatureData() : '';
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    // Draw in real canvas pixels and convert pointer coordinates using the exact
    // bounding-rect ratio. This removes the common offset between the crosshair
    // center and the actual ink position.
    canvas.width = Math.max(320, Math.round(rect.width * dpr));
    canvas.height = Math.max(180, Math.round(rect.height * dpr));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    setPenStyle();

    if (state.reportDraft?.signatureData) setSignatureFromData(state.reportDraft.signatureData);
    else if (oldData) setSignatureFromData(oldData);
    else clearSignaturePad(false);
  };

  const drawLineTo = (pt) => {
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const start = (e) => {
    state.signatureDrawing = true;
    state.signatureLastPoint = getSignaturePoint(e, canvas);
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    setPenStyle();
    ctx.beginPath();
    ctx.moveTo(state.signatureLastPoint.x, state.signatureLastPoint.y);
    // Draw a tiny dot immediately so the first contact point is exactly under the cursor.
    ctx.lineTo(state.signatureLastPoint.x + 0.01, state.signatureLastPoint.y + 0.01);
    ctx.stroke();
    e.preventDefault();
  };

  const move = (e) => {
    if (!state.signatureDrawing) return;
    const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
    for (const ev of events) {
      drawLineTo(getSignaturePoint(ev, canvas));
    }
    state.signatureLastPoint = getSignaturePoint(e, canvas);
    scheduleSignatureDraftSync();
    e.preventDefault();
  };

  const end = (e) => {
    if (!state.signatureDrawing) return;
    state.signatureDrawing = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
    syncSignatureDraftOnly();
    renderReportPreview();
  };

  canvas.addEventListener('pointerdown', start);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  window.addEventListener('resize', resizeCanvas);
  canvas.dataset.ready = '1';
  resizeCanvas();
}

function getSignaturePoint(e, canvas) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  };
}

function scheduleSignatureDraftSync() {
  if (state.signatureSyncRAF) return;
  state.signatureSyncRAF = requestAnimationFrame(() => {
    state.signatureSyncRAF = null;
    syncSignatureDraftOnly(false);
  });
}

function clearSignaturePad(updateDraft = true) {
  const canvas = $('signaturePad');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
  if (updateDraft) {
    if (!state.reportDraft) state.reportDraft = createReportDraft(false) || {};
    state.reportDraft.signatureData = '';
    renderReportPreview();
  }
}

function setSignatureFromData(dataUrl) {
  const canvas = $('signaturePad');
  if (!canvas) return;
  clearSignaturePad(false);
  if (!dataUrl) return;
  drawSignatureImageData(dataUrl, false);
}

function drawSignatureImageData(dataUrl, updateDraft = true) {
  const canvas = $('signaturePad');
  if (!canvas || !dataUrl) return;
  const ctx = canvas.getContext('2d');
  const img = new Image();
  img.onload = () => {
    clearSignaturePad(false);
    const pad = Math.max(10, Math.round(Math.min(canvas.width, canvas.height) * 0.06));
    const maxW = Math.max(1, canvas.width - pad * 2);
    const maxH = Math.max(1, canvas.height - pad * 2);
    const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
    let drawW = maxW;
    let drawH = drawW / ratio;
    if (drawH > maxH) {
      drawH = maxH;
      drawW = drawH * ratio;
    }
    const x = (canvas.width - drawW) / 2;
    const y = (canvas.height - drawH) / 2;
    ctx.drawImage(img, x, y, drawW, drawH);
    if (updateDraft) {
      syncSignatureDraftOnly(false);
      renderReportPreview();
      showToast(t('signatureFileLoaded'));
    }
  };
  img.onerror = () => showToast(t('signatureFileInvalid'));
  img.src = dataUrl;
}

function handleSignatureFileUpload(event) {
  const input = event.currentTarget || event.target;
  const file = input?.files?.[0];
  if (!file) return;
  const okType = /^image\/(png|jpeg|jpg|webp|svg\+xml)$/i.test(file.type || '') || /\.(png|jpe?g|webp|svg)$/i.test(file.name || '');
  if (!okType) {
    input.value = '';
    showToast(t('signatureFileInvalid'));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || '');
    drawSignatureImageData(dataUrl, true);
    input.value = '';
  };
  reader.onerror = () => {
    input.value = '';
    showToast(t('signatureFileInvalid'));
  };
  reader.readAsDataURL(file);
}

function getSignatureData() {
  const canvas = $('signaturePad');
  if (!canvas) return '';
  const blank = document.createElement('canvas');
  blank.width = canvas.width; blank.height = canvas.height;
  if (canvas.toDataURL() === blank.toDataURL()) return '';
  return canvas.toDataURL('image/png');
}

function syncSignatureDraftOnly(updatePreview = true) {
  if (!state.reportDraft) state.reportDraft = createReportDraft(false) || {};
  state.reportDraft.signatureData = getSignatureData();
  if (updatePreview) renderReportPreview();
}


function analysisStorageKey() {
  const id = state.activeScanKey || state.analysis?.scanKey || state.analysis?.metadata?.patientId || state.analysis?.sourceFile || 'default';
  return `lycad-report-json-${id}`;
}

function createReportDraft(forceFresh = false) {
  if (!state.hasAnalysis) return null;
  const m = state.analysis.metadata || {};
  const detections = state.analysis.detections || [];
  const ai = aiDetections(detections);
  const highCount = ai.filter(d => d.score >= 80).length;
  const score = state.analysis.stats.avgConfidence;
  const risk = !ai.length ? '--' : score >= 80 ? t('riskHigh') : score >= 60 ? t('riskMedium') : t('riskLow');
  const findingLines = detections.length
    ? detections.map((det, i) => `${i + 1}. ${label(det)} (${annotationScore(det)}) - ${side(det)}。${note(det)}`).join('\n')
    : (state.lang === 'en' ? 'No candidate regions were returned by the model.' : '模型目前沒有回傳候選區域。');
  const summary = state.lang === 'en'
    ? `AI candidates: ${ai.length}; human annotations: ${detections.length - ai.length}. Highest unedited AI confidence: ${score}; high-confidence candidates: ${highCount}.`
    : `AI 原始候選框 ${ai.length} 個；人工標註 ${detections.length - ai.length} 個。未修改 AI 候選的最高信心分數：${score}；高信心候選 ${highCount} 個。`;
  const rec = highCount > 0
    ? (state.lang === 'en' ? 'Review the marked candidate regions with the original image and clinical context. This output is not a diagnosis.' : 'AI 候選區域應由合格醫療專業人員結合臨床資訊確認，不可單獨作為診斷。')
    : (state.lang === 'en' ? 'Continue routine clinical follow-up and confirm the AI-marked regions if needed.' : '建議依臨床流程持續追蹤，必要時再針對 AI 標記區域進行確認。');
  return {
    title: state.lang === 'en' ? 'AI Predicted Findings Report' : 'AI 病症結果預測報告',
    examName: state.lang === 'en' ? 'Chest X-ray Image Analysis' : '胸腔 X 光影像分析',
    summary,
    findings: findingLines,
    impression: state.lang === 'en' ? state.analysis.impressionEn : state.analysis.impressionZh,
    recommendation: rec,
    doctor: state.doctor,
    note: t('demoNotice'),
    createdAt: new Date().toLocaleString(state.lang === 'en' ? 'en-US' : 'zh-TW'),
    riskLevel: risk,
    signatureData: '',
    media: { main: { visible: true, scale: 100 }, zooms: detections.map((det, idx) => ({ visible: true, scale: 100, detectionId: det.detectionId || `det-${idx}`, sourceType: det.sourceType || 'auto' })), extras: [], selectedKey: 'main' }
  };
}


function currentReportSourceKey() {
  if (!state.hasAnalysis) return '';
  const m = state.analysis.metadata || {};
  return [
    state.activeScanKey || state.analysis.scanKey || '',
    state.analysis.sourceFile || '',
    m.patientId || '',
    m.studyDate || '',
    m.rows || '',
    m.columns || ''
  ].join('|');
}

function hasGeneratedReportForCurrentFile() {
  const key = currentReportSourceKey();
  return !!key && state.reportGeneratedSourceKey === key;
}

function updateReportActionButtons() {
  const generateBtn = $('confirmReport');
  const editBtn = $('editReport');
  if (!generateBtn || !editBtn) return;

  const hasFile = !!state.hasAnalysis;
  const alreadyGenerated = hasGeneratedReportForCurrentFile();

  generateBtn.disabled = !hasFile || alreadyGenerated;
  editBtn.disabled = !hasFile;

  generateBtn.classList.toggle('is-generated', alreadyGenerated);
  editBtn.classList.toggle('is-disabled', !hasFile);

  generateBtn.textContent = alreadyGenerated ? t('reportGeneratedButton') : t('generateReport');
  editBtn.textContent = t('editReport');

  generateBtn.title = !hasFile
    ? t('uploadFirst')
    : alreadyGenerated
      ? t('reportAlreadyGenerated')
      : t('generateReport');

  editBtn.title = !hasFile
    ? t('uploadFirst')
    : alreadyGenerated
      ? t('editReport')
      : t('generateOnceFirst');
}

async function generateReportOnce() {
  if (!state.hasAnalysis) {
    updateReportActionButtons();
    showToast(t('uploadFirst'));
    return;
  }
  if (hasGeneratedReportForCurrentFile()) {
    updateReportActionButtons();
    showToast(t('reportAlreadyGenerated'));
    return;
  }

  state.reportDraft = createReportDraft(true);
  state.reportGeneratedSourceKey = currentReportSourceKey();
  upsertCurrentScanRecord();
  updateReportActionButtons();
  await openReportEditor(false);
  showToast(t('reportGenerated'));
}

async function openExistingReportForEdit() {
  if (!state.hasAnalysis) {
    updateReportActionButtons();
    showToast(t('uploadFirst'));
    return;
  }
  if (!hasGeneratedReportForCurrentFile()) {
    updateReportActionButtons();
    await generateReportOnce();
    return;
  }
  if (!state.reportDraft) state.reportDraft = createReportDraft(false) || createReportDraft(true);
  updateReportActionButtons();
  await openReportEditor(true);
}


async function openReportEditor(editMode = false) {
  if (!state.hasAnalysis) {
    showToast(t('uploadFirst'));
    return;
  }
  if (!state.reportDraft) state.reportDraft = createReportDraft(false) || createReportDraft(true);
  wireReportPhotoControls();
  openModal('reportModal');
  try {
    populateReportEditor();
  } catch (err) {
    console.warn('populate report failed', err);
  }
  setTimeout(async () => {
    try {
      await renderReportPreview();
    } catch (err) {
      console.warn('render report failed', err);
      showToast(state.lang === 'en' ? 'Report opened; image preview is still loading.' : '報告已開啟，影像預覽仍在載入。');
    }
  }, 80);
  if (editMode) showToast(state.lang === 'en' ? 'Report editor opened.' : '已開啟報告編輯器。');
}

function populateReportEditor() {
  if (!state.reportDraft) return;
  ensureReportMediaState();
  $('reportTitleInput').value = state.reportDraft.title || '';
  $('reportExamInput').value = state.reportDraft.examName || '';
  $('reportSummaryInput').value = state.reportDraft.summary || '';
  $('reportFindingsInput').value = state.reportDraft.findings || '';
  $('reportImpressionInput').value = state.reportDraft.impression || '';
  $('reportRecommendationInput').value = state.reportDraft.recommendation || '';
  $('reportDoctorInput').value = state.reportDraft.doctor || state.doctor;
  $('reportNoteInput').value = state.reportDraft.note || '';
  setSignatureFromData(state.reportDraft.signatureData || '');
}


function syncReportDraftFromEditor() {
  if (!state.reportDraft) state.reportDraft = createReportDraft(false) || {};
  ensureReportMediaState();
  state.reportDraft.title = $('reportTitleInput').value.trim();
  state.reportDraft.examName = $('reportExamInput').value.trim();
  state.reportDraft.summary = $('reportSummaryInput').value.trim();
  state.reportDraft.findings = $('reportFindingsInput').value.trim();
  state.reportDraft.impression = $('reportImpressionInput').value.trim();
  state.reportDraft.recommendation = $('reportRecommendationInput').value.trim();
  state.reportDraft.doctor = $('reportDoctorInput').value.trim() || state.doctor;
  state.reportDraft.note = $('reportNoteInput').value.trim();
  state.reportDraft.signatureData = getSignatureData();
  state.reportDraft.createdAt = state.reportDraft.createdAt || new Date().toLocaleString(state.lang === 'en' ? 'en-US' : 'zh-TW');
  state.reportDraft.riskLevel = state.reportDraft.riskLevel || (state.lang === 'en' ? 'Moderate Risk' : '中度風險');
}



const REPORT_PAGE_BREAK_TOKEN = '[[PAGE_BREAK]]';

function insertReportPageBreak() {
  if (!state.reportDraft) state.reportDraft = createReportDraft(false) || createReportDraft(true);
  const editableIds = ['reportSummaryInput', 'reportFindingsInput', 'reportRecommendationInput', 'reportNoteInput'];
  let target = editableIds.map(id => $(id)).find(el => el && document.activeElement === el);
  if (!target) target = $('reportNoteInput') || $('reportRecommendationInput');
  const token = `\n${REPORT_PAGE_BREAK_TOKEN}\n`;
  if (target && typeof target.selectionStart === 'number') {
    const start = target.selectionStart;
    const end = target.selectionEnd;
    target.value = target.value.slice(0, start) + token + target.value.slice(end);
    target.selectionStart = target.selectionEnd = start + token.length;
    target.focus();
  } else if (target) {
    target.value = `${target.value || ''}${token}`;
  }
  syncReportDraftFromEditor();
  renderReportPreview();
  showToast(t('pageBreakInserted'));
}

function renderReportTextWithPageBreaks(target, text, options = {}) {
  if (!target) return;
  const parts = String(text || '').split(REPORT_PAGE_BREAK_TOKEN);
  target.innerHTML = parts.map((part, idx) => {
    const body = options.lines
      ? part.split(/\n+/).filter(Boolean).map(line => `<div class="report-finding-item">${escapeHtml(line)}</div>`).join('')
      : `<div class="report-text-block">${escapeHtml(part).replace(/\n/g, '<br>')}</div>`;
    const breakHtml = idx < parts.length - 1 ? `<div class="report-page-break"><span>${t('pageBreakLabel')}</span></div>` : '';
    return body + breakHtml;
  }).join('');
}


function ensureReportMediaState() {
  if (!state.reportDraft) return null;
  if (!state.reportDraft.media) state.reportDraft.media = {};
  const media = state.reportDraft.media;
  const dets = state.analysis?.detections || [];
  const prevZooms = Array.isArray(media.zooms) ? media.zooms : [];

  media.main = {
    visible: media.main?.visible !== false,
    scale: clamp(Number(media.main?.scale) || 100, 60, 150)
  };

  media.zooms = dets.map((det, idx) => {
    const match = prevZooms.find(z => z && z.detectionId && det.detectionId && z.detectionId === det.detectionId) || (!det.detectionId ? prevZooms[idx] : null) || {};
    return {
      detectionId: det.detectionId || `det-${idx}`,
      sourceType: det.sourceType || 'auto',
      visible: match.visible !== false,
      scale: clamp(Number(match.scale) || 100, 60, 150)
    };
  });


  media.extras = Array.isArray(media.extras) ? media.extras : [];

  if (!reportPhotoExists(media.selectedKey)) {
    if (media.main.visible) media.selectedKey = 'main';
    else {
      const zoomIdx = media.zooms.findIndex(z => z.visible !== false);
      if (zoomIdx >= 0) media.selectedKey = `zoom-${zoomIdx}`;
      else if (media.extras.length) media.selectedKey = `extra-${media.extras[0].id}`;
      else media.selectedKey = 'main';
    }
  }
  return media;
}

function reportPhotoExists(key) {
  if (!state.reportDraft?.media || !key) return false;
  const media = state.reportDraft.media;
  if (key === 'main') return media.main?.visible !== false;
  if (key.startsWith('zoom-')) {
    const idx = Number(key.split('-')[1]);
    return Number.isInteger(idx) && !!media.zooms?.[idx] && media.zooms[idx].visible !== false;
  }
  if (key.startsWith('extra-')) {
    const id = key.slice(6);
    return !!media.extras?.find(item => item.id === id && item.visible !== false);
  }
  return false;
}

function getReportPhotoConfig(key) {
  const media = ensureReportMediaState();
  if (!media) return null;
  if (key === 'main') return media.main;
  if (key.startsWith('zoom-')) return media.zooms?.[Number(key.split('-')[1])] || null;
  if (key.startsWith('extra-')) return media.extras?.find(item => `extra-${item.id}` === key) || null;
  return null;
}

function selectReportPhoto(key, silent = false) {
  const media = ensureReportMediaState();
  if (!media || !reportPhotoExists(key)) return;
  media.selectedKey = key;
  refreshReportPhotoTools();
  const selected = $('reportPreview')?.querySelectorAll('.report-photo-card');
  if (selected) selected.forEach(el => el.classList.toggle('selected', el.dataset.photoKey === key));
  if (!silent) showToast(t('reportPhotoSelected'));
}

function refreshReportPhotoTools() {
  const media = ensureReportMediaState();
  const slider = $('reportPhotoScaleInput');
  const value = $('reportPhotoScaleValue');
  const delBtn = $('reportDeletePhotoBtn');
  if (!media || !slider || !value) return;
  const cfg = getReportPhotoConfig(media.selectedKey) || media.main;
  const scale = clamp(Number(cfg?.scale) || 100, 60, 150);
  slider.value = String(scale);
  value.textContent = `${scale}%`;
  if (delBtn) delBtn.disabled = !reportPhotoExists(media.selectedKey);
}

function applyReportPhotoScaleToDom(key, scale) {
  const preview = $('reportPreview');
  if (!preview || !key) return;
  const card = Array.from(preview.querySelectorAll('.report-photo-card')).find(el => el.dataset.photoKey === key);
  if (!card) return;
  if (key === 'main') {
    const img = card.querySelector('img');
    if (img) {
      img.style.width = '100%';
      img.style.maxWidth = '100%';
      img.style.transform = `scale(${scale / 100})`;
      img.style.transformOrigin = 'center center';
    }
    card.style.minHeight = `${Math.round(260 * scale / 100)}px`;
  } else {
    const frame = card.querySelector('.report-photo-frame');
    const img = frame?.querySelector('img');
    if (frame) frame.style.height = `${Math.round(160 * scale / 100)}px`;
    if (img) {
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'contain';
      img.style.transform = `scale(${scale / 100})`;
      img.style.transformOrigin = 'center center';
    }
  }
  const scaleText = card.querySelector('[data-photo-scale-label]');
  if (scaleText) scaleText.textContent = `${scale}%`;
}

function handleReportPhotoScaleChange(event) {
  const media = ensureReportMediaState();
  if (!media) return;
  const cfg = getReportPhotoConfig(media.selectedKey);
  if (!cfg) return showToast(t('reportPhotoSelectFirst'));
  const scale = clamp(Number(event?.target?.value) || 100, 60, 150);
  cfg.scale = scale;
  const value = $('reportPhotoScaleValue');
  if (value) value.textContent = `${scale}%`;
  applyReportPhotoScaleToDom(media.selectedKey, scale);
}

function handleReportPreviewPhotoClick(event) {
  const card = event.target.closest('.report-photo-card');
  if (!card || !$('reportPreview').contains(card)) return;
  selectReportPhoto(card.dataset.photoKey);
}

async function handleReportExtraPhotoUpload(event) {
  const input = event.currentTarget || event.target;
  if (!input || input.dataset.processing === '1') return;
  const selectedFiles = Array.from(input.files || []).filter(file => /^image\/(png|jpeg|webp)$/i.test(file.type) && file.size <= 10 * 1024 * 1024);
  if (!selectedFiles.length) { input.value = ''; showToast(t('reportPhotoDuplicate')); return; }
  if (!state.reportDraft) state.reportDraft = createReportDraft(false) || createReportDraft(true);
  const media = ensureReportMediaState();
  const existingKeys = new Set((media.extras || []).map(item => item.sourceKey).filter(Boolean));
  const files = [];
  for (const file of selectedFiles) {
    const sourceKey = `${file.name}|${file.size}|${file.lastModified}`;
    if (existingKeys.has(sourceKey)) continue;
    existingKeys.add(sourceKey);
    files.push({ file, sourceKey });
  }
  if (!files.length) {
    input.value = '';
    showToast(t('reportPhotoDuplicate'));
    return;
  }
  input.dataset.processing = '1';
  try {
    const loaded = await Promise.all(files.map(({file, sourceKey}, idx) => new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve({
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2,6)}`,
        name: file.name,
        src: String(reader.result || ''),
        visible: true,
        scale: 100,
        sourceKey
      });
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    })));
    const additions = loaded.filter(Boolean).filter(item => !media.extras.some(old => old.sourceKey === item.sourceKey));
    if (additions.length) {
      media.extras.push(...additions);
      media.selectedKey = `extra-${additions[additions.length - 1].id}`;
      await renderReportPreview();
      showToast(t('reportPhotoAdded'));
    }
  } finally {
    input.value = '';
    input.dataset.processing = '0';
  }
}

function deleteSelectedReportPhoto() {
  const media = ensureReportMediaState();
  if (!media) return;
  const key = media.selectedKey;
  if (!reportPhotoExists(key)) return showToast(t('reportPhotoSelectFirst'));
  const visibleCount = Number(media.main?.visible !== false) + media.zooms.filter(z => z.visible !== false).length + media.extras.filter(x => x.visible !== false).length;
  if (visibleCount <= 1) return showToast(t('reportPhotoCannotDeleteAll'));
  if (key === 'main') media.main.visible = false;
  else if (key.startsWith('zoom-')) {
    const idx = Number(key.split('-')[1]);
    if (media.zooms[idx]) media.zooms[idx].visible = false;
  } else if (key.startsWith('extra-')) {
    const id = key.slice(6);
    media.extras = media.extras.filter(item => item.id !== id);
  }
  media.selectedKey = 'main';
  renderReportPreview();
  showToast(t('reportPhotoDeleted'));
}

function renderReportExtraPhotos() {
  const section = $('reportExtraPhotosSection');
  const grid = $('previewExtraPhotoGrid');
  const media = ensureReportMediaState();
  const extras = (media?.extras || []).filter(item => item.visible !== false && /^data:image\/(png|jpeg|webp);base64,/i.test(item.src || ''));
  if (section) section.style.display = extras.length ? '' : 'none';
  if (grid) grid.innerHTML = extras.map(item => `<article class="zoom-card report-photo-card" data-photo-key="extra-${escapeHtml(item.id)}"><div class="zoom-card-head"><strong>${escapeHtml(item.name)}</strong><span data-photo-scale-label>${item.scale}%</span></div><div class="report-photo-frame" style="height:${Math.round(160 * item.scale / 100)}px"><img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.name)}" style="width:100%;height:100%;object-fit:contain;transform:scale(${item.scale / 100})" /></div></article>`).join('');
}

async function renderReportPreview() {
  if (!state.hasAnalysis || !state.reportDraft) return;
  wireReportPhotoControls();
  const seq = ++reportRenderSeq;
  const media = ensureReportMediaState();
  const m = state.analysis.metadata || {};
  const detections = state.analysis.detections || [];
  const score = state.analysis.stats.avgConfidence;
  $('previewTitle').textContent = state.reportDraft.title || '';
  $('previewExam').textContent = state.reportDraft.examName || '';
  $('previewPatientName').textContent = m.patientName || t('unknownPatient');
  $('previewPatientId').textContent = m.patientId || '--';
  const reportPid = m.patientId || state.analysis?.sourceFile || '--';
  const page2Label = $('previewPage2Number');
  const page3Label = $('previewPage3Number');
  const page4Label = $('previewPage4Number');
  if (page2Label) page2Label.textContent = `${reportPid} Page 2`;
  if (page3Label) page3Label.textContent = `${reportPid} Page 3`;
  if (page4Label) page4Label.textContent = `${reportPid} Page 4`;
  $('previewPatientSex').textContent = m.sex || '--';
  $('previewPatientAge').textContent = $('patientAge').textContent || '--';
  $('previewStudyDate').textContent = m.studyDate || '--';
  $('previewModality').textContent = m.modality || '--';
  $('previewResolution').textContent = `${m.rows || '--'} × ${m.columns || '--'}`;
  $('previewDoctor').textContent = state.reportDraft.doctor || state.doctor;
  $('previewScore').textContent = score === '--' ? '--' : `${score}/100`;
  $('previewDetectedCount').textContent = String(detections.length);
  $('previewRiskLevel').textContent = state.reportDraft.riskLevel || '--';
  $('annotationChangeNotice').hidden = !state.reportDraft.annotationsChanged;
  renderReportTextWithPageBreaks($('previewSummary'), state.reportDraft.summary || '');
  renderReportTextWithPageBreaks($('previewFindings'), state.reportDraft.findings || '', { lines: true });
  renderReportTextWithPageBreaks($('previewClinicalImpression'), state.reportDraft.impression || '');
  renderReportTextWithPageBreaks($('previewRecommendation'), state.reportDraft.recommendation || '');
  renderReportTextWithPageBreaks($('previewNote'), state.reportDraft.note || '');
  $('previewGeneratedAt').textContent = state.reportDraft.createdAt || '--';
  $('previewSignedBy').textContent = state.reportDraft.doctor || state.doctor;
  const sig = $('previewSignatureImage');
  if (sig) {
    if (state.reportDraft.signatureData) { sig.src = state.reportDraft.signatureData; sig.style.display = 'block'; }
    else { sig.removeAttribute('src'); sig.style.display = 'none'; }
  }

  let sourceImage = getReportDrawableImage();
  if (!sourceImage) {
    const mainImg = $('previewMainImage');
    if (mainImg) mainImg.src = createReportPlaceholderImage();
    try {
      sourceImage = await loadReportSourceImage();
    } catch (err) {
      console.warn('report image still loading or unavailable', err);
      refreshReportPhotoTools();
      return;
    }
  }
  if (seq !== reportRenderSeq) return;

  try {
    const main = createAnnotatedReportImage(sourceImage);
    const mainWrap = $('previewMainImageWrap');
    const mainImg = $('previewMainImage');
    if (mainWrap && mainImg && media.main.visible !== false && main) {
      mainWrap.classList.remove('is-hidden');
      mainWrap.classList.add('report-photo-card');
      mainWrap.dataset.photoKey = 'main';
      mainImg.src = main;
      mainImg.style.width = '100%';
      mainImg.style.maxWidth = '100%';
      mainImg.style.transform = `scale(${media.main.scale / 100})`;
      mainImg.style.transformOrigin = 'center center';
      mainWrap.style.minHeight = `${Math.round(260 * media.main.scale / 100)}px`;
    } else if (mainWrap && mainImg) {
      mainWrap.classList.add('is-hidden');
      mainImg.removeAttribute('src');
    }
  } catch (err) {
    console.warn('annotated image preview failed', err);
  }
  try { renderReportZoomGrid(sourceImage); } catch (err) { console.warn('zoom grid failed', err); }
  try { renderReportExtraPhotos(); } catch (err) { console.warn('extra photo grid failed', err); }
  refreshReportPhotoTools();
  selectReportPhoto(media.selectedKey, true);
}

function renderReportZoomGrid(sourceImage) {
  const grid = $('previewZoomGrid');
  if (!state.hasAnalysis || !state.reportDraft) {
    grid.innerHTML = '';
    return;
  }
  const media = ensureReportMediaState();
  const img = getReportDrawableImage(sourceImage);
  const detections = state.analysis.detections || [];
  grid.innerHTML = detections.map((det, idx) => {
    const cfg = media.zooms[idx] || { visible: true, scale: 100, detectionId: det.detectionId || `det-${idx}` };
    if (cfg.visible === false) return '';
    const src = createZoomedCrop(det, img);
    const key = `zoom-${idx}`;
    return `<article class="zoom-card report-photo-card ${media.selectedKey === key ? 'selected' : ''}" data-photo-key="${key}"><div class="zoom-card-head"><strong>${escapeHtml(label(det))}</strong><span>${annotationScore(det)} · <i data-photo-scale-label>${cfg.scale}%</i></span></div><div class="report-photo-frame" style="height:${Math.round(160 * cfg.scale / 100)}px"><img src="${src}" alt="crop ${idx + 1}" style="width:100%;height:100%;object-fit:contain;transform:scale(${cfg.scale / 100});transform-origin:center" /></div><p>${escapeHtml(side(det))}</p></article>`;
  }).join('');
}


function getReportViewerSpace(sourceImage) {
  // For the PDF/report, use the actual X-ray image aspect ratio instead of the
  // on-screen viewer/container ratio. The viewer can be wider than the image,
  // which previously caused the exported report image to look horizontally stretched.
  const img = getReportDrawableImage(sourceImage);
  const ratio = img?.naturalWidth && img?.naturalHeight ? img.naturalWidth / img.naturalHeight : 4 / 3;
  let width = 1200;
  let height = Math.round(width / ratio);
  if (height > 1300) {
    height = 1300;
    width = Math.round(height * ratio);
  }
  width = Math.max(520, width);
  height = Math.max(520, height);
  return { width, height, ratio };
}

function drawImageInContainMode(ctx, img, canvasW, canvasH) {
  ctx.fillStyle = '#02070a';
  ctx.fillRect(0, 0, canvasW, canvasH);

  if (!img || !img.naturalWidth || !img.naturalHeight) {
    ctx.fillStyle = '#dce8ec';
    ctx.font = `bold ${Math.max(24, canvasW / 42)}px sans-serif`;
    ctx.fillText(state.lang === 'en' ? 'Image loading...' : '影像載入中…', 40, 70);
    return { x: 0, y: 0, w: canvasW, h: canvasH };
  }

  // Canvas has the same ratio as the source image, so this draw keeps the X-ray
  // anatomy proportional. No forced stretch to a wide viewer rectangle.
  try {
    ctx.drawImage(img, 0, 0, canvasW, canvasH);
  } catch (err) {
    console.warn('draw report image failed', err);
  }
  return { x: 0, y: 0, w: canvasW, h: canvasH };
}

function getCurrentViewerImageMapping(sourceImage) {
  const layer = $('bboxLayer');
  const domImg = $('xrayImage');
  const layerRect = layer?.getBoundingClientRect?.();
  const imgRect = domImg?.getBoundingClientRect?.();

  if (
    layerRect && imgRect &&
    layerRect.width > 20 && layerRect.height > 20 &&
    imgRect.width > 20 && imgRect.height > 20 &&
    layerRect.width >= imgRect.width * 0.25 &&
    layerRect.height >= imgRect.height * 0.25
  ) {
    return {
      valid: true,
      layerW: layerRect.width,
      layerH: layerRect.height,
      imgX: imgRect.left - layerRect.left,
      imgY: imgRect.top - layerRect.top,
      imgW: imgRect.width,
      imgH: imgRect.height
    };
  }

  const img = getReportDrawableImage(sourceImage);
  return {
    valid: false,
    layerW: img?.naturalWidth || 100,
    layerH: img?.naturalHeight || 100,
    imgX: 0,
    imgY: 0,
    imgW: img?.naturalWidth || 100,
    imgH: img?.naturalHeight || 100
  };
}

function imageRelativeBBox(det, sourceImage) {
  const m = getCurrentViewerImageMapping(sourceImage);
  const box = det?.bbox || { x: 0, y: 0, w: 0, h: 0 };

  if (!m.valid) {
    return {
      x: clamp(box.x, 0, 100),
      y: clamp(box.y, 0, 100),
      w: clamp(box.w, 0, 100),
      h: clamp(box.h, 0, 100)
    };
  }

  const xPx = box.x / 100 * m.layerW;
  const yPx = box.y / 100 * m.layerH;
  const wPx = box.w / 100 * m.layerW;
  const hPx = box.h / 100 * m.layerH;

  const x = ((xPx - m.imgX) / m.imgW) * 100;
  const y = ((yPx - m.imgY) / m.imgH) * 100;
  const w = (wPx / m.imgW) * 100;
  const h = (hPx / m.imgH) * 100;

  const safeX = clamp(x, 0, 100);
  const safeY = clamp(y, 0, 100);
  return {
    x: safeX,
    y: safeY,
    w: clamp(w, 1, 100 - safeX),
    h: clamp(h, 1, 100 - safeY)
  };
}

function createReportViewerCanvas(sourceImage, drawAllBBoxes = false) {
  const img = getReportDrawableImage(sourceImage);
  const space = getReportViewerSpace(img);
  const canvas = document.createElement('canvas');
  canvas.width = space.width;
  canvas.height = space.height;
  const ctx = canvas.getContext('2d');
  const imageRect = drawImageInContainMode(ctx, img, canvas.width, canvas.height);

  if (drawAllBBoxes) {
    (state.analysis.detections || []).forEach(det => drawReportBBox(ctx, det, canvas.width, canvas.height, img));
  }

  return { canvas, ctx, imageRect };
}

function getBBoxPixelsInViewer(det, canvasW, canvasH, sourceImage) {
  const b = imageRelativeBBox(det, sourceImage);
  return {
    x: b.x / 100 * canvasW,
    y: b.y / 100 * canvasH,
    w: b.w / 100 * canvasW,
    h: b.h / 100 * canvasH
  };
}

function drawReportBBox(ctx, det, canvasW, canvasH, sourceImage) {
  const b = getBBoxPixelsInViewer(det, canvasW, canvasH, sourceImage);
  const color = isHumanAnnotation(det) ? '#37cbb7' : severityClass(det) === 'high' ? '#ff5574' : '#ffb81f';
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(3, canvasW / 450);
  ctx.fillStyle = color;
  ctx.strokeRect(b.x, b.y, b.w, b.h);

  const tagW = Math.min(canvasW - b.x - 4, Math.max(126, b.w * 0.7));
  const tagH = Math.max(28, canvasW / 55);
  const tagY = Math.max(0, b.y - tagH - 2);
  ctx.fillRect(b.x, tagY, tagW, tagH);
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.max(16, canvasW / 62)}px sans-serif`;
  ctx.fillText(`${label(det)} ${annotationScore(det)}`, b.x + 8, tagY + tagH * 0.68);
}

function createAnnotatedReportImage(sourceImage) {
  // Keep the report image proportional to the original uploaded image.
  // BBox coordinates are converted from the on-screen layer into image-relative coordinates.
  const { canvas } = createReportViewerCanvas(sourceImage, true);
  try {
    return canvas.toDataURL('image/png');
  } catch (err) {
    console.warn('annotated report canvas export failed; retrying with embedded fallback', err);
    const retry = createReportViewerCanvas({ naturalWidth: 0, naturalHeight: 0 }, true);
    return retry.canvas.toDataURL('image/png');
  }
}

function createZoomedCrop(det, sourceImage) {
  const viewer = createReportViewerCanvas(sourceImage, false);
  const baseCanvas = viewer.canvas;
  const baseW = baseCanvas.width;
  const baseH = baseCanvas.height;
  const b = getBBoxPixelsInViewer(det, baseW, baseH, sourceImage);

  const padX = Math.max(b.w * 0.6, baseW * 0.04);
  const padY = Math.max(b.h * 0.6, baseH * 0.04);
  const sx = Math.max(0, b.x - padX);
  const sy = Math.max(0, b.y - padY);
  const sw = Math.max(1, Math.min(baseW - sx, b.w + padX * 2));
  const sh = Math.max(1, Math.min(baseH - sy, b.h + padY * 2));

  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#02070a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const cropRatio = sw / sh;
  const frameRatio = canvas.width / canvas.height;
  let drawW, drawH, drawX, drawY;
  if (cropRatio > frameRatio) {
    drawW = canvas.width;
    drawH = drawW / cropRatio;
    drawX = 0;
    drawY = (canvas.height - drawH) / 2;
  } else {
    drawH = canvas.height;
    drawW = drawH * cropRatio;
    drawY = 0;
    drawX = (canvas.width - drawW) / 2;
  }

  try {
    ctx.drawImage(baseCanvas, sx, sy, sw, sh, drawX, drawY, drawW, drawH);
  } catch (err) {
    console.warn('zoom crop draw failed', err);
  }

  const rx = drawX + ((b.x - sx) / sw) * drawW;
  const ry = drawY + ((b.y - sy) / sh) * drawH;
  const rw = (b.w / sw) * drawW;
  const rh = (b.h / sh) * drawH;
  const color = isHumanAnnotation(det) ? '#37cbb7' : severityClass(det) === 'high' ? '#ff5574' : '#ffb81f';

  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.strokeRect(rx, ry, rw, rh);
  ctx.fillStyle = color;
  const tagW = Math.min(canvas.width - 16, 190);
  ctx.fillRect(8, 8, tagW, 28);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`${label(det)} ${annotationScore(det)}`, 16, 28);

  try {
    return canvas.toDataURL('image/png');
  } catch (err) {
    console.warn('zoom crop canvas export failed', err);
    return createReportPlaceholderImage();
  }
}

function saveReportDraft() {
  if (!state.hasAnalysis) return showToast(t('uploadFirst'));
  syncReportDraftFromEditor();
  // Keep medical report contents in the current browser session only.
  upsertCurrentScanRecord();
  renderScanHistory();
  showToast(t('reportSaved'));
}

function buildStandaloneReportHtml() {
  syncReportDraftFromEditor();
  const preview = $('reportPreview').outerHTML;
  return `<!DOCTYPE html><html lang="${state.lang === 'en' ? 'en' : 'zh-Hant'}"><head><meta charset="utf-8"><title>${escapeHtml(state.reportDraft.title || 'LYCAD Report')}</title><style>${reportPrintCss()}</style></head><body class="report-print-body">${preview}</body></html>`;
}

async function downloadReportFile() {
  if (!state.hasAnalysis) return showToast(t('uploadFirst'));
  if (!window.html2canvas || !window.jspdf || !window.jspdf.jsPDF) {
    showToast(t('pdfLibMissing'));
    return;
  }
  syncReportDraftFromEditor();
  await renderReportPreview();
  showToast(t('pdfGenerating'));

  const preview = $('reportPreview');
  const pages = Array.from(preview.querySelectorAll('.a4-page'));
  const targets = pages.length ? pages : [preview];
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF('p', 'pt', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 18;
  const availableWidth = pageWidth - margin * 2;
  const availableHeight = pageHeight - margin * 2;

  for (let i = 0; i < targets.length; i++) {
    if (i > 0) pdf.addPage('a4', 'p');
    const canvas = await window.html2canvas(targets[i], {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    });
    const imgData = canvas.toDataURL('image/jpeg', 0.98);
    const imgWidth = availableWidth;
    const imgHeight = Math.min(availableHeight, canvas.height * imgWidth / canvas.width);
    const y = margin;
    pdf.addImage(imgData, 'JPEG', margin, y, imgWidth, imgHeight, undefined, 'FAST');
  }

  const pid = state.analysis.metadata.patientId || 'report';
  pdf.save(`${pid}_lycad_report.pdf`);
  showToast(t('reportDownloaded'));
}

async function printReportView() {
  if (!state.hasAnalysis) return showToast(t('uploadFirst'));
  const win = window.open('', '_blank', 'width=980,height=1280');
  if (!win) return;
  win.document.write(buildStandaloneReportHtml());
  win.document.close();
  setTimeout(() => { win.focus(); win.print(); }, 250);
  showToast(t('reportPrinted'));
}

function reportPrintCss() {
  return `body{margin:0;background:#e9eef2;font-family:Arial,Helvetica,sans-serif;color:#0f2534}.report-pages{display:block}.a4-page{width:794px;min-height:1123px;margin:16px auto;background:#fff;padding:32px 36px;box-sizing:border-box;page-break-after:always;break-after:page}.a4-page:last-child{page-break-after:auto;break-after:auto}.report-page-number{text-align:right;color:#8ca0aa;font-size:12px;font-weight:800;margin:-8px 0 10px}.report-preview-header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #11cfc5;padding-bottom:14px;margin-bottom:18px}.report-brand-line{font-weight:800;color:#11cfc5;letter-spacing:1.5px}#previewTitle{margin:4px 0 8px;font-size:30px}#previewExam{margin:0;color:#506472}.preview-version{padding:6px 12px;border-radius:999px;background:#e8fffc;color:#0b8f8a;font-weight:700}.report-info-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px 16px;margin:18px 0}.report-info-grid div{background:#f5fafb;border:1px solid #d7e7ea;border-radius:12px;padding:10px 12px}.report-info-grid span{display:block;font-size:12px;color:#6a7f8f;margin-bottom:4px}.report-info-grid strong{font-size:14px}.report-score-highlight{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:18px}.report-score-highlight div{padding:12px 14px;border-radius:12px;background:#0e222f;color:#fff}.report-score-highlight span{display:block;font-size:12px;color:#b5cfd7;margin-bottom:4px}.report-score-highlight strong{font-size:24px}.report-section{margin:18px 0}.report-section h3{font-size:18px;margin:0 0 10px;color:#0b8f8a}.report-paragraph{margin:0;line-height:1.7;white-space:pre-wrap}.report-findings-list{display:grid;gap:8px}.report-finding-item{padding:10px 12px;border-left:4px solid #11cfc5;background:#f5fafb;border-radius:8px;line-height:1.6}.preview-main-image-wrap{background:#02070a;border-radius:14px;padding:12px;text-align:center;display:flex;justify-content:center;align-items:center;min-height:260px}.preview-main-image-wrap.is-hidden{display:none}.preview-main-image-wrap img{max-width:100%;max-height:340px;object-fit:contain}.zoom-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.zoom-card{border:1px solid #d7e7ea;border-radius:12px;padding:10px;background:#fbfdfe}.zoom-card-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.report-photo-frame{width:100%;height:160px;border-radius:10px;background:#02070a;display:flex;align-items:center;justify-content:center;overflow:hidden}.zoom-card img{max-width:none;height:auto;object-fit:contain;background:#02070a;border-radius:10px}.zoom-card p{margin:8px 0 0;color:#607280;font-size:13px}.extra-photo-grid{grid-template-columns:repeat(2,1fr)}.two-col-report{display:grid;grid-template-columns:1fr 1fr;gap:18px}.report-header-left{display:flex;flex-direction:column;gap:10px}.report-hospital-brand{display:flex;align-items:center;gap:12px}.hospital-logo{width:58px;height:58px}.report-hospital-sub{margin:4px 0 0;color:#5f7887;font-size:13px;font-weight:800}.report-signoff{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;border-top:1px solid #d7e7ea;padding-top:16px;margin-top:24px}.report-signoff span{display:block;font-size:12px;color:#6a7f8f;margin-bottom:6px}.signature-preview-block{min-width:170px;max-width:220px}.signature-preview-box{margin-top:6px;border-bottom:1.5px solid #9eb6be;min-height:62px;display:flex;align-items:flex-end;justify-content:center;padding:4px 0}.signature-preview-box img{max-width:180px;max-height:58px;object-fit:contain;display:block}.report-text-block{line-height:1.7}.report-page-break{page-break-before:always;break-before:page;margin:18px 0;text-align:center;color:#0b8f8a;font-weight:900;border-top:2px dashed #9fd7d4}.report-page-break span{background:#fff;padding:4px 10px}.previewImpression{display:none}@page{size:A4;margin:12mm}@media print{body{background:#fff}.report-pages{display:block}.a4-page{margin:0;width:210mm;min-height:297mm;box-shadow:none;box-sizing:border-box;page-break-after:always;break-after:page}.a4-page:last-child{page-break-after:auto;break-after:auto}.report-page-break{page-break-before:always;break-before:page;margin:0;height:0;overflow:hidden}}`;
}

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, ch => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[ch]));
}


Object.assign(I18N.zh, { manualAnnotation:'人工標註', refreshFindings:'更新標註摘要', refreshFindingsConfirm:'以目前標註重新生成摘要與標註清單？這會覆蓋這兩欄的文字。', reportSaved:'報告已儲存於本次工作階段，可從掃描歷史重新開啟。關閉分頁前請匯出。', reportFindingsLabel:'AI 與人工標註', reportFindingsSection:'AI 與人工標註', imageHint:'僅支援 PNG / JPG / JPEG；上傳後呼叫後端模型。', pdfLibMissing:'PDF 套件未載入，請確認網路連線。', pdfGenerating:'正在產生 PDF…', hospitalSubtitle:'研究用途｜非臨床診斷', reportPhotoDuplicate:'沒有可新增的照片或照片已存在。', annotationChangeNotice:'標註已變更，請檢查報告文字，或按「更新標註摘要」。' });
Object.assign(I18N.en, { manualAnnotation:'Human annotation', refreshFindings:'Refresh annotation summary', refreshFindingsConfirm:'Replace the summary and findings text with the current annotations?', reportSaved:'Saved in this session. Reopen from scan history; export before closing the tab.', reportFindingsLabel:'AI and human annotations', reportFindingsSection:'AI and human annotations', imageHint:'PNG / JPG / JPEG only; uploads call the backend model.', pdfLibMissing:'PDF libraries unavailable. Check your connection.', pdfGenerating:'Generating PDF…', hospitalSubtitle:'Research only | Not for clinical diagnosis', reportPhotoDuplicate:'No new photos or photos already exist.', annotationChangeNotice:'Annotations changed. Review report text or refresh the annotation summary.' });
Object.assign(I18N.zh,{viewerFit:'適應視窗',viewerReset:'重設影像',viewerFull:'全螢幕',viewerExitFull:'離開全螢幕',viewerOpacity:'框內填色',viewerHint:'Ctrl + 滾輪縮放；Ctrl + 左鍵拖曳平移（影像超出視窗時）。',viewerLocate:'定位框選',viewerHide:'隱藏框選',viewerShow:'顯示框選',viewerFullError:'瀏覽器無法開啟全螢幕。'});
Object.assign(I18N.en,{viewerFit:'Fit',viewerReset:'Reset image',viewerFull:'Full screen',viewerExitFull:'Exit full screen',viewerOpacity:'Box fill',viewerHint:'Ctrl + wheel to zoom; Ctrl + left-drag to pan enlarged images. Locate crowded labels from the findings list. Hide affects the viewer only.',viewerLocate:'Locate',viewerHide:'Hide box',viewerShow:'Show box',viewerFullError:'Full screen is unavailable.'});
init();
