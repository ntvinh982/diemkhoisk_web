'use strict';
// Chuyển ngôn ngữ Việt / English / 中文: dịch trực tiếp các chữ trên trang theo bảng trong i18n-data.js.
(function(){
  const LANGS=['vi','en','zh'],D=window.DK_I18N||{},P=window.DK_I18N_PATTERNS||[];
  let lang='vi';
  try{const q=new URLSearchParams(location.search).get('lang');const s=localStorage.getItem('dk_lang');lang=LANGS.includes(q)?q:LANGS.includes(s)?s:'vi';}catch{}
  const ATTRS=['placeholder','title','aria-label','alt'];
  const origText=new WeakMap(),applied=new WeakMap(),origAttr=new WeakMap();
  const norm=s=>s.replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim().normalize('NFC');
  function translate(vi){
    if(lang==='vi')return null;
    const d=D[lang];if(d&&d[vi])return d[vi];
    for(const [re,map] of P){if(re.test(vi))return vi.replace(re,map[lang]);}
    return null;
  }
  function textNode(n){
    const cur=n.nodeValue;
    if(applied.has(n)&&applied.get(n)===cur){/* đang giữ bản dịch */}else origText.set(n,cur);
    const src=origText.get(n)??cur;
    const out=lang==='vi'?null:translate(norm(src));
    const next=out===null?src:src.match(/^\s*/)[0]+out+src.match(/\s*$/)[0];
    if(next!==cur)n.nodeValue=next;
    applied.set(n,next);
  }
  function attrs(el){
    let o=origAttr.get(el);if(!o){o={};origAttr.set(el,o);}
    for(const a of ATTRS){
      if(!el.hasAttribute(a))continue;
      const cur=el.getAttribute(a);
      if(!o[a]||o[a].applied!==cur)o[a]={orig:cur,applied:cur};
      const out=lang==='vi'?null:translate(norm(o[a].orig));
      const next=out===null?o[a].orig:out;
      if(next!==cur)el.setAttribute(a,next);
      o[a].applied=next;
    }
  }
  function apply(root){
    // option không có value: giữ nguyên giá trị tiếng Việt khi gửi hồ sơ
    root.querySelectorAll&&root.querySelectorAll('option:not([value])').forEach(o=>o.setAttribute('value',o.textContent.trim()));
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.nodeName)||!n.nodeValue.trim()?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    let n;while(n=w.nextNode())textNode(n);
    if(root.querySelectorAll)root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach(attrs);
    if(root.nodeType===1&&ATTRS.some(a=>root.hasAttribute(a)))attrs(root);
  }
  const TITLES={vi:'Công ty Điểm Khởi - SK',en:'Điểm Khởi - SK Co., Ltd.',zh:'Điểm Khởi - SK 有限责任公司'};
  function run(){
    obs.disconnect();
    try{
      document.documentElement.lang=lang;document.title=TITLES[lang];
      apply(document.body);
      document.querySelectorAll('[data-lang]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.lang===lang));b.classList.toggle('active',b.dataset.lang===lang);});
    }finally{obs.observe(document.body,{childList:true,subtree:true,characterData:true});}
  }
  let timer;const obs=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(run,30);});
  function setLang(l){if(!LANGS.includes(l))return;lang=l;try{localStorage.setItem('dk_lang',l);}catch{}run();}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lang]');if(b){e.preventDefault();setLang(b.dataset.lang);}});
  window.DK_setLang=setLang;window.DK_getLang=()=>lang;
  document.addEventListener('DOMContentLoaded',run);
  if(document.readyState!=='loading')run();
})();

// Ẩn "#ung-tuyen" khỏi thanh địa chỉ (trang tuyển dụng là trang mặc định)
(function(){function strip(){if(location.hash==='#ung-tuyen'&&history.replaceState)history.replaceState(null,'',location.pathname+location.search);}
window.addEventListener('hashchange',strip);document.addEventListener('DOMContentLoaded',function(){strip();setTimeout(strip,0);});window.addEventListener('load',strip);strip();})();
