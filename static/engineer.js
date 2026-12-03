(() => {
 const $=id=>document.getElementById(id), state={imageUrl:null};
 const api=async(path,options={})=>{const r=await fetch(path,options),d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.detail||d.error||`HTTP ${r.status}`);return d;};
 const fmt=(v,n=3)=>v==null||!Number.isFinite(Number(v))?'N/A':Number(v).toFixed(n),pct=v=>v==null?'N/A':`${(Number(v)*100).toFixed(2)}%`;
 const msg=(id,t,bad=false)=>{$(id).textContent=t||'';$(id).classList.toggle('error',bad);};
 async function health(){try{const h=await api('/health');$('healthDot').className='online';$('healthText').textContent=`Backend Online · ${h.version}`;}catch(e){$('healthDot').className='offline';$('healthText').textContent='Backend Offline';}}
 async function loadModels(){
  const [models,active]=await Promise.all([api('/api/models'),api('/api/models/active')]);
  $('modelSelect').innerHTML=models.map(m=>`<option value="${m.model_id}">${m.model_name} (${m.architecture})</option>`).join('');
  $('modelSelect').value=active.model_id;$('activeModelTag').textContent=`目前啟用：${active.model_name}`;
  $('modelDetails').innerHTML=[['模型 ID',active.model_id],['架構',active.architecture],['輸入尺寸',`${active.image_size} × ${active.image_size}`],['類別數',active.num_classes],['模型大小',`${fmt(active.model_size_mib * 1.048576,2)} MB`],['參數量',Number(active.parameters||0).toLocaleString()],['GFLOPs',fmt(active.gflops,2)],['最佳 Epoch',active.best_epoch??'N/A']].map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join('');
  await loadConfig();await loadMetrics(active.model_id);
 }
 async function activate(){const id=$('modelSelect').value;$('activateModel').disabled=true;$('activateModel').textContent='切換中…';try{await api('/api/models/activate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model_id:id})});await loadModels();msg('configMessage','正式模型已切換，模型資訊及驗證成果已更新。');}catch(e){msg('configMessage',`模型切換失敗：${e.message}`,true);await loadModels().catch(()=>{});}finally{$('activateModel').disabled=false;$('activateModel').textContent='套用正式模型';}}
 async function loadConfig(){const c=await api('/api/config');$('confidence').value=c.confidence;$('iou').value=c.iou;$('maxDet').value=c.max_det;$('testConf').value=c.confidence;$('testIou').value=c.iou;$('testMaxDet').value=c.max_det;labels();}
 function labels(){$('confValue').value=Number($('confidence').value).toFixed(2);$('iouValue').value=Number($('iou').value).toFixed(2);$('maxDetValue').value=$('maxDet').value;}
 async function save(){const d={confidence:Number($('confidence').value),iou:Number($('iou').value),max_det:Number($('maxDet').value)};if(!Number.isInteger(d.max_det)||d.max_det<1||d.max_det>100){msg('configMessage','Max Detection 必須是 1–100 的整數。',true);return;}try{const r=await api('/update_config',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});msg('configMessage',`已儲存正式設定：Confidence ${r.config.confidence}、IoU ${r.config.iou}、Max Det ${r.config.max_det}。`);}catch(e){msg('configMessage',`設定更新失敗：${e.message}`,true);}}
 async function reset(){try{await api('/api/config/reset',{method:'POST'});await loadConfig();msg('configMessage','已恢復後端預設參數（不會切換正式模型）。');}catch(e){msg('configMessage',`恢復失敗：${e.message}`,true);}}
 async function loadMetrics(id){
  const d=await api(`/api/metrics/${encodeURIComponent(id)}`),s=d.summary||{},v=s.validation_metrics||{},t=s.training_info||{};
  $('metricCards').innerHTML=[['Precision',pct(v.precision)],['Recall',pct(v.recall)],['mAP@50',pct(v.map50)],['mAP@50:95',pct(v.map50_95)]].map(([a,b])=>`<article class="metric"><span>${a}</span><strong>${b}</strong></article>`).join('');
  $('trainingInfo').innerHTML=[['預定 Epoch',t.planned_epochs],['實際 Epoch',t.actual_epochs],['最佳 Epoch',t.best_epoch],['Batch Size',t.batch_size],['Optimizer',t.optimizer],['Patience',t.patience],['Dataset',t.dataset]].map(([a,b])=>`<div><span>${a}</span><strong>${b??'N/A'}</strong></div>`).join('');
  $('metricsSource').textContent=`資料來源：${s.metrics_source||'Backend metrics API'}`;
  chart('lossChart',d.training_history||[],[['train_box_loss','Train box'],['train_cls_loss','Train cls'],['train_dfl_loss','Train dfl'],['val_box_loss','Val box'],['val_cls_loss','Val cls'],['val_dfl_loss','Val dfl']]);
  chart('metricChart',d.training_history||[],[['precision','Precision'],['recall','Recall'],['map50','mAP50'],['map50_95','mAP50:95']]);
  $('classApBody').innerHTML=(d.per_class_ap||[]).map(x=>`<tr><td>${x.class_name}</td><td>${pct(x.ap50)}</td><td>${pct(x.ap50_95)}</td></tr>`).join('')||'<tr><td colspan="3">沒有可用的類別 AP 資料</td></tr>';
  $('curveF1').src=`/api/metrics/${encodeURIComponent(id)}/curves/f1`;$('curvePr').src=`/api/metrics/${encodeURIComponent(id)}/curves/pr`;$('curveResults').src=`/api/metrics/${encodeURIComponent(id)}/curves/results`;
 }
 function chart(id,rows,series){const c=$(id),x=c.getContext('2d'),w=Math.max(c.clientWidth*2,600),h=300;c.width=w;c.height=h;x.clearRect(0,0,w,h);const p={l:48,r:18,t:18,b:35},pw=w-p.l-p.r,ph=h-p.t-p.b;x.strokeStyle='#29364a';x.fillStyle='#9eacc1';x.font='22px sans-serif';for(let i=0;i<=4;i++){let y=p.t+ph*i/4;x.beginPath();x.moveTo(p.l,y);x.lineTo(w-p.r,y);x.stroke();}const vals=rows.flatMap(r=>series.map(s=>r[s[0]])).filter(v=>v!=null&&Number.isFinite(Number(v))).map(Number);if(!vals.length){x.fillText('No training history',p.l+20,p.t+ph/2);return;}let min=Math.min(0,...vals),max=Math.max(...vals);if(max===min)max=min+1;const colors=['#61d6c5','#f0b45b','#8aa8ff','#f17c91','#b59cff','#83c9ed'];series.forEach((s,j)=>{x.strokeStyle=colors[j%colors.length];x.lineWidth=3;x.beginPath();let started=false;rows.forEach((r,i)=>{let v=Number(r[s[0]]);if(r[s[0]]==null||!Number.isFinite(v))return;let px=p.l+(rows.length<=1?0:i/(rows.length-1))*pw,py=p.t+(max-v)/(max-min)*ph;if(!started){x.moveTo(px,py);started=true;}else x.lineTo(px,py);});x.stroke();});x.fillStyle='#aab7c9';x.fillText(`Epoch 1–${rows[rows.length-1]?.epoch??rows.length}`,p.l,h-7);}
 function showResult(data){const r=data.result||{},ds=r.detections||[],c=$('resultCanvas'),ctx=c.getContext('2d'),img=new Image();img.onload=()=>{c.width=img.naturalWidth;c.height=img.naturalHeight;ctx.drawImage(img,0,0);ds.forEach(d=>{let b=d.bbox||{},x=+b.x_min||0,y=+b.y_min||0,w=(+b.x_max||0)-x,h=(+b.y_max||0)-y;ctx.strokeStyle='#42e0c0';ctx.lineWidth=Math.max(2,c.width/450);ctx.strokeRect(x,y,w,h);let label=`${d.class_name} ${(Number(d.confidence)*100).toFixed(1)}%`;ctx.font=`${Math.max(14,c.width/55)}px sans-serif`;let tw=ctx.measureText(label).width,bh=Math.max(24,c.width/45);ctx.fillStyle='#42e0c0';ctx.fillRect(x,y-bh,tw+12,bh);ctx.fillStyle='#07131d';ctx.fillText(label,x+6,y-6);});$('emptyCanvas').hidden=true;};img.src=state.imageUrl;
  $('resultStats').innerHTML=[['偵測數量',r.detection_count??ds.length],['使用模型',r.model_id||'N/A'],['前處理',`${fmt(r.speed?.preprocess_ms,2)} ms`],['模型推論',`${fmt(r.speed?.inference_ms,2)} ms`],['後處理',`${fmt(r.speed?.postprocess_ms,2)} ms`],['總處理時間',`${fmt(r.speed?.total_ms,2)} ms`]].map(([a,b])=>`<div><span>${a}</span><strong>${b}</strong></div>`).join('');
  $('detectionsBody').innerHTML=ds.map(d=>{let b=d.bbox||{};return `<tr><td>${d.class_name}</td><td>${(Number(d.confidence)*100).toFixed(2)}%</td><td>${[b.x_min,b.y_min,b.x_max,b.y_max].map(v=>fmt(v,1)).join(', ')}</td></tr>`;}).join('')||'<tr><td colspan="3">沒有高於門檻的偵測結果</td></tr>';}
 async function run(){const f=$('testFile').files[0];if(!f)return;const conf=Number($('testConf').value),iou=Number($('testIou').value),max_det=Number($('testMaxDet').value);if(![conf,iou].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||!Number.isInteger(max_det)||max_det<1||max_det>100){msg('testMessage','Confidence / IoU 必須為 0–1，Max Det 必須為 1–100 整數。',true);return;}const fd=new FormData();fd.append('file',f,f.name);$('runTest').disabled=true;$('testFile').disabled=true;msg('testMessage','影像上傳及推論中…');try{const d=await api(`/predict?conf=${conf}&iou=${iou}&max_det=${max_det}`,{method:'POST',body:fd});if(!d.success)throw new Error(d.error||'Inference failed');showResult(d);msg('testMessage',`推論完成：${d.filename} · Confidence threshold ${d.confidence_threshold}`);}catch(e){msg('testMessage',`推論失敗：${e.message}`,true);}finally{$('testFile').disabled=false;$('runTest').disabled=false;}}
 $('confidence').addEventListener('input',labels);$('iou').addEventListener('input',labels);$('maxDet').addEventListener('input',labels);
 $('activateModel').addEventListener('click',activate);$('saveConfig').addEventListener('click',save);$('resetConfig').addEventListener('click',reset);$('refreshAll').addEventListener('click',()=>loadModels().catch(e=>msg('configMessage',e.message,true)));$('runTest').addEventListener('click',run);
 $('testFile').addEventListener('change', () => {
   const f = $('testFile').files[0];
   const canvas = $('resultCanvas');
   const ctx = canvas.getContext('2d');
   const empty = $('emptyCanvas');
   $('runTest').disabled = true;
   if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
   state.imageUrl = f ? URL.createObjectURL(f) : null;
   empty.hidden = false;
   canvas.width = 1;
   canvas.height = 1;
   $('resultStats').innerHTML = '';
   $('detectionsBody').innerHTML = '<tr><td colspan="3">尚未執行推論</td></tr>';
   msg('testMessage', '');
   if (!f) return;
   const previewUrl = state.imageUrl;
   const img = new Image();
   img.onload = () => {
     if (state.imageUrl !== previewUrl) return;
     canvas.width = img.naturalWidth;
     canvas.height = img.naturalHeight;
     ctx.drawImage(img, 0, 0);
     empty.hidden = true;
     $('runTest').disabled = false;
     msg('testMessage', '影像已載入，等待執行推論。');
   };
   img.onerror = () => {
     if (state.imageUrl !== previewUrl) return;
     msg('testMessage', '無法讀取影像，請選擇有效的 PNG、JPG 或 JPEG。', true);
   };
   img.src = previewUrl;
 });
 health();loadModels().catch(e=>{$('healthDot').className='offline';$('healthText').textContent=`API 錯誤：${e.message}`;});setInterval(health,15000);
})();