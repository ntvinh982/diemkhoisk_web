'use strict';
let currentMember=null,onlineReady=false,onlineBusy=false,syncTimer;
const ROLE_LABELS={owner:'Chủ sở hữu',admin:'Quản trị',recruiter:'Tuyển dụng',viewer:'Chỉ xem'};
const canEditCandidates=()=>['owner','admin','recruiter'].includes(currentMember?.role);
const canEditContent=()=>['owner','admin'].includes(currentMember?.role);
async function remote(path,options={}){
  const headers={'Accept':'application/json',...options.headers};
  if(options.body){headers['Content-Type']='application/json';headers['X-DK-Request']='1';}
  let r;try{r=await fetch(path,{...options,headers,credentials:'same-origin',cache:'no-store'});}catch{throw Error('Mất kết nối máy chủ. Thao tác chưa được xác nhận; dữ liệu chưa chuyển sang lưu cục bộ.');}
  let data;try{data=await r.json();}catch{throw Error('Máy chủ trả dữ liệu không hợp lệ.');}
  if(!r.ok)throw Object.assign(Error(data.error||'Không thực hiện được yêu cầu.'),{status:r.status});
  return data;
}
async function bootOnline(){
  try{
    const [content,session]=await Promise.all([remote('/api/content'),remote('/api/session')]);
    recruitmentContent=content;currentMember=session.user;
    state=currentMember?.role?await remote('/api/candidates'):{version:1,candidates:[]};
    onlineReady=true;
    if(!location.hash)location.hash=currentMember?.role?'tong-quan':'ung-tuyen';
    render();syncChrome();
    syncTimer=setInterval(syncOnline,5000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncOnline();});
  }catch(e){$('#main').innerHTML=`<section class="form-panel"><h1>Chưa kết nối được ứng dụng</h1><p class="error">${esc(e.message)}</p><button class="button" id="retryOnline">Thử kết nối lại</button></section>`;$('#retryOnline').onclick=bootOnline;}
}
function onlineRouteGate(route){
  if(!onlineReady)return true;
  if(route!=='ung-tuyen'&&!currentMember?.role){renderLogin();return true;}
  if(route==='thung-rac'&&!canManagePayroll()){renderDenied();return true;}
  if(['cai-dat','video-thuc-te'].includes(route)&&!canEditContent()){renderDenied();return true;}
  if(route==='tai-khoan'){if(currentMember?.role==='owner')renderMembers();else renderDenied();return true;}
  return false;
}
function syncChrome(){
  if(!window.DK_ONLINE)return;
  document.body.dataset.mode='online';document.body.dataset.memberRole=currentMember?.role||'public';
  document.querySelectorAll('[data-nav]').forEach(el=>{el.hidden=!currentMember?.role||(el.dataset.nav==='cai-dat'&&!canEditContent())||(el.dataset.nav==='tai-khoan'&&currentMember?.role!=='owner');});
  document.querySelectorAll('[data-add]').forEach(el=>el.hidden=!canEditCandidates());
  $('#exportBtn').hidden=!currentMember?.role;
  const badge=document.querySelector('.demo-badge');if(badge)badge.textContent='TRỰC TUYẾN · DỮ LIỆU DÙNG CHUNG';
  let profile=$('#onlineProfile');if(!profile){profile=document.createElement('div');profile.id='onlineProfile';profile.className='online-profile';document.querySelector('.top-actions').append(profile);}
  profile.innerHTML=currentMember?`<span>${esc(currentMember.name||currentMember.email)}${currentMember.role?' · '+ROLE_LABELS[currentMember.role]:' · Chưa được cấp quyền'}</span><a href="/signout-with-chatgpt?return_to=%2F" target="_top">Đăng xuất</a>`:'<a href="/signin-with-chatgpt?return_to=%2F%23tong-quan" target="_top">Đăng nhập quản lý</a>';
  $('#storageNotice').textContent='Kết nối máy chủ · Hồ sơ và nội dung được lưu dùng chung. Cập nhật tự động mỗi 5 giây.';
  document.querySelectorAll('.public-intro .help-text').forEach(el=>{if(el.textContent.includes('Nội dung tuyển dụng là bản nháp'))el.textContent='Bạn có thể đọc FAQ và trao đổi thêm trước khi quyết định ứng tuyển.';});
}
function renderLogin(){
  $('#main').innerHTML=`<section class="login-panel"><span class="eyebrow">ĐIỂM KHỞI - SK · KHÔNG GIAN QUẢN LÝ</span><h1>${currentMember?'Tài khoản chưa được cấp quyền':'Đăng nhập để quản lý tuyển dụng'}</h1><p>${currentMember?'Chủ sở hữu cần cấp quyền cho email '+esc(currentMember.email)+'.':'Sử dụng tài khoản ChatGPT đã được chủ sở hữu cấp quyền. Ứng viên không cần đăng nhập để nộp hồ sơ.'}</p>${!currentMember?'<a class="button primary" href="/signin-with-chatgpt?return_to=%2F%23tong-quan" target="_top">Đăng nhập bằng ChatGPT</a>':''}<a class="button" href="#ung-tuyen">Xem trang ứng tuyển</a></section>`;
}
function renderDenied(){$('#main').innerHTML='<section class="login-panel"><h1>Bạn chưa có quyền vào mục này</h1><p>Liên hệ chủ sở hữu nếu cần thay đổi quyền.</p><a class="button" href="#tong-quan">Về tổng quan</a></section>';}
async function syncOnline(){
  if(onlineBusy||document.hidden||videoUploadBusy)return;onlineBusy=true;
  try{
    const session=await remote('/api/session');const changedRole=currentMember?.role!==session.user?.role;currentMember=session.user;
    const [content,candidates]=await Promise.all([remote('/api/content'),currentMember?.role?remote('/api/candidates'):Promise.resolve({version:1,candidates:[]})]);
    const changed=JSON.stringify(state.candidates)!==JSON.stringify(candidates.candidates);state=candidates;
    if(content.revision!==recruitmentContent.revision){recruitmentContent=content;const note=$('#screeningStatus');if(note)note.textContent='Nội dung vừa cập nhật. Tải lại trang và kiểm tra lại trước khi gửi.';else if(!document.querySelector('dialog[open]'))render();}
    if(changedRole){document.querySelectorAll('dialog[open]').forEach(d=>d.close());render();}
    else if(changed&&!$('#applicationForm')&&!document.querySelector('dialog[open]')&&!$('#memberForm'))render();
    syncChrome();$('#storageNotice').textContent='Đã đồng bộ lúc '+new Intl.DateTimeFormat('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date())+' · Tự cập nhật mỗi 5 giây.';
  }catch(e){$('#storageNotice').textContent='Chưa đồng bộ được: '+e.message;}finally{onlineBusy=false;}
}
async function writeOnlineContent(next){
  const saved=await remote('/api/content',{method:'PUT',body:JSON.stringify(next)});recruitmentContent=saved;return saved;
}
async function submitOnlineIntake(form,data,internal){
  const answers={};for(const q of activeScreening())answers[q.id]=data['screen_'+q.id]||'';
  const requestId=form.dataset.requestId||(form.dataset.requestId=crypto.randomUUID());
  const avatar=await avatarPayload(form);
  const payload={...data,avatar,consent:!!data.consent,answers,contentRevision:Number(form.dataset.contentRevision),requestId};delete payload.avatarFile;
  const result=await remote(internal?'/api/candidates':'/api/apply',{method:'POST',body:JSON.stringify(payload)});
  if(internal){state=await remote('/api/candidates');$('#addDialog').close();render();toast('Đã tiếp nhận hồ sơ trên máy chủ.');}
  else{$('#applicationPanel').innerHTML=`<div class="success-box"><span class="eyebrow">ĐÃ NHẬN HỒ SƠ</span><h2 id="applicationTitle">Cảm ơn bạn đã ứng tuyển!</h2><p>Mã hồ sơ: <strong>${esc(result.id)}</strong></p><p>Hồ sơ đã được lưu tại Công Ty TNHH Điểm Khởi - SK. Bộ phận tuyển dụng sẽ liên hệ để trao đổi công việc và thống nhất bước tiếp theo.</p><button class="button" id="anotherApplication">Về biểu mẫu</button></div>`;$('#anotherApplication').onclick=renderPublic;$('#applicationPanel').scrollIntoView({block:'start'});}
  syncChrome();
}
async function saveOnlineCandidate(c,patch){
  const r=await remote('/api/candidates/'+encodeURIComponent(c.id),{method:'PATCH',body:JSON.stringify({expectedVersion:c.version,patch})});
  const index=state.candidates.findIndex(x=>x.id===c.id);if(index>=0)state.candidates[index]=r.candidate;
  $('#candidateDialog').close();render();toast('Đã lưu hồ sơ trên máy chủ.');
}
async function renderMembers(){
  $('#main').innerHTML=header('PHÂN QUYỀN QUẢN TRỊ','Tài khoản và quyền.','Chỉ chủ sở hữu được cấp hoặc thu hồi quyền truy cập.',false)+'<p>Đang tải danh sách…</p>';
  try{
    const data=await remote('/api/members');
    $('#main').innerHTML=header('PHÂN QUYỀN QUẢN TRỊ','Tài khoản và quyền.','Người được cấp quyền đăng nhập bằng tài khoản ChatGPT đúng email. Thao tác này không gửi email mời.',false)+`<section class="form-panel member-panel"><h2>Cấp hoặc cập nhật quyền</h2><form id="memberForm"><div class="form-grid"><label class="field">Email *<input class="input" name="email" type="email" required maxlength="254"></label><label class="field">Tên hiển thị<input class="input" name="name" maxlength="100"></label><label class="field">Vai trò<select name="role"><option value="admin">Quản trị</option><option value="recruiter">Tuyển dụng</option><option value="viewer">Chỉ xem</option></select></label><label class="field">Trạng thái<select name="active"><option value="true">Cho phép truy cập</option><option value="false">Thu hồi quyền</option></select></label></div><p class="help-text">Quản trị: hồ sơ và nội dung. Tuyển dụng: thêm, cập nhật hồ sơ. Chỉ xem: đọc hồ sơ. Chủ sở hữu quản lý toàn bộ và tài khoản.</p><p id="memberError" class="error" role="alert"></p><button class="button primary">Lưu quyền</button></form></section><section class="panel" style="margin-top:24px"><h2>Danh sách được cấp quyền</h2>${data.members.map(m=>`<div class="member-row"><div><strong>${esc(m.display_name||m.email)}</strong><p>${esc(m.email)}</p></div><span class="tag">${ROLE_LABELS[m.role]}</span><span class="tag ${m.active?'green':'warm'}">${m.active?'Đang cấp quyền':'Đã thu hồi'}</span>${m.role!=='owner'?`<button class="button" data-edit-member="${esc(m.email)}">Sửa quyền</button>`:''}</div>`).join('')}</section>`;
    document.querySelectorAll('[data-edit-member]').forEach(btn=>btn.onclick=()=>{const m=data.members.find(x=>x.email===btn.dataset.editMember),f=$('#memberForm');f.elements.email.value=m.email;f.elements.name.value=m.display_name;f.elements.role.value=m.role;f.elements.active.value=String(!!m.active);f.scrollIntoView({behavior:'smooth',block:'center'});});
    $('#memberForm').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));try{await remote('/api/members',{method:'POST',body:JSON.stringify({...d,active:d.active==='true'})});await renderMembers();toast('Đã cập nhật quyền trên máy chủ.');}catch(err){$('#memberError').textContent=err.message;}});
  }catch(e){$('#main').innerHTML=`<p class="error">${esc(e.message)}</p>`;}
}
