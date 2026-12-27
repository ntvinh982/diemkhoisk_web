'use strict';
const KEY = 'diem-khoi-recruitment-prototype-v1';
const STAGES = [
  {id:'new', name:'Hồ sơ mới', color:'#a8b296'},
  {id:'interview', name:'Phỏng vấn', color:'#a99e7d'},
  {id:'audition', name:'Thử LIVE', color:'#9a9e84'},
  {id:'accepted',name:'Trúng tuyển',color:'#438267'},
  {id:'training', name:'Đào tạo', color:'#8ca176'},
  {id:'onboard', name:'Đã nhận việc', color:'#73945e'},
  {id:'active', name:'Đang hoạt động', color:'#466c39'},
  {id:'archived', name:'Lưu trữ', color:'#aba99c'}
];
const JOBS = [
  {id:'trainee',name:'Học viên',icon:'✧',type:'Đào tạo Host',desc:'Bắt đầu từ con số 0, học kỹ năng livestream, trò chuyện và PK cùng đội ngũ hướng dẫn.',skills:'Tinh thần học hỏi · Giao tiếp · Tiếp thu góp ý',goal:'Đào tạo để phát triển thành Host/ Streamer'},
  {id:'host',name:'Host/ Streamer',icon:'✳',type:'Sáng tạo nội dung',desc:'Trò chuyện, biểu diễn và xây dựng cộng đồng qua nội dung LIVE. Có bước thử trước camera và đánh giá nhu cầu đào tạo.',skills:'Giao tiếp · Sáng tạo · Tiếp thu góp ý',goal:'Mục tiêu dự án: 100 host hoạt động'},
  {id:'operator',name:'Điều phối vận hành',icon:'◫',type:'Vận hành studio',desc:'Chuẩn bị lịch phát, phối hợp host, bàn giao ca và theo dõi sự cố. Bài thử tập trung vào cách tổ chức và xử lý tình huống.',skills:'Tổ chức · Phối hợp · Đọc báo cáo',goal:'Định biên cần công ty xác nhận'},
  {id:'recruiter',name:'Chuyên viên tuyển dụng',icon:'☷',type:'Nhân sự',desc:'Tiếp nhận, sàng lọc và hẹn phỏng vấn ứng viên. Theo dõi hành trình tuyển và phối hợp tiếp nhận nhân sự.',skills:'Phỏng vấn · Theo dõi hồ sơ · Giao tiếp',goal:'Định biên cần công ty xác nhận'},
  {id:'technician',name:'Kỹ thuật studio',icon:'◈',type:'Kỹ thuật',desc:'Chuẩn bị và kiểm tra hình, tiếng, đường truyền. Ghi nhật ký và phối hợp xử lý các sự cố trong ca.',skills:'Âm thanh · Ánh sáng · Xử lý sự cố',goal:'Định biên cần công ty xác nhận'}
];
const APPLICATION_JOBS = JOBS.filter(j=>['trainee','host'].includes(j.id));
const SOURCES = ['Facebook','TikTok','Giới thiệu','Trường học','Trang ứng tuyển','Nguồn khác'];
const CRITERIA = ['Giao tiếp rõ ràng','Xử lý tình huống','Chuẩn bị nội dung','Tiếp thu góp ý','Đáp ứng lịch làm việc'];
const $ = s => document.querySelector(s);
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jobName = id => JOBS.find(j=>j.id===id)?.name || id;
const stageName = id => STAGES.find(s=>s.id===id)?.name || id;
const initials = name => name.trim().split(/\s+/).slice(-2).map(w=>w[0]||'').join('').toUpperCase();
const fmt = date => date ? new Intl.DateTimeFormat('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(date)) : 'Chưa hẹn';
const shortDate = date => date ? new Intl.DateTimeFormat('vi-VN',{day:'2-digit',month:'2-digit'}).format(new Date(date)) : '';
const options = (arr, current, value='id', label='name') => arr.map(x=>`<option value="${esc(x[value])}" ${current===x[value]?'selected':''}>${esc(x[label])}</option>`).join('');
let canPersist = true;
let filters = {q:'', role:'', source:'', stage:'', screening:'',tag:''};
let view = 'board';
let publicRole = 'trainee';
let toastTimer;

function demoData(){
  const rows = [
    ['DK-001','Ứng viên Minh Anh','host','new','Facebook','Cần Thơ','Chưa có kinh nghiệm','Trò chuyện, ca hát'],
    ['DK-002','Ứng viên Gia Hân','host','new','Trường học','Cần Thơ','Chưa có kinh nghiệm','Giao tiếp trước camera'],
    ['DK-003','Ứng viên Tuấn Khang','operator','new','Giới thiệu','Cần Thơ','Có kinh nghiệm','Điều phối và báo cáo'],
    ['DK-004','Ứng viên Thảo Vy','host','interview','TikTok','Cần Thơ','Có kinh nghiệm','Nội dung cá nhân'],
    ['DK-005','Ứng viên Phương Linh','host','interview','Facebook','Vĩnh Long','Chưa có kinh nghiệm','Biểu diễn, giao tiếp'],
    ['DK-006','Ứng viên Hoàng Nam','technician','interview','Giới thiệu','Cần Thơ','Có kinh nghiệm','Âm thanh, ánh sáng'],
    ['DK-007','Ứng viên Bảo Ngọc','host','audition','TikTok','Cần Thơ','Có kinh nghiệm','Kể chuyện, ca hát'],
    ['DK-008','Ứng viên Trúc Mai','host','audition','Trường học','Cần Thơ','Chưa có kinh nghiệm','Trò chuyện theo chủ đề'],
    ['DK-009','Ứng viên Khánh An','host','training','Facebook','Cần Thơ','Chưa có kinh nghiệm','Tương tác khán giả'],
    ['DK-010','Ứng viên Yến Nhi','host','training','Giới thiệu','Cần Thơ','Có kinh nghiệm','LIVE nhóm'],
    ['DK-011','Ứng viên Thanh Trúc','host','onboard','Trường học','Cần Thơ','Chưa có kinh nghiệm','Nội dung giải trí'],
    ['DK-012','Ứng viên Ngọc Anh','host','active','Facebook','Cần Thơ','Có kinh nghiệm','Trò chuyện'],
    ['DK-013','Ứng viên Mai Chi','host','active','TikTok','Cần Thơ','Có kinh nghiệm','Biểu diễn'],
    ['DK-014','Ứng viên Quỳnh Anh','recruiter','active','Giới thiệu','Cần Thơ','Có kinh nghiệm','Phỏng vấn, sàng lọc']
  ];
  return {version:1, candidates:rows.map((r,i)=>({id:r[0],name:r[1],role:r[2],stage:r[3],source:r[4],city:r[5],experience:r[6],talent:r[7],phone:'',tiktok:'',shift:'Cần trao đổi',owner:'Chưa phân công',appointment:i===3?'2026-12-10T09:00':i===4?'2026-12-10T10:00':i===6?'2026-12-11T14:00':'',appointmentType:i===6?'Thử LIVE':'Phỏng vấn',place:'Studio Cần Thơ (minh họa)',notes:'Hồ sơ giả lập để thử giao diện. Không phải ứng viên thật.',scores:['','','','',''],evidence:'',archiveReason:'',activeDate:r[3]==='active'?'2026-12-09':'',created:'2026-12-09T08:00:00+07:00',history:[{at:'2026-12-09T08:00:00+07:00',text:'Tạo hồ sơ minh họa.'}]}))};
}
function load(){
  try{
    const saved=localStorage.getItem(KEY);
    if(!saved) return demoData();
    const parsed=JSON.parse(saved);
    if(parsed.version!==1 || !Array.isArray(parsed.candidates) || parsed.candidates.some(c=>!c.id || typeof c.name!=='string' || !JOBS.some(j=>j.id===c.role) || !STAGES.some(s=>s.id===c.stage) || !Array.isArray(c.history) || !Array.isArray(c.scores))) throw new Error('invalid');
    return parsed;
  }catch(e){
    canPersist=false;
    $('#storageNotice').textContent='Không đọc được bộ nhớ trình duyệt. Thao tác chỉ giữ trong phiên này; xuất CSV trước khi đóng. Dữ liệu cũ chưa bị ghi đè.';
    return demoData();
  }
}
let state = window.DK_ONLINE ? {version:1,candidates:[]} : load();
function save(){
  if(!canPersist) return false;
  try{localStorage.setItem(KEY,JSON.stringify(state)); return true;}
  catch(e){canPersist=false;$('#storageNotice').textContent='Không lưu được vào trình duyệt. Thao tác chỉ giữ trong phiên này; hãy xuất CSV trước khi đóng.';return false;}
}
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),4200);}
function filtered(){
  const q=filters.q.trim().toLocaleLowerCase('vi');
  return state.candidates.filter(c=>(!q || [c.id,c.name,c.phone,c.city].some(v=>(v||'').toLocaleLowerCase('vi').includes(q))) && (!filters.tag||(c.tags||[]).some(t=>t.toLocaleLowerCase('vi').includes(filters.tag.toLocaleLowerCase('vi')))) && (!filters.role||c.role===filters.role) && (!filters.source||c.source===filters.source) && (!filters.screening||(c.screening?.result||'unknown')===filters.screening) && (filters.stage ? c.stage===filters.stage : c.stage!=='archived'));
}
function header(eyebrow,title,sub,action=true){return `<div class="page-heading"><div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${sub}</p></div>${action?'<div class="heading-actions"><a href="#ung-tuyen" class="button">Trang ứng tuyển</a><button class="button primary" data-add>＋ Thêm ứng viên</button></div>':''}</div>`;}
function stats(){
  const all=state.candidates.filter(c=>c.stage!=='archived');
  const active=all.filter(c=>c.role==='host'&&c.stage==='active').length;
  const training=all.filter(c=>c.role==='host'&&c.stage==='training').length;
  return `<section class="stats" aria-label="Thống kê tuyển dụng">
  <div class="stat"><div class="stat-top"><span>Hồ sơ đang theo dõi</span><span>☷</span></div><div class="stat-value">${all.length.toLocaleString('vi-VN')}</div><p class="stat-note">Tất cả vị trí · Không gồm lưu trữ</p></div>
  <div class="stat"><div class="stat-top"><span>Đang phỏng vấn / thử</span><span>◷</span></div><div class="stat-value">${all.filter(c=>['interview','audition'].includes(c.stage)).length}</div><p class="stat-note">Số hồ sơ trong hai giai đoạn</p></div>
  <div class="stat"><div class="stat-top"><span>Host đang đào tạo</span><span>✧</span></div><div class="stat-value">${training}</div><p class="stat-note">Theo dõi trước khi nhận việc</p></div>
  <div class="stat"><div class="stat-top"><span>Host đã hoạt động</span><span>↗</span></div><div class="stat-value">${active} <small>/ 100</small></div><p class="stat-note">Mục tiêu dự án · ${window.DK_ONLINE?'Số từ hồ sơ máy chủ':'Số hiện tại giả lập'}</p><div class="progress-track" role="progressbar" aria-label="Tiến độ minh họa tới mục tiêu 100 host" aria-valuenow="${Math.min(active,100)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${Math.min(active,100)}%"></span></div></div></section>`;
}
function card(c){return `<button class="candidate-card" data-open="${esc(c.id)}" aria-label="Xem hồ sơ ${esc(c.name)}"><div class="card-top">${candidateAvatar(c,'card-avatar')}<span class="candidate-code">${esc(c.id)}</span></div><strong>${esc(c.name.replace('Ứng viên ',''))}</strong><div class="role">${esc(jobName(c.role))}</div><div class="tags"><span class="tag">${esc(c.city)}</span>${tagsMarkup(c)}${c.screening?`<span class="tag ${c.screening.result==='ready'?'green':'warm'}">${esc(SCREEN_LABELS[c.screening.result]||SCREEN_LABELS.unknown)}</span>`:''}<span class="tag ${c.experience==='Có kinh nghiệm'?'warm':''}">${c.experience==='Có kinh nghiệm'?'Có kinh nghiệm':'Cần đào tạo'}</span></div><div class="card-footer"><span>${esc(c.source)}</span><span>${c.appointment?esc(shortDate(c.appointment))+' ◷':'Xem hồ sơ ↗'}</span></div></button>`;}
function board(rows){
  const stages=filters.stage?[STAGES.find(s=>s.id===filters.stage)].filter(Boolean):STAGES.filter(s=>s.id!=='archived');
  return `<div class="board" aria-label="Quy trình tuyển dụng">${stages.map(s=>{const list=rows.filter(c=>c.stage===s.id);return `<section class="column"><h3 class="column-title" style="--stage-color:${s.color}"><span class="dot"></span>${s.name}<b>${list.length}</b></h3>${list.map(card).join('')||'<div class="empty-column">Chưa có hồ sơ<br>trong giai đoạn này</div>'}</section>`;}).join('')}</div>`;
}
function table(rows){return `<div class="table-wrap"><table><thead><tr><th>ỨNG VIÊN</th><th>VỊ TRÍ</th><th>GIAI ĐOẠN</th><th>NGUỒN</th><th>PHỤ TRÁCH</th><th></th></tr></thead><tbody>${rows.map(c=>`<tr><td><div class="name-cell">${candidateAvatar(c,'card-avatar')}<span><strong>${esc(c.name)}</strong><small>${esc(c.id)} · ${esc(c.city)}</small></span></div></td><td>${esc(jobName(c.role))}</td><td><span class="tag ${c.stage==='active'?'green':''}">${stageName(c.stage)}</span></td><td>${esc(c.source)}</td><td>${esc(c.owner)}</td><td><button class="text-link" data-open="${esc(c.id)}">Chi tiết ↗</button></td></tr>`).join('')||'<tr><td colspan="6" class="empty">Không có hồ sơ phù hợp. Thử đổi bộ lọc.</td></tr>'}</tbody></table></div>`;}
function toolbar(){return `<div class="toolbar"><div class="filters"><label class="search-wrap"><span aria-hidden="true">⌕</span><span class="sr-only">Tìm tên, mã, số điện thoại</span><input class="input" id="search" type="search" placeholder="Tìm tên, mã, số điện thoại…" value="${esc(filters.q)}"></label><label><span class="sr-only">Lọc theo vị trí</span><select id="roleFilter"><option value="">Tất cả vị trí</option>${options(JOBS,filters.role)}</select></label><label><span class="sr-only">Lọc theo giai đoạn</span><select id="stageFilter"><option value="">Đang theo dõi</option>${options(STAGES,filters.stage)}</select></label><label><span class="sr-only">Lọc sàng lọc</span><select id="screeningFilter"><option value="">Tất cả nhãn sàng lọc</option>${Object.entries(SCREEN_LABELS).map(([id,name])=>`<option value="${id}" ${filters.screening===id?'selected':''}>${name}</option>`).join('')}</select></label><label><span class="sr-only">Lọc nguồn ứng viên</span><select id="sourceFilter"><option value="">Tất cả nguồn</option>${SOURCES.map(s=>`<option ${s===filters.source?'selected':''}>${s}</option>`).join('')}</select></label></div><label class="tag-filter"><span class="sr-only">Lọc thẻ</span><input class="input" id="tagFilter" placeholder="Lọc thẻ…" value="${esc(filters.tag)}"></label>${canManagePayroll()?'<a class="button" href="#thung-rac">Thùng rác</a>':''}<div class="view-switch" role="group" aria-label="Cách xem hồ sơ"><button data-view="board" class="${view==='board'?'active':''}" aria-pressed="${view==='board'}">◫ Quy trình</button><button data-view="list" class="${view==='list'?'active':''}" aria-pressed="${view==='list'}">☷ Danh sách</button></div></div>`;}
function results(){const rows=filtered();return `<div class="count-label" role="status">${rows.length} hồ sơ phù hợp · Nhấn vào hồ sơ để đánh giá và chuyển bước</div>${view==='board'?board(rows):table(rows)}`;}
function appointmentRow(c){const d=new Date(c.appointment);return `<div class="appointment-row"><div class="appointment-date">THÁNG ${d.getMonth()+1}<b>${d.getDate()}</b></div><div class="appointment-info"><strong>${esc(c.name)}</strong><p>${esc(c.appointmentType)} · ${esc(fmt(c.appointment))}<br>${esc(c.place||'Chưa xác định địa điểm')}<br>Phụ trách: ${esc(c.owner)}</p></div><button class="text-link" data-open="${esc(c.id)}">Chi tiết ↗</button></div>`;}
function appointments(){return state.candidates.filter(c=>c.appointment&&c.stage!=='archived').sort((a,b)=>a.appointment.localeCompare(b.appointment));}
function lowerPanels(){
  const rows=state.candidates.filter(c=>c.stage!=='archived');
  const sources=SOURCES.map(s=>({s,n:rows.filter(c=>c.source===s).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n);
  const max=Math.max(1,...sources.map(s=>s.n));
  return `<div class="lower-grid"><section class="panel"><div class="section-heading"><h2>Nguồn ứng viên</h2><span class="eyebrow">SỐ HỒ SƠ</span></div>${sources.map(x=>`<div class="source-row"><span>${x.s}</span><div class="source-bar"><span style="width:${x.n/max*100}%"></span></div><b>${x.n}</b></div>`).join('')||'<p class="empty">Chưa có hồ sơ đang theo dõi.</p>'}</section><section class="panel"><div class="section-heading"><h2>Lịch đã đặt</h2><a href="#lich-hen" class="text-link">Xem tất cả ↗</a></div>${appointments().slice(0,3).map(appointmentRow).join('')||'<p class="empty">Đặt lịch từ hồ sơ ứng viên.</p>'}</section></div>`;
}
function render(){
  const route=location.hash.slice(1)||((typeof currentMember!=='undefined'&&currentMember&&currentMember.role)?'tong-quan':'ung-tuyen');
  document.body.dataset.page=route;
  if(window.DK_ONLINE){queueMicrotask(syncChrome);if(onlineRouteGate(route))return;}
  const titles={'tong-quan':'Tổng quan','ung-vien':'Ứng viên','lich-hen':'Lịch phỏng vấn','vi-tri':'Vị trí tuyển dụng','ung-tuyen':'Trang ứng tuyển','cai-dat':'Cài đặt','tai-khoan':'Tài khoản','trung-tuyen':'Trúng tuyển','thung-rac':'Thùng rác','video-thuc-te':'Video thực tế'};
  $('#crumb').textContent=titles[route]||'Tổng quan';
  document.querySelectorAll('[data-nav]').forEach(a=>{a.classList.toggle('active',a.dataset.nav===route);if(a.dataset.nav===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  $('#navCount').textContent=state.candidates.filter(c=>c.stage!=='archived').length;
  $('#hiredCount').textContent=state.candidates.filter(isHiredCandidate).length;
  if(route==='trung-tuyen'){renderHired();return;}
  if(route==='thung-rac'){renderTrash();return;}
  if(route==='video-thuc-te'){renderVideoSettings();return;}
  if(route==='cai-dat'){renderSettings();$('#main').insertAdjacentHTML('afterbegin','<div class="video-settings-link"><a class="button" href="#video-thuc-te">Quản lý video thực tế</a></div>');return;}
  if(route==='ung-tuyen'){renderPublic();return;}
  if(route==='vi-tri'){renderJobs();return;}
  if(route==='lich-hen'){$('#main').innerHTML=header('KẾT NỐI VỚI ỨNG VIÊN','Mỗi cuộc gặp, một cơ hội.',(window.DK_ONLINE?'Đặt và đổi lịch trong từng hồ sơ.':'Lịch minh họa · Đặt và đổi lịch trong từng hồ sơ.'),false)+`<div class="callout">${window.DK_ONLINE?'Lịch được lưu dùng chung trên máy chủ. Chưa gửi thư mời hoặc thông báo cho ứng viên.':'Lịch chỉ được lưu trong bản mẫu. Chưa gửi thư mời, thông báo hay đồng bộ lịch bên ngoài.'}</div><section class="calendar-list">${appointments().map(appointmentRow).join('')||'<div class="empty">Chưa có lịch hẹn. Mở hồ sơ ứng viên để thêm lịch.</div>'}</section>`;return;}
  const overview=route!=='ung-vien';
  $('#main').innerHTML=header('XÂY DỰNG ĐỘI NGŨ ĐIỂM KHỞI - SK',overview?'Tài năng bắt đầu từ đây.':'Đúng người. Đúng hành trình.',overview?'Theo sát từng ứng viên, từ lần kết nối đầu tiên đến khi sẵn sàng lên LIVE.':'Tìm kiếm, đánh giá và đồng hành với từng ứng viên.')+(overview?`<section class="hero"><div class="hero-copy"><span class="eyebrow">CÙNG XÂY MỘT ĐỘI NGŨ SÁNG TẠO</span><h2>Khám phá tiềm năng.<br>Nuôi dưỡng tài năng.</h2><p>Quản lý hành trình tuyển dụng thống nhất, dành thêm thời gian để hiểu và phát triển từng người.</p></div><div class="hero-art" aria-hidden="true"><span class="spark">✳</span><span class="art-tag">MỖI TÀI NĂNG, MỘT KHỞI ĐẦU ↗</span></div></section>${stats()}`:'')+`<div class="section-heading"><div><h2>${overview?'Hành trình tuyển dụng':'Hồ sơ ứng viên'}</h2><p>Theo dõi từng giai đoạn · Quyết định tuyển do người phụ trách thực hiện</p></div>${overview?'<a class="text-link" href="#ung-vien">Tất cả ứng viên ↗</a>':''}</div>${toolbar()}<div id="results">${results()}</div>${overview?lowerPanels():''}`;
  bindFilters();
}
function bindFilters(){
  $('#search')?.addEventListener('input',e=>{filters.q=e.target.value;$('#results').innerHTML=results();});
  $('#tagFilter')?.addEventListener('input',e=>{filters.tag=e.target.value;$('#results').innerHTML=results();});
  ['role','source','stage','screening'].forEach(k=>$(`#${k}Filter`)?.addEventListener('change',e=>{filters[k]=e.target.value;$('#results').innerHTML=results();}));
}
function renderJobs(){
  $('#main').innerHTML=header('VỊ TRÍ & NHU CẦU','Xây đội ngũ, từng vị trí.','Hai vị trí đang tiếp nhận hồ sơ: Học viên và Host/ Streamer.',false)+`<div class="callout">Chọn Học viên nếu bạn muốn được đào tạo từ đầu, hoặc Host/ Streamer để trao đổi về vị trí livestream giải trí.</div><div class="job-grid">${APPLICATION_JOBS.map(j=>`<article class="job-card"><span class="job-icon" aria-hidden="true">${j.icon}</span><div class="tags"><span class="tag">${j.type}</span><span class="tag green">Đang tuyển</span></div><h2>${j.name}</h2><p>${j.desc}</p><span class="tag">${j.skills}</span><div class="job-card-bottom"><span>${state.candidates.filter(c=>c.role===j.id&&c.stage!=='archived').length} hồ sơ · ${j.goal}</span><button class="text-link" data-apply="${j.id}">Xem ứng tuyển ↗</button></div></article>`).join('')}</div>`;
}
function intakeForm(id,internal=false){
  const required=`<div class="form-grid"><label class="field full">Vị trí ứng tuyển *<select name="role" required>${options(internal?JOBS:APPLICATION_JOBS,publicRole)}</select></label><label class="field">Họ và tên *<input class="input" name="name" autocomplete="name" required maxlength="100" placeholder="Họ và tên của bạn"></label><label class="field">Số điện thoại *<input class="input" name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="Số điện thoại liên hệ"></label><label class="field">Ngày sinh hoặc năm sinh<input class="input" name="birth" inputmode="numeric" maxlength="10" pattern="(\d{1,2}/\d{1,2}/)?(19|20)\d{2}" title="Nhập ngày/tháng/năm (ví dụ 25/12/2001) hoặc chỉ năm sinh (ví dụ 2001)" autocomplete="bday" placeholder="25/12/2001 hoặc chỉ nhập 2001"></label><label class="field">Tỉnh / thành phố *<input class="input" name="city" autocomplete="address-level1" required maxlength="80" placeholder="Ví dụ: Cần Thơ"></label><label class="field">Bạn biết đến Điểm Khởi - SK qua đâu?<select name="source">${SOURCES.map(s=>`<option ${s===(internal?'Nguồn khác':'Trang ứng tuyển')?'selected':''}>${s}</option>`).join('')}</select></label>${referralFields()}${avatarField()}</div>`;
  const extra=`<div class="form-grid"><label class="field">Số Zalo (nếu khác số điện thoại)<input class="input" name="zaloPhone" type="tel" inputmode="tel" maxlength="20" placeholder="Để trống nếu dùng cùng số điện thoại"></label><label class="field">Kênh liên hệ mong muốn<select name="preferredContact"><option>Zalo</option><option>Điện thoại</option><option>Cần trao đổi</option></select></label><label class="field">Kinh nghiệm<select name="experience"><option>Chưa có kinh nghiệm</option><option>Có kinh nghiệm</option></select></label><label class="field">Khả năng sắp xếp lịch<select name="shift"><option>Cần trao đổi</option><option>Ban ngày</option><option>Buổi tối</option><option>Linh hoạt</option></select></label><label class="field full">TikTok / sản phẩm cá nhân<input class="input" name="tiktok" type="url" inputmode="url" maxlength="500" placeholder="https://…"></label><label class="field full">Năng khiếu / kỹ năng<input class="input" name="talent" maxlength="200" placeholder="Ví dụ: trò chuyện, ca hát, ngoại ngữ…"></label><label class="field full">${internal?'Ghi chú tuyển dụng':'Mong muốn hoặc câu hỏi của bạn'}<textarea name="notes" maxlength="2000" placeholder="Chia sẻ thêm để chúng tôi hiểu bạn hơn…"></textarea></label></div>`;
  return `<form id="${id}" data-content-revision="${recruitmentContent.revision}">${required}<details class="application-extra" ${internal?'open':''}><summary>Thông tin bổ sung <span>Không bắt buộc</span></summary>${extra}</details><div data-screening-wrap>${screeningMarkup(internal)}</div><label class="checkbox-label"><input name="consent" type="checkbox" required><span>${internal?'Tôi xác nhận ứng viên đồng ý cung cấp thông tin để xử lý hồ sơ tuyển dụng.':'Tôi đồng ý để Công Ty TNHH Điểm Khởi - SK sử dụng thông tin trong hồ sơ nhằm liên hệ và xử lý ứng tuyển.'}</span></label><p id="${id}Error" class="error" role="alert"></p><button class="button primary full-button" type="submit">${internal?'Tiếp nhận hồ sơ':'Gửi hồ sơ ứng tuyển'}</button><p class="fineprint">Thông tin của bạn chỉ hiển thị cho người phụ trách được cấp quyền.</p></form>`;
}
function renderPublic(){renderPublicExperience();}
function newId(){let n=1;while(state.candidates.some(c=>c.id===`DK-${String(n).padStart(3,'0')}`))n++;return `DK-${String(n).padStart(3,'0')}`;}
function bindIntake(id,internal){
  const form=document.getElementById(id);
  if(form.querySelector){bindAvatarPicker(form);bindReferralFields(form);}
  if(form.elements?.role){setIntakeRole(form);form.elements.role.addEventListener('change',()=>setIntakeRole(form));}
  form.addEventListener('submit',async e=>{
    e.preventDefault();const f=e.target;const d=Object.fromEntries(new FormData(f));const error=document.getElementById(id+'Error');error.textContent='';
    if(!d.name.trim()||!d.city.trim()){error.textContent='Vui lòng điền họ tên và tỉnh / thành phố.';return;}
    const phone=d.phone.replace(/\D/g,'');
    if(!/^[+0-9 .()\-]{8,20}$/.test(d.phone)||phone.length<8||phone.length>15){error.textContent='Số liên hệ cần có từ 8 đến 15 chữ số.';return;}
    if(state.candidates.some(c=>c.phone&&c.phone.replace(/\D/g,'')===phone&&c.role===d.role)){error.textContent='Đã có hồ sơ dùng số liên hệ này cho cùng vị trí. Kiểm tra hồ sơ trước khi thêm.';return;}
    if(d.tiktok&&!/^https?:\/\//i.test(d.tiktok)){error.textContent='Đường dẫn cần bắt đầu bằng https:// hoặc http://.';return;}
    if(d.zaloPhone&&!/^[+0-9 .()\-]{8,20}$/.test(d.zaloPhone)){error.textContent='Vui lòng kiểm tra số Zalo.';return;}
    if(!JOBS.some(j=>j.id===d.role)||!d.consent){error.textContent='Vui lòng kiểm tra vị trí và xác nhận trước khi gửi.';return;}
    let screening;
    try{if(['trainee','host'].includes(d.role)){if(f.dataset?.contentRevision&&Number(f.dataset.contentRevision)!==recruitmentContent.revision)throw Error('Nội dung sàng lọc vừa thay đổi. Vui lòng tải lại trang và kiểm tra câu trả lời trước khi gửi.');screening=collectScreening(d,internal);}}catch(err){error.textContent=err.message;return;}
    if(window.DK_ONLINE){const button=f.querySelector('[type=submit]');button.disabled=true;try{await submitOnlineIntake(f,d,internal);}catch(err){error.textContent=err.message;}finally{button.disabled=false;}return;}
    let localAvatar;try{if(f.querySelector)localAvatar=await avatarPayload(f);}catch(err){error.textContent=err.message;return;}
    const at=new Date().toISOString();
    const c={...d,id:newId(),name:d.name.trim(),city:d.city.trim(),stage:'new',owner:'Chưa phân công',appointment:'',appointmentType:'Phỏng vấn',place:'',scores:['','','','',''],evidence:'',archiveReason:'',activeDate:'',created:at,history:[{at,text:internal?'Thêm hồ sơ thử nghiệm nội bộ.':'Gửi thử từ trang ứng tuyển; chưa gửi hồ sơ ra ngoài.'}]};delete c.consent;delete c.avatarFile;if(localAvatar)c.avatarData='data:'+localAvatar.mime+';base64,'+localAvatar.base64;for(const key of Object.keys(c)){if(key.startsWith('screen_'))delete c[key];}if(screening)c.screening=screening;
    state.candidates.unshift(c);const persisted=save();
    if(internal){$('#addDialog').close();render();toast(persisted?'Đã thêm và lưu hồ sơ thử trên trình duyệt.':'Đã thêm trong phiên này. Chưa lưu được vào trình duyệt.');}
    else{$('#applicationPanel').innerHTML=`<div class="success-box"><span class="eyebrow">ĐÃ TIẾP NHẬN THỬ</span><h2>Khởi đầu đã được ghi nhận.</h2><p>Mã hồ sơ: <strong>${esc(c.id)}</strong><br>${persisted?'Hồ sơ thử đã lưu trên trình duyệt này.':'Hồ sơ chỉ đang giữ trong phiên này, chưa lưu được vào trình duyệt.'} Chưa gửi đến công ty.</p>${screening?'<p>Câu trả lời sàng lọc đã được ghi cùng hồ sơ để người phụ trách trao đổi.</p>':''}<a class="button primary" href="#ung-vien">Xem hồ sơ trong quản lý ↗</a><button class="button" id="anotherApplication" style="margin-top:10px">Thử hồ sơ khác</button></div>`;$('#anotherApplication').onclick=renderPublic;}
  });
}
function addCandidate(){publicRole='host';$('#addContent').innerHTML=intakeForm('internalForm',true);bindIntake('internalForm',true);$('#addDialog').showModal();}
function openCandidate(id){
  const c=state.candidates.find(c=>c.id===id);if(!c)return;
  const href=c.tiktok&&/^https?:\/\//i.test(c.tiktok)?c.tiktok:'';
  $('#candidateContent').innerHTML=`<div class="modal-heading"><div><span class="eyebrow">${esc(c.id)} · ${window.DK_ONLINE?'HỒ SƠ ỨNG VIÊN':'HỒ SƠ MINH HỌA'}</span><h2 id="detailTitle">${esc(c.name)}</h2></div><button class="icon-button" data-close="candidateDialog" aria-label="Đóng hồ sơ">×</button></div><div class="detail-body"><div class="detail-summary">${candidateAvatar(c)}<p>${esc(jobName(c.role))} · ${esc(c.city)}<br>${esc(c.experience)} · Nguồn: ${esc(c.source)}</p></div><div class="detail-contact"><span>Liên hệ: ${esc(c.phone||'Chưa có số (hồ sơ mẫu)')}</span>${href?`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">Sản phẩm / TikTok ↗</a>`:'<span>Chưa có liên kết sản phẩm</span>'}</div>${avatarEditPanel(c)}${screeningDetail(c)}${contactPanel(c)}<form id="detailForm">${personalEditor(c)}${candidateActions(c)}<div class="detail-section"><h3>Theo dõi tuyển dụng</h3><div class="form-grid"><label class="field">Vị trí<select name="role">${options(JOBS,c.role)}</select></label><label class="field">Giai đoạn<select name="stage">${options(STAGES,c.stage)}</select></label><label class="field">Người phụ trách<input class="input" name="owner" maxlength="100" value="${esc(c.owner)}" placeholder="Tên người phụ trách"></label><label class="field">Ngày bắt đầu hoạt động<input class="input" type="date" name="activeDate" value="${esc(c.activeDate)}"><small>Bắt buộc khi chuyển sang đang hoạt động.</small></label></div></div><div class="detail-section"><h3>Lịch phỏng vấn / thử kỹ năng</h3><div class="form-grid"><label class="field">Ngày giờ hẹn<input class="input" type="datetime-local" name="appointment" value="${esc(c.appointment)}"></label><label class="field">Hình thức<select name="appointmentType">${['Phỏng vấn','Thử LIVE','Thử chuyên môn','Trao đổi nhận việc'].map(v=>`<option ${v===c.appointmentType?'selected':''}>${v}</option>`).join('')}</select></label><label class="field full">Địa điểm / cách tham gia<input class="input" name="place" maxlength="300" value="${esc(c.place)}" placeholder="Phòng, studio hoặc họp trực tuyến"></label></div><p class="help-text">Lịch chưa được gửi tự động cho ứng viên. Xóa ngày giờ và lưu để hủy hẹn.</p></div><div class="detail-section"><h3>Phiếu đánh giá thử kỹ năng</h3><p>Thang đề xuất 1–5: 1 cần hướng dẫn nhiều, 3 thực hiện được với gợi ý, 5 tự thực hiện ổn định. Điều chỉnh bài thử cho từng vị trí.</p><div class="score-grid" style="margin-top:15px">${CRITERIA.map((label,i)=>`<label class="score-field">${label}<select name="score${i}"><option value="">Chưa chấm</option>${[1,2,3,4,5].map(v=>`<option ${String(c.scores[i])===String(v)?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}</div><label class="field full" style="margin-top:17px">Bằng chứng và nhu cầu đào tạo<textarea name="evidence" maxlength="3000" placeholder="Ghi hành vi quan sát, bài thử và kỹ năng cần rèn…">${esc(c.evidence)}</textarea></label><p class="help-text">Điểm hỗ trợ trao đổi. Người phụ trách quyết định tuyển; ứng dụng không tự xếp hạng hoặc loại ứng viên.</p></div><div class="detail-section"><h3>Ghi chú và quyết định</h3><p>Kỹ năng đã giới thiệu: ${esc(c.talent||'Chưa ghi nhận')} · Lịch: ${esc(c.shift)}</p><label class="field" style="margin-top:13px">Ghi chú hồ sơ<textarea name="notes" maxlength="4000">${esc(c.notes)}</textarea></label><label class="field" style="margin-top:13px">Lý do lưu trữ / rút hồ sơ<input class="input" name="archiveReason" maxlength="500" value="${esc(c.archiveReason)}" placeholder="Bắt buộc khi chuyển hồ sơ sang lưu trữ"></label><label class="field" style="margin-top:13px">Nội dung cập nhật lần này<input class="input" name="update" maxlength="500" placeholder="VD: Đã trao đổi, hẹn thử camera vào ngày…"></label></div><p id="detailError" role="alert" class="error"></p><div class="modal-footer"><p>${window.DK_ONLINE?'Lưu trên máy chủ · Không gửi thông báo':'Chỉ lưu tại trình duyệt này · Không gửi thông báo'}</p><button type="submit" class="button primary">Lưu hồ sơ</button></div></form><div class="detail-section"><h3>Lịch sử xử lý</h3><ul class="timeline">${c.history.slice().reverse().map(h=>`<li>${esc(h.text)}<small>${esc(fmt(h.at))}</small></li>`).join('')}</ul></div></div>`;
  bindReferralFields($('#detailForm'));
  if(typeof bindCandidateContact==='function')bindCandidateContact(c);
  if(typeof bindAvatarEdit==='function')bindAvatarEdit(c);
  if(window.DK_ONLINE&&!canEditCandidates())$('#detailForm').querySelectorAll('input,select,textarea,button').forEach(el=>el.disabled=true);
  $('#detailForm').addEventListener('submit',async e=>{
    e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const error=$('#detailError');error.textContent='';
    if(d.stage==='active'&&!d.activeDate){error.textContent='Cần ghi ngày bắt đầu hoạt động trước khi chuyển giai đoạn.';return;}
    if(d.stage==='archived'&&!d.archiveReason.trim()){error.textContent='Vui lòng ghi lý do lưu trữ để giữ căn cứ quyết định.';return;}
    const scored=CRITERIA.some((_,i)=>d['score'+i]);
    if(scored&&!d.evidence.trim()){error.textContent='Cần ghi bằng chứng quan sát khi chấm điểm thử kỹ năng.';return;}
    const owner=d.owner.trim()||'Chưa phân công';
    if(d.appointment && owner!=='Chưa phân công' && state.candidates.some(x=>x.id!==c.id&&x.stage!=='archived'&&x.owner===owner&&x.appointment===d.appointment)){error.textContent='Người phụ trách đã có hẹn cùng giờ. Chọn thời gian hoặc người phụ trách khác.';return;}
    if(window.DK_ONLINE){d.tags=(d.tags||'').split(',').map(t=>t.trim()).filter(Boolean);const button=e.target.querySelector('[type=submit]');button.disabled=true;try{await saveOnlineCandidate(c,d);}catch(err){error.textContent=err.message;}finally{button.disabled=false;}return;}
    const changes=[];if(c.stage!==d.stage)changes.push(`Chuyển ${stageName(c.stage)} → ${stageName(d.stage)}.`);if(c.role!==d.role)changes.push(`Đổi vị trí thành ${jobName(d.role)}.`);if(c.appointment!==d.appointment)changes.push(d.appointment?`Đặt hẹn ${fmt(d.appointment)}.`:'Hủy lịch hẹn trong bản mẫu.');if(c.owner!==owner)changes.push(`Phân công: ${owner}.`);
    const scores=CRITERIA.map((_,i)=>d['score'+i]);
    if(JSON.stringify(scores)!==JSON.stringify(c.scores)||d.evidence!==c.evidence)changes.push('Cập nhật phiếu đánh giá và bằng chứng.');
    if(d.notes!==c.notes)changes.push('Cập nhật ghi chú.');
    if(d.activeDate!==c.activeDate)changes.push('Cập nhật ngày hoạt động.');
    if(d.stage==='archived'&&d.archiveReason!==c.archiveReason)changes.push(`Lý do lưu trữ: ${d.archiveReason.trim()}.`);
    if(d.update.trim())changes.push(d.update.trim());
    Object.assign(c,{role:d.role,stage:d.stage,owner,appointment:d.appointment,appointmentType:d.appointmentType,place:d.place,activeDate:d.activeDate,scores,evidence:d.evidence,notes:d.notes,archiveReason:d.archiveReason});
    c.history.push({at:new Date().toISOString(),text:changes.join(' ')||'Xác nhận lại thông tin hồ sơ.'});
    const persisted=save();$('#candidateDialog').close();render();toast(persisted?'Đã lưu hồ sơ trên trình duyệt.':'Đã cập nhật trong phiên này. Chưa lưu được vào trình duyệt.');
  });
  if(!$('#candidateDialog').open)$('#candidateDialog').showModal();
}
function exportCSV(){
  if(window.DK_ONLINE&&!currentMember?.role)return;
  const fields=['Người giới thiệu','Trạng thái giới thiệu','Thẻ','Mã hồ sơ','Họ tên','Vị trí','Giai đoạn','Điện thoại','Địa phương','Nguồn','Kinh nghiệm','Kỹ năng','Lịch làm việc','Phụ trách','Lịch hẹn','Hình thức','Địa điểm','Ngày hoạt động',...CRITERIA,'Bằng chứng','Ghi chú','Lý do lưu trữ','Nhãn sàng lọc','Phiên bản nội dung','Câu hỏi và trả lời sàng lọc'];
  const cell=x=>{let s=String(x??'');if(/^[\s]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
  const rows=state.candidates.map(c=>[c.referrerName||'',c.referralStatus==='referred'?'Có người giới thiệu':c.referralStatus==='none'?'Không có':'Chưa ghi nhận',(c.tags||[]).join(', '),c.id,c.name,jobName(c.role),stageName(c.stage),c.phone,c.city,c.source,c.experience,c.talent,c.shift,c.owner,c.appointment,c.appointmentType,c.place,c.activeDate,...c.scores,c.evidence,c.notes,c.archiveReason,SCREEN_LABELS[c.screening?.result||'unknown'],c.screening?.revision||'',c.screening?.answers.map(a=>a.question+' → '+a.answer).join(' | ')||'']);
  const blob=new Blob(['\ufeff'+[fields,...rows].map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=window.DK_ONLINE?'diem-khoi-ho-so.csv':'diem-khoi-ho-so-thu-nghiem.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Đã tạo tệp CSV từ toàn bộ hồ sơ, gồm lưu trữ.');
}
document.addEventListener('click',e=>{
  const tab=e.target.closest('[data-content-tab]');if(tab){contentTab=tab.dataset.contentTab;contentSearch='';renderSettings();return;}
  const add=e.target.closest('[data-content-add]');if(add){openContentEditor(add.dataset.contentAdd);return;}
  const edit=e.target.closest('[data-content-edit]');if(edit){openContentEditor(contentTab,edit.dataset.contentEdit);return;}
  const remove=e.target.closest('[data-content-delete]');if(remove){confirmContentDelete(remove.dataset.contentDelete);return;}
  const option=e.target.closest('[data-remove-option]');if(option){option.closest('[data-option-row]').remove();return;}

  const open=e.target.closest('[data-open]');if(open){openCandidate(open.dataset.open);return;}
  const close=e.target.closest('[data-close]');if(close){document.getElementById(close.dataset.close).close();return;}
  if(e.target.closest('[data-add]')){addCandidate();return;}
  const switcher=e.target.closest('[data-view]');if(switcher){view=switcher.dataset.view;render();return;}
  const apply=e.target.closest('[data-apply]');if(apply){publicRole=apply.dataset.apply;location.hash='ung-tuyen';}
});
$('#exportBtn').onclick=exportCSV;
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{
  if(e.key===KEY){state=load();if(!$('#applicationForm'))render();toast('Đã cập nhật hồ sơ từ thẻ trình duyệt khác.');}
  if(e.key===CONTENT_KEY){recruitmentContent=readRecruitmentContent();if($('#applicationForm')){const status=$('#screeningStatus');if(status)status.textContent='Nội dung đã thay đổi ở thẻ khác. Vui lòng tải lại trang để kiểm tra trước khi gửi.';}else render();}
});
if(window.DK_ONLINE)bootOnline();else render();
