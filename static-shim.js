'use strict';
// Bản tĩnh: nội dung/video đọc từ file trong thư mục data/, hồ sơ ứng viên gửi về Google Apps Script -> Google Sheet.
(function(){
  const cache={};
  async function getJson(path){if(!cache[path]){const r=await fetch(path);if(!r.ok)throw Error('Không tải được dữ liệu trang.');cache[path]=await r.json();}return cache[path];}
  const originalRemote=remote;
  remote=async function(path,options={}){
    const p=path.split('?')[0];
    if(p==='/api/session')return {user:null};
    if(p==='/api/content')return getJson('./data/content.json');
    if(p==='/api/recruitment-videos')return getJson('./data/videos.json');
    if(p==='/api/candidates')return {version:1,candidates:[]};
    if(p==='/api/apply'&&options.method==='POST')return sendApplication(JSON.parse(options.body));
    throw Error('Chức năng quản lý chưa có trong bản tĩnh. Hồ sơ được xem trong Google Sheet.');
  };
  function readable(payload){
    const lines=[];for(const q of (recruitmentContent.screening||[])){const a=payload.answers&&payload.answers[q.id];if(!a)continue;const o=(q.options||[]).find(x=>x.id===a);lines.push(q.question+' → '+(o?o.text:a));}
    return lines.join('\n');
  }
  // Cloudflare Turnstile (chế độ Invisible) - chỉ bật khi runtime-config.js có DK_TURNSTILE_SITEKEY
  let tsLoading;
  function loadTurnstile(){if(window.turnstile)return Promise.resolve();if(!tsLoading)tsLoading=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.async=true;s.onload=ok;s.onerror=()=>no(Error('Không tải được bước kiểm tra chống spam. Vui lòng tắt chặn quảng cáo và thử lại.'));document.head.appendChild(s);});return tsLoading;}
  async function getTurnstileToken(){
    const key=window.DK_TURNSTILE_SITEKEY;if(!key)return '';
    await loadTurnstile();
    return new Promise((ok,no)=>{const box=document.createElement('div');document.body.appendChild(box);const done=f=>v=>{clearTimeout(t);try{turnstile.remove(id);}catch{}box.remove();f(v);};
      const t=setTimeout(()=>done(no)(Error('Kiểm tra chống spam quá lâu. Vui lòng thử lại.')),20000);
      const id=turnstile.render(box,{sitekey:key,callback:done(ok),'error-callback':()=>done(no)(Error('Không qua được bước kiểm tra chống spam. Vui lòng thử lại.'))});});
  }
  async function sendApplication(payload){
    const url=window.DK_APPS_SCRIPT_URL;if(!url)throw Error('Biểu mẫu chưa được kết nối Google Sheet. Vui lòng liên hệ công ty qua số điện thoại.');
    const turnstileToken=await getTurnstileToken();
    const body=JSON.stringify({...payload,answersText:readable(payload),website:'',lang:(window.DK_getLang?window.DK_getLang():'vi'),turnstileToken}); // ô "website" bỏ trống: chống bot
    let r;try{r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body});}catch{throw Error('Chưa gửi được hồ sơ. Vui lòng kiểm tra mạng và thử lại.');}
    let d;try{d=await r.json();}catch{throw Error('Chưa xác nhận được hồ sơ đã gửi. Vui lòng thử lại hoặc liên hệ công ty.');}
    if(!d.ok)throw Error(d.error||'Chưa gửi được hồ sơ.');
    return {id:d.id};
  }
  window.renderLogin=function(){location.hash='ung-tuyen';};
})();
