(()=>{
const DEF=[
{n:'List Theo dõi',s:['VNINDEX','VN30','VN30F1M','VN30F2M','VCB','BID','CTG','TCB','HPG']},
{n:'00 Bắt đáy',s:[]},{n:'00 Siêu trend',s:[]},
{n:'00 PS - VN30',s:['VN30F1M','VN30F2M','VN30','VNINDEX']},
{n:'00 Theo dõi mua',s:[]},
{n:'01 Ngân hàng',s:['VCB','BID','CTG','TCB','MBB','ACB','VPB','HDB','STB','TPB','SHB','VIB','LPB','MSB','OCB','EIB']},
{n:'02 Chứng khoán - Tài chính',s:['SSI','VND','HCM','VCI','SHS','MBS','FTS','BSI','CTS','VIX','ORS','EVF']},
{n:'03 Bảo hiểm',s:['BVH','BMI','MIG','PVI','BIC','PTI','VNR']},
{n:'04 BĐS dân dụng',s:['VHM','VIC','NVL','KDH','NLG','DXG','PDR','DIG','CEO','HDG','TCH','NTL','HDC']},
{n:'05 BĐS KCN',s:['KBC','IDC','SZC','BCM','VGC','PHR','LHG','SIP','NTC','D2D','TIP','ITA']}];
const NM={VNINDEX:'Chỉ số VNINDEX',VN30:'Chỉ số VN30',HNX:'Chỉ số HNX',HNXINDEX:'Chỉ số HNX',UPCOM:'Chỉ số UPCOM',VN30F1M:'HĐ tương lai VN30 tháng gần',VN30F2M:'HĐ tương lai VN30 tháng sau',VN30F1Q:'HĐ tương lai VN30 quý gần',VN30F2Q:'HĐ tương lai VN30 quý sau'};
const KM='nsmc_wls',KC='nsmc_wlc',OPEN='nsmc_wlo';
const $=id=>document.getElementById(id),box=document.querySelector('.tvbox');if(!box)return;
const ls=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},lw=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let SMC=JSON.parse(JSON.stringify(DEF));
let MINE=ls(KM,null);if(!MINE){const old=ls('nsmc_wl',[]);MINE=old.length?[{n:'List của tôi',s:old}]:[]}
let C=ls(KC,{g:'smc',n:'List Theo dõi'});const Q={},names={};
const adm=()=>!!(window.nsmcAccess&&window.nsmcAccess.admin);
const G=g=>g==='me'?MINE:SMC,curL=()=>G(C.g).find(l=>l.n===C.n)||(C={g:'smc',n:SMC[0]?SMC[0].n:''},SMC[0])||{n:'',s:[]};
const canEdit=()=>C.g==='me'||adm();
const st=document.createElement('style');st.textContent=`
.cw{display:flex;gap:10px;align-items:stretch}.cm{flex:1;min-width:0}
.wl{flex:0 0 260px;position:relative;border:1px solid #e0e3eb;border-radius:14px;background:#fff}.wl[hidden]{display:none}
.wli{position:absolute;inset:0;display:flex;flex-direction:column;border-radius:14px;overflow:hidden}
.wlh{display:flex;align-items:center;gap:6px;padding:8px 8px 6px 10px;font:700 15px Inter,system-ui,sans-serif;color:#131722}
.wlh>button{border:0;background:none;font-size:17px;cursor:pointer;color:#5d606b;line-height:1;padding:2px}
.wls{flex:1;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:6px;border:1px solid #d1d4dc;border-radius:8px;background:#fff;padding:6px 10px;font:600 14px Inter,system-ui,sans-serif;color:#131722;cursor:pointer;text-align:left}
.wls span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wlm{position:absolute;left:8px;right:8px;top:46px;z-index:30;background:#fff;border:1px solid #d1d4dc;border-radius:10px;box-shadow:0 8px 30px #0002;max-height:70%;overflow:auto;padding:4px 0}.wlm[hidden]{display:none}
.wlm h6{margin:6px 12px 2px;font:700 11px Inter,system-ui,sans-serif;color:#9598a1;text-transform:uppercase;letter-spacing:.03em}
.wlm button{display:flex;width:100%;align-items:center;justify-content:space-between;border:0;background:none;padding:7px 12px;font:14px Inter,system-ui,sans-serif;color:#131722;cursor:pointer;text-align:left}
.wlm button:hover{background:#f0f3fa}.wlm button.on{color:#2962ff;font-weight:600}.wlm .nw{color:#16a34a;font-weight:600}
.wle2{display:flex;gap:4px;margin:0 8px 6px 10px}.wle2[hidden]{display:none}
.wle2 input{flex:1;min-width:0;border:1px solid #d1d4dc;border-radius:6px;padding:5px 8px;font:13px Inter,system-ui,sans-serif;text-transform:uppercase}
.wle2 button{border:0;border-radius:6px;background:#16a34a;color:#fff;font:700 13px Inter,system-ui,sans-serif;padding:0 9px;cursor:pointer}
.wle2 .ic{background:#f0f3fa;color:#131722;font-weight:400;padding:0 7px}
.wlst{font:12px Inter,system-ui,sans-serif;color:#787b86;padding:0 10px 4px;min-height:4px}
.wll{flex:1;overflow:auto;border-top:1px solid #e0e3eb}
.wlr{display:grid;grid-template-columns:1fr auto;gap:1px 6px;padding:8px 10px;border-bottom:1px solid #f0f3fa;border-left:3px solid transparent;cursor:pointer;position:relative}
.wlr:hover{background:#f5f7fa}.wlr.on{background:#e8eefc;border-left-color:#2962ff}
.wlr b{font:700 14px Inter,system-ui,sans-serif;color:#131722}.wlr .p{font:600 14px Inter,system-ui,sans-serif;color:#131722;text-align:right}
.wlr small{font:12px Inter,system-ui,sans-serif;color:#787b86;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wlr .c{font-size:12.5px;text-align:right;white-space:nowrap}
.wlr .up{color:#089981}.wlr .dn{color:#f23645}.wlr .eq{color:#d4a20a}
.wlr .x{position:absolute;left:52px;top:7px;border:0;background:#fee2e2;color:#dc2626;border-radius:4px;cursor:pointer;font-size:11px;padding:1px 5px;display:none}.wlr:hover .x{display:block}
.wle{padding:14px 12px;color:#787b86;font:13px/1.5 Inter,system-ui,sans-serif}
.wlb{display:inline-flex;align-items:center;border:1px solid #d1d4dc;border-radius:8px;background:#fff;font:600 13px Inter,system-ui,sans-serif;padding:0 10px;min-height:36px;cursor:pointer;color:#131722}
.wlb.on{border-color:#2962ff;color:#2962ff}
@media(max-width:760px){.cw{display:block}.wl{position:fixed;inset:auto 8px 8px 8px;height:66svh;z-index:40;box-shadow:0 10px 40px #0004}.wlr .x{display:block}}`;
document.head.appendChild(st);
const cw=document.createElement('div');cw.className='cw';const cm=document.createElement('div');cm.className='cm';box.before(cw);cw.append(cm);
for(const el of [box,...document.querySelectorAll('.pw')])cm.append(el);
const as=document.createElement('aside');as.className='wl';as.innerHTML=`<div class="wli"><div class="wlh"><button type="button" class="wls" id="wls"><span id="wln"></span>▾</button><button type="button" id="wlx" title="Ẩn Watchlist">✕</button></div>
<div class="wlm" id="wlm" hidden></div>
<form class="wle2" id="wla"><input id="wli" placeholder="Thêm mã, vd FPT" maxlength="10" autocomplete="off"><button>+ Thêm</button><button type="button" class="ic" id="wlr" title="Đổi tên danh sách">✎</button><button type="button" class="ic" id="wld" title="Xoá danh sách">🗑</button></form>
<div class="wlst" id="wlst"></div><div class="wll" id="wll"></div></div>`;cw.append(as);
const tb=document.createElement('button');tb.type='button';tb.className='wlb';tb.textContent='★ Watchlist';const row=document.querySelector('.tvrow');if(row){const r=$('tvreset');(r||row.lastChild).after(tb)}
const mob=()=>matchMedia('(max-width:760px)').matches;
const setOpen=v=>{as.hidden=!v;tb.classList.toggle('on',v);if(!mob())localStorage.setItem(OPEN,v?'1':'0')};
setOpen(mob()?false:localStorage.getItem(OPEN)!=='0');
tb.onclick=()=>setOpen(as.hidden);$('wlx').onclick=()=>setOpen(false);
const cur=()=>(new URLSearchParams(location.search).get('s')||($('tvsym')||{}).value||'').toUpperCase();
const fmt=(v,d)=>v==null||isNaN(v)?'':v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const stat=t=>{$('wlst').textContent=t||''};
function menu(){const it=(g,l)=>`<button type="button" data-g="${g}" data-n="${esc(l.n)}" class="${C.g===g&&C.n===l.n?'on':''}"><span>${esc(l.n)}</span>${C.g===g&&C.n===l.n?'✓':`<small style="color:#9598a1">${l.s.length}</small>`}</button>`;
 $('wlm').innerHTML='<h6>Danh sách Nghĩa SMC</h6>'+SMC.map(l=>it('smc',l)).join('')+(adm()?'<button type="button" class="nw" data-new="smc">+ Tạo danh sách Nghĩa SMC</button>':'')+'<h6>Danh sách của tôi</h6>'+MINE.map(l=>it('me',l)).join('')+'<button type="button" class="nw" data-new="me">+ Tạo danh sách của tôi</button>'}
function draw(){const L=curL();$('wln').textContent=L.n||'Watchlist';$('wla').hidden=!canEdit();
 const c=cur(),ll=$('wll'),ed=canEdit();
 if(!L.s.length){ll.innerHTML=`<div class="wle">${ed?'Danh sách trống. Gõ mã vào ô trên rồi bấm "+ Thêm".':'Danh sách này đang được cập nhật.'}</div>`;return}
 ll.innerHTML=L.s.map(s=>{const q=Q[s]||{},d=q.ch==null?'':q.ch>0?'up':q.ch<0?'dn':'eq';
  return `<div class="wlr${s===c?' on':''}" data-s="${esc(s)}"><b>${esc(s)}</b><span class="p">${fmt(q.p,2)}</span><small>${esc(names[s]||NM[s]||'')}</small><span class="c ${d}">${q.ch==null?'':(q.ch>0?'+':'')+fmt(q.ch,2)+' / '+(q.ch>0?'+':'')+fmt(q.pc,2)+'%'}</span>${ed?`<button type="button" class="x" data-r="${esc(s)}" title="Bỏ mã khỏi danh sách">✕ bỏ</button>`:''}</div>`}).join('')}
let svT=0;function save(){if(C.g==='me'){lw(KM,MINE);stat('Đã lưu trên máy này ✓');return}
 if(!adm()||!window.nsmcPub)return;clearTimeout(svT);stat('Đang lưu...');svT=setTimeout(async()=>{try{await window.nsmcPub.set({lists:SMC.map(l=>({n:l.n,s:l.s})),at:Date.now()});stat('Đã lưu cho mọi khách ✓')}catch(e){stat('Lỗi lưu: '+(e.code||e.message))}},400)}
async function quote(s){try{const to=Math.floor(Date.now()/1000)+86400,r=await fetch(`https://dchart-api.vndirect.com.vn/dchart/history?resolution=D&symbol=${encodeURIComponent(s)}&from=${to-86400*20}&to=${to}`),j=await r.json();const c=j.c||[];if(c.length){const p=c[c.length-1],b=c.length>1?c[c.length-2]:p;Q[s]={p,ch:p-b,pc:b?(p-b)/b*100:0}}}catch(e){}}
async function nmz(a){const need=a.filter(s=>!names[s]&&!NM[s]);if(!need.length)return;try{const j=await (await fetch('https://api-finfo.vndirect.com.vn/v4/stocks?q=code:'+need.join(',')+'&size='+need.length)).json();for(const d of j.data||[])names[d.code]=(d.shortName||d.companyName||'').trim();for(const s of need)if(!names[s])names[s]=' '}catch(e){}}
let busy=false;async function refresh(all){if(busy)return;busy=true;const a=curL().s.filter(s=>all||!Q[s]);await Promise.all([nmz(curL().s),...a.map(quote)]);busy=false;draw()}
const pick=(g,n)=>{C={g,n};lw(KC,C);$('wlm').hidden=true;stat('');draw();refresh()};
as.addEventListener('click',e=>{
 if(e.target.closest('#wls')){menu();$('wlm').hidden=!$('wlm').hidden;return}
 const nw=e.target.closest('[data-new]');if(nw){const g=nw.dataset.new,n=(prompt('Tên danh sách mới:')||'').trim().slice(0,40);if(!n)return;const A=G(g);if(A.some(l=>l.n===n)){alert('Đã có danh sách tên này.');return}A.push({n,s:[]});C={g,n};lw(KC,C);save();$('wlm').hidden=true;draw();return}
 const mi=e.target.closest('.wlm [data-g]');if(mi){pick(mi.dataset.g,mi.dataset.n);return}
 if(!e.target.closest('.wlm'))$('wlm').hidden=true;
 const r=e.target.closest('[data-r]');if(r){e.stopPropagation();const L=curL();L.s=L.s.filter(x=>x!==r.dataset.r);save();draw();return}
 const w=e.target.closest('.wlr');if(w){const i=$('tvsym'),f=$('tvq');if(i&&f){i.value=w.dataset.s;f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true}))}if(mob())setOpen(false);setTimeout(draw,50)}});
