'use strict';
let videoUploadBusy=false;
const videoTime=seconds=>{if(!Number.isFinite(seconds))return '';const s=Math.round(seconds);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
function publicVideoCard(v){return `<article class="real-video-card ${v.category==='company'?'company-video-card':''}"><video controls playsinline preload="none" ${v.posterUrl?`poster="${esc(v.posterUrl)}"`:''} aria-label="${esc(v.title)}"><source src="${esc(v.url)}" type="video/mp4">Trình duyệt chưa hỗ trợ phát video. <a href="${esc(v.url)}">Mở video</a></video><div class="real-video-copy"><h3>${esc(v.title)}</h3>${v.duration?`<span class="tag">${videoTime(v.duration)}</span>`:''}${v.description?`<p>${esc(v.description)}</p>`:''}<p class="video-load-error" hidden>Chưa phát được video. Bạn thử tải lại trang hoặc mở video trong tab mới.</p></div></article>`;}
async function loadPublicVideos(){
 const box=document.querySelector('#publicVideosWrap'),companyBox=document.querySelector('#parentCompanyVideos');if(!box)return;
 try{const {videos}=await remote('/api/recruitment-videos');if(!box.isConnected)return;
 const work=videos.filter(v=>v.category!=='company'),company=videos.filter(v=>v.category==='company');
 const jd=document.querySelector('#jdClips'),jdIds=['e47fda11-1f44-44dd-8e22-dd542c4e83cd','fcc52c78-24dd-4518-b2ce-c46b7c19f012','a86df98b-6248-46bf-86d2-0324cd99224c','456d0ee6-dff6-4879-9084-9c674fe303d5'],jdVideos=jdIds.map(id=>work.find(v=>v.id===id)).filter(Boolean);if(jd)jd.innerHTML=jdVideos.map(publicVideoCard).join('');if(companyBox)companyBox.innerHTML=company.map(publicVideoCard).join('');
 const rest=work.filter(v=>!jd||!jdIds.includes(v.id));if(rest.length)box.innerHTML=`<section class="real-videos" aria-labelledby="realVideosTitle"><span class="eyebrow">XEM TRƯỚC KHI ỨNG TUYỂN</span><h2 id="realVideosTitle">Video công việc thực tế</h2><p>Xem cách các Host trò chuyện, giao lưu và tham gia PK trên TikTok LIVE.</p><div class="real-video-grid">${rest.map(publicVideoCard).join('')}</div></section>`;
 const players=[...document.querySelectorAll('.recruitment-page video')];players.forEach(v=>{v.addEventListener('play',()=>players.forEach(other=>{if(other!==v)other.pause();}));v.querySelector('source')?.addEventListener('error',()=>v.closest('article').querySelector('.video-load-error').hidden=false);});
 }catch{if(box.isConnected)box.innerHTML='<p class="help-text">Chưa tải được video thực tế. Bạn vẫn có thể đọc thông tin và gửi hồ sơ.</p>';}
}
async function makeVideoPoster(file){
 return new Promise(resolve=>{
  const video=document.createElement('video'),url=URL.createObjectURL(file);let done=false;
  const finish=value=>{if(done)return;done=true;clearTimeout(timer);video.pause();video.removeAttribute('src');video.load();URL.revokeObjectURL(url);resolve(value);};
  const timer=setTimeout(()=>finish({duration:null,poster:null}),15000);
  video.muted=true;video.playsInline=true;video.preload='auto';video.onloadeddata=()=>{
   const duration=Number.isFinite(video.duration)?video.duration:null;try{const canvas=document.createElement('canvas');canvas.width=Math.min(320,video.videoWidth);canvas.height=Math.round(canvas.width*video.videoHeight/video.videoWidth);canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);canvas.toBlob(poster=>finish({duration,poster}),'image/jpeg',.75);}catch{finish({duration,poster:null});}
  };video.onerror=()=>finish({duration:null,poster:null});video.src=url;video.load();
 });
}
async function renderVideoSettings(){
 const main=document.querySelector('#main');main.innerHTML=header('TRẢI NGHIỆM ỨNG VIÊN','Video công việc thực tế.','Video hiển thị công khai trên trang ứng tuyển. Chỉ quản trị được thêm hoặc chỉnh sửa.',false)+'<p>Đang tải thư viện…</p>';
 try{const data=await remote('/api/recruitment-videos?admin=1');if(location.hash!=='#video-thuc-te')return;
 main.innerHTML=header('TRẢI NGHIỆM ỨNG VIÊN','Video công việc thực tế.','Thêm MP4, sửa tiêu đề, sắp xếp hoặc ẩn video trên trang ứng tuyển.',false)+`<div class="personnel-actions"><a class="button" href="#cai-dat">Về FAQ / Sàng lọc</a><a class="button" href="#ung-tuyen">Xem trang ứng tuyển</a></div><section class="form-panel"><h2>Thêm video</h2><form id="videoUploadForm"><label class="field">Chọn video MP4 (có thể chọn nhiều tệp)<input class="input" id="videoFiles" name="videos" type="file" accept="video/mp4,.mp4" multiple required></label><p class="help-text">Tối đa 30 MB mỗi video. Video được giữ nguyên; tiêu đề lấy từ tên tệp và có thể sửa sau khi tải lên. Video đã tải thành công sẽ xuất hiện trên trang ứng tuyển.</p><button class="button primary" type="submit">Tải video lên</button><p id="videoUploadStatus" role="status"></p></form></section><h2 class="staff-heading">Thư viện (${data.videos.length})</h2><div class="admin-video-list">${data.videos.map(v=>`<article class="admin-video-card"><div>${v.posterUrl?`<img src="${esc(v.posterUrl)}" alt="Ảnh xem trước ${esc(v.title)}" loading="lazy">`:'<div class="video-no-poster">LIVE</div>'}<p>${videoTime(v.duration)} · ${(v.size/1048576).toLocaleString('vi-VN',{maximumFractionDigits:1})} MB</p><span class="tag ${v.enabled?'green':'warm'}">${v.enabled?'Đang hiển thị':'Đã ẩn'}</span></div><form data-video-editor="${v.id}" data-version="${v.version}"><label class="field">Tiêu đề<input class="input" name="title" value="${esc(v.title)}" required maxlength="200"></label><label class="field">Mô tả<textarea name="description" maxlength="1000">${esc(v.description)}</textarea></label><label class="field">Nhóm video<select name="category"><option value="work" ${v.category!=='company'?'selected':''}>Công việc LIVE thực tế</option><option value="company" ${v.category==='company'?'selected':''}>Giới thiệu công ty</option></select></label><label class="field">Thứ tự<input class="input" name="sortOrder" type="number" min="0" max="10000" step="1" value="${v.sortOrder}" required></label><label class="checkbox-label"><input name="enabled" type="checkbox" ${v.enabled?'checked':''}><span>Hiển thị trên trang ứng tuyển</span></label><p class="error" role="alert"></p><button class="button" type="submit">Lưu video</button></form></article>`).join('')||'<p class="empty">Chưa có video. Chọn các tệp ở trên để thêm.</p>'}</div>`;
 document.querySelector('#videoUploadForm').onsubmit=uploadSelectedVideos;
 document.querySelectorAll('[data-video-editor]').forEach(form=>form.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form)),b=e.submitter;b.disabled=true;try{await remote('/api/recruitment-videos/'+form.dataset.videoEditor,{method:'PUT',body:JSON.stringify({...d,sortOrder:Number(d.sortOrder),enabled:!!d.enabled,expectedVersion:Number(form.dataset.version)})});toast('Đã lưu video.');await renderVideoSettings();}catch(err){form.querySelector('.error').textContent=err.message;}finally{b.disabled=false;}});
 }catch(e){main.innerHTML=`<p class="error">${esc(e.message)}</p>`;}
}
async function uploadSelectedVideos(e){
 e.preventDefault();if(videoUploadBusy)return;const form=e.target,files=[...form.elements.videos.files],status=document.querySelector('#videoUploadStatus');
 if(files.some(f=>!f.name.toLowerCase().endsWith('.mp4')||f.size>30*1024*1024)){status.textContent='Chỉ nhận MP4 tối đa 30 MB mỗi tệp.';return;}
 videoUploadBusy=true;const button=e.submitter;button.disabled=true;let uploaded=0;
 try{for(let i=0;i<files.length;i++){
   const file=files[i];status.textContent=`Đang chuẩn bị và tải ${i+1}/${files.length}: ${file.name}`;
   const {duration,poster}=await makeVideoPoster(file),payload=new FormData();payload.set('video',file);if(poster)payload.set('poster',poster,'poster.jpg');payload.set('title',file.name.replace(/\.mp4$/i,'').replace(/^\d+\s*[-.]\s*/,''));payload.set('description','');payload.set('duration',duration===null?'':String(duration));payload.set('sortOrder',String(Number(file.name.match(/^\d+/)?.[0])||i+1));
   const response=await fetch('/api/recruitment-videos',{method:'POST',headers:{'X-DK-Request':'1'},body:payload,credentials:'same-origin'});const result=await response.json();if(!response.ok)throw Error(result.error||'Chưa tải được video.');uploaded++;
   status.textContent=`Đã tải ${uploaded}/${files.length} video.`;
  }
  toast(`Đã tải thành công ${uploaded} video.`);await renderVideoSettings();
 }catch(err){status.textContent=`Đã tải ${uploaded}/${files.length}. ${err.message} Bạn có thể chọn lại để tiếp tục; tệp trùng không tạo bản sao.`;}finally{videoUploadBusy=false;button.disabled=false;}
}
