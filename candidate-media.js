'use strict';
let avatarFieldSequence=0;
function avatarField(){const fieldId='candidateAvatar_'+(++avatarFieldSequence);return `<div class="field full"><label for="${fieldId}">Ảnh đại diện (không bắt buộc)</label><input class="input" id="${fieldId}" name="avatarFile" type="file" accept="image/jpeg,image/png,image/webp"><small>JPG, PNG hoặc WebP · Tối đa 5 MB. Ảnh chỉ dùng cho hồ sơ tuyển dụng.</small><img class="avatar-preview" data-avatar-preview alt="Ảnh đại diện bạn đã chọn" hidden><p class="error" data-avatar-error role="alert"></p><button class="button" type="button" data-clear-avatar hidden>Bỏ ảnh đã chọn</button></div>`;}
function bindAvatarPicker(form){
  const input=form.querySelector('[name=avatarFile]');if(!input)return;
  const preview=form.querySelector('[data-avatar-preview]'),error=form.querySelector('[data-avatar-error]'),clear=form.querySelector('[data-clear-avatar]');
  input.addEventListener('change',()=>{if(form._avatarPreviewURL)URL.revokeObjectURL(form._avatarPreviewURL);form._avatarPreviewURL=null;error.textContent='';preview.hidden=true;clear.hidden=true;const file=input.files[0];if(!file)return;
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){error.textContent='Chọn ảnh JPG, PNG hoặc WebP không quá 5 MB.';input.value='';return;}
    form._avatarPreviewURL=URL.createObjectURL(file);preview.src=form._avatarPreviewURL;preview.hidden=false;clear.hidden=false;
  });
  clear.onclick=()=>{if(form._avatarPreviewURL)URL.revokeObjectURL(form._avatarPreviewURL);input.value='';preview.removeAttribute('src');preview.hidden=true;clear.hidden=true;error.textContent='';};
}
async function avatarPayload(form){
  const file=form.querySelector('[name=avatarFile]')?.files[0];if(!file)return undefined;
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024)throw Error('Ảnh cần là JPG, PNG hoặc WebP không quá 5 MB.');
  const url=URL.createObjectURL(file);
  try{
    const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Không đọc được ảnh. Vui lòng chọn ảnh khác.'));img.src=url;});
    if(img.naturalWidth*img.naturalHeight>50000000)throw Error('Ảnh quá lớn. Vui lòng chọn ảnh có độ phân giải nhỏ hơn.');
    const ratio=Math.min(1,800/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
    const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    let encoded=canvas.toDataURL('image/jpeg',.84);if(encoded.length>400000)encoded=canvas.toDataURL('image/jpeg',.65);if(encoded.length>400000)throw Error('Ảnh vẫn quá lớn sau khi tối ưu. Vui lòng chọn ảnh khác.');
    return {mime:'image/jpeg',base64:encoded.split(',')[1]};
  }finally{URL.revokeObjectURL(url);}
}
function candidateAvatar(c,extra=''){
  let src='';if(window.DK_ONLINE&&c.avatar?.key)src='/api/candidates/'+encodeURIComponent(c.id)+'/avatar?v='+encodeURIComponent(c.version||1);
  else if(!window.DK_ONLINE&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(c.avatarData||''))src=c.avatarData;
  return `<span class="avatar ${esc(extra)}">${src?`<img src="${esc(src)}" alt="Ảnh đại diện ${esc(c.name)}" loading="lazy">`:esc(initials(c.name))}</span>`;
}
function contactPanel(c){
  const zalo=c.zaloPhone||c.phone||'',draft=invitationText(c);
  const records=(c.contactEvents||[]).slice(-5).reverse();
  return `<section class="detail-section contact-panel"><h3>Liên hệ ứng viên qua Zalo</h3><p>Số Zalo: <strong>${esc(zalo||'Chưa có số liên hệ')}</strong>. ${c.preferredContact==='Điện thoại'?'Ứng viên ưu tiên gọi điện; hãy thống nhất trước khi liên hệ Zalo.':''}</p><p class="help-text">Soạn từ thông tin đã lưu trong hồ sơ. Lưu lịch hẹn trước khi tạo lời mời có ngày giờ cụ thể.</p><form id="contactForm"><label class="field">Nội dung lời mời<textarea name="message" id="contactMessage" maxlength="4000" rows="7" required>${esc(draft)}</textarea></label><div class="contact-actions"><button class="button" type="button" id="copyZaloPhone" ${!zalo?'disabled':''}>Sao chép số Zalo</button><button class="button" type="button" id="copyInvitation">Sao chép lời mời</button><a class="button" href="https://chat.zalo.me/" target="_blank" rel="noopener noreferrer">Mở Zalo Web</a></div><p class="help-text">Tìm và xác nhận đúng ứng viên trên Zalo, dán nội dung và tự bấm gửi. Các nút trên không tự gửi tin.</p><label class="checkbox-label"><input type="checkbox" name="confirmed" required>Tôi xác nhận đã tự gửi nội dung này cho đúng ứng viên qua Zalo.</label><p id="contactStatus" class="help-text" role="status"></p><button class="button primary" type="submit">Lưu xác nhận đã liên hệ</button></form>${records.length?`<div class="contact-records"><h3>Lịch sử liên hệ</h3>${records.map(r=>`<p>${esc(fmt(r.at))} · ${esc(r.actor||'HR')}<br><strong>HR xác nhận đã gửi qua Zalo</strong><br>${esc(r.message)}</p>`).join('')}</div>`:''}</section>`;
}
function invitationText(c){
  let timing='Bạn vui lòng phản hồi khung giờ thuận tiện để mình thống nhất lịch gặp nhé.';
  if(c.appointment){const m=c.appointment.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/);if(m)timing='Thời gian đề xuất: '+m[4]+' ngày '+m[3]+'/'+m[2]+'/'+m[1]+' (giờ Việt Nam). Bạn vui lòng xác nhận giúp bên mình nhé.';}
  return 'Chào '+c.name+', mình liên hệ từ bộ phận tuyển dụng Công Ty TNHH Điểm Khởi - SK. Bên mình đã xem hồ sơ ứng tuyển '+jobName(c.role)+' của bạn và muốn mời bạn trao đổi thêm về công việc.\n\n'+timing+(c.place?'\nĐịa điểm/cách tham gia: '+c.place:'')+'\n\nMã hồ sơ: '+c.id+'. Bạn có thể phản hồi các câu hỏi cần được giải đáp trước buổi gặp. Cảm ơn bạn!';
}
function bindCandidateContact(c){
  const f=$('#contactForm');if(!f?.querySelector)return;
  if(window.DK_ONLINE&&!canEditCandidates()){f.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=true);return;}
  async function copy(value){try{await navigator.clipboard.writeText(value);$('#contactStatus').textContent='Đã sao chép. Chưa gửi tin qua Zalo.';}catch{$('#contactStatus').textContent='Không sao chép tự động được. Anh chọn nội dung trong ô và sao chép thủ công.';}}
  $('#copyZaloPhone').onclick=()=>copy(c.zaloPhone||c.phone||'');$('#copyInvitation').onclick=()=>copy($('#contactMessage').value);
  f.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));if(!d.confirmed||!d.message.trim())return;const button=f.querySelector('[type=submit]');button.disabled=true;
    try{
      if(window.DK_ONLINE){const r=await remote('/api/candidates/'+encodeURIComponent(c.id)+'/contact-events',{method:'POST',body:JSON.stringify({expectedVersion:c.version,message:d.message,confirmed:true})});const i=state.candidates.findIndex(x=>x.id===c.id);if(i>=0)state.candidates[i]=r.candidate;}
      else{const event={at:new Date().toISOString(),actor:'HR bản mẫu',channel:'zalo',status:'hr_confirmed_sent',message:d.message.trim()};c.contactEvents=[...(c.contactEvents||[]),event];c.history.push({at:event.at,text:'HR xác nhận đã liên hệ Zalo (bản mẫu).'});if(!save())throw Error('Chưa lưu được xác nhận vào trình duyệt.');}
      openCandidate(c.id);$('#contactStatus').textContent='Đã lưu xác nhận của HR. Chưa có xác nhận phát hoặc nhận tự động từ Zalo.';
    }catch(err){$('#contactStatus').textContent=err.message;}finally{button.disabled=false;}
  });
}
function avatarEditPanel(c){return window.DK_ONLINE&&canEditCandidates()?`<details class="detail-section"><summary>Cập nhật ảnh đại diện</summary><form id="avatarEditForm">${avatarField()}<p id="avatarSaveError" class="error" role="alert"></p><button type="submit" class="button">Lưu ảnh đại diện</button></form></details>`:'';}
function bindAvatarEdit(c){const f=$('#avatarEditForm');if(!f?.querySelector)return;bindAvatarPicker(f);f.addEventListener('submit',async e=>{e.preventDefault();const button=f.querySelector('[type=submit]');button.disabled=true;try{const avatar=await avatarPayload(f);if(!avatar)throw Error('Vui lòng chọn ảnh trước khi lưu.');const r=await remote('/api/candidates/'+encodeURIComponent(c.id)+'/avatar',{method:'PUT',body:JSON.stringify({expectedVersion:c.version,avatar})});const i=state.candidates.findIndex(x=>x.id===c.id);if(i>=0)state.candidates[i]=r.candidate;openCandidate(c.id);toast('Đã lưu ảnh đại diện.');}catch(err){$('#avatarSaveError').textContent=err.message;}finally{button.disabled=false;}});}