$('wla').addEventListener('submit',async e=>{e.preventDefault();const v=$('wli').value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(!v||!canEdit())return;const L=curL();if(!L.s.includes(v)){L.s.push(v);save()}$('wli').value='';draw();await Promise.all([nmz([v]),quote(v)]);draw()});
$('wlr').onclick=()=>{const L=curL(),n=(prompt('Tên mới cho danh sách:',L.n)||'').trim().slice(0,40);if(!n||n===L.n)return;if(G(C.g).some(l=>l.n===n)){alert('Đã có danh sách tên này.');return}L.n=n;C.n=n;lw(KC,C);save();draw()};
$('wld').onclick=()=>{const L=curL();if(!confirm('Xoá danh sách "'+L.n+'"?'))return;const A=G(C.g),i=A.indexOf(L);if(i>=0)A.splice(i,1);save();const B=A[0]||SMC[0];C={g:A[0]?C.g:'smc',n:B?B.n:''};lw(KC,C);draw();refresh()};
const q=$('tvq');if(q)q.addEventListener('submit',()=>setTimeout(draw,50));
document.addEventListener('nsmc-access',()=>draw());
let pubDone=false;async function pub(){if(pubDone||!window.nsmcPub)return;pubDone=true;try{const d=await window.nsmcPub.get();if(d&&Array.isArray(d.lists)&&d.lists.length){SMC=d.lists.map(l=>({n:String(l.n),s:(l.s||[]).map(String)}));draw();refresh()}}catch(e){}}
document.addEventListener('nsmc-pub',pub);pub();
draw();refresh(true);setInterval(()=>{if(document.visibilityState!=='visible')return;const n=new Date(Date.now()+7*3600e3),d=n.getUTCDay(),m=n.getUTCHours()*60+n.getUTCMinutes();if(d>0&&d<6&&m>=540&&m<=905)refresh(true)},30000);
})();
