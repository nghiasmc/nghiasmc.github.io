(()=>{
const WL=['VNINDEX','VN30','VN30F1M','VN30F2M','VCB','BID','CTG','TCB','HPG'];
const NM={VNINDEX:'Chỉ số VNINDEX',VN30:'Chỉ số VN30',HNX:'Chỉ số HNX',HNXINDEX:'Chỉ số HNX',UPCOM:'Chỉ số UPCOM',VN30F1M:'HĐ tương lai VN30 tháng gần',VN30F2M:'HĐ tương lai VN30 tháng sau',VN30F1Q:'HĐ tương lai VN30 quý gần',VN30F2Q:'HĐ tương lai VN30 quý sau'};
const KEY='nsmc_wl',TAB='nsmc_wlt',OPEN='nsmc_wlo';
const $=id=>document.getElementById(id),box=document.querySelector('.tvbox');if(!box)return;
const mine=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}},saveMine=a=>localStorage.setItem(KEY,JSON.stringify(a));
let tab=localStorage.getItem(TAB)||'smc';const Q={},names={};
const st=document.createElement('style');st.textContent=`
.cw{display:flex;gap:10px;align-items:stretch}.cm{flex:1;min-width:0}
.wl{flex:0 0 250px;position:relative;border:1px solid #e0e3eb;border-radius:14px;background:#fff;overflow:hidden}.wl[hidden]{display:none}
.wli{position:absolute;inset:0;display:flex;flex-direction:column}
.wlh{display:flex;align-items:center;justify-content:space-between;padding:8px 10px 4px;font:700 15px Inter,system-ui,sans-serif;color:#131722}
.wlh button{border:0;background:none;font-size:18px;cursor:pointer;color:#5d606b;line-height:1}
.wlt{display:flex;margin:4px 10px 6px;border:1px solid #d1d4dc;border-radius:6px;overflow:hidden}
.wlt button{flex:1;border:0;background:#fff;padding:5px 4px;font:600 12px Inter,system-ui,sans-serif;color:#131722;cursor:pointer}.wlt button+button{border-left:1px solid #d1d4dc}
.wlt button.on{background:#2962ff;color:#fff}
.wla{display:flex;gap:4px;margin:0 10px 6px}.wla[hidden]{display:none}.wla input{flex:1;min-width:0;border:1px solid #d1d4dc;border-radius:6px;padding:5px 8px;font:13px Inter,system-ui,sans-serif;text-transform:uppercase}
.wla button{border:0;border-radius:6px;background:#16a34a;color:#fff;font:700 13px Inter,system-ui,sans-serif;padding:0 10px;cursor:pointer}
.wll{flex:1;overflow:auto;border-top:1px solid #e0e3eb}
.wlr{display:grid;grid-template-columns:1fr auto;gap:1px 6px;padding:8px 10px;border-bottom:1px solid #f0f3fa;border-left:3px solid transparent;cursor:pointer;position:relative}
.wlr:hover{background:#f5f7fa}.wlr.on{background:#e8eefc;border-left-color:#2962ff}
.wlr b{font:700 14px Inter,system-ui,sans-serif;color:#131722}.wlr .p{font:600 14px Inter,system-ui,sans-serif;color:#131722;text-align:right}
.wlr small{font:12px Inter,system-ui,sans-serif;color:#787b86;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wlr .c{font-size:12.5px;text-align:right;white-space:nowrap}
.wlr .up{color:#089981}.wlr .dn{color:#f23645}.wlr .eq{color:#d4a20a}
.wlr .x{position:absolute;right:2px;top:2px;border:0;background:none;color:#b2b5be;cursor:pointer;font-size:12px;display:none}.wlr:hover .x{display:block}
.wle{padding:14px 12px;color:#787b86;font:13px/1.5 Inter,system-ui,sans-serif}
.wlb{display:inline-flex;align-items:center;border:1px solid #d1d4dc;border-radius:8px;background:#fff;font:600 13px Inter,system-ui,sans-serif;padding:0 10px;min-height:36px;cursor:pointer;color:#131722}
.wlb.on{border-color:#2962ff;color:#2962ff}
@media(max-width:760px){.cw{display:block}.wl{position:fixed;inset:auto 8px 8px 8px;height:62svh;z-index:40;box-shadow:0 10px 40px #0004}}`;
document.head.appendChild(st);
const cw=document.createElement('div');cw.className='cw';const cm=document.createElement('div');cm.className='cm';box.before(cw);cw.append(cm);
for(const el of [box,...document.querySelectorAll('.pw')])cm.append(el);
const as=document.createElement('aside');as.className='wl';as.innerHTML=`<div class="wli"><div class="wlh"><span>Watchlist</span><button type="button" id="wlx" title="Ẩn">✕</button></div>
<div class="wlt"><button type="button" data-t="smc">List Nghĩa SMC</button><button type="button" data-t="me">List của tôi</button></div>
<form class="wla" id="wla"><input id="wli" placeholder="Thêm mã, vd FPT" maxlength="10" autocomplete="off"><button>+ Thêm</button></form><div class="wll" id="wll"></div></div>`;cw.append(as);
const tb=document.createElement('button');tb.type='button';tb.className='wlb';tb.textContent='★ Watchlist';const row=document.querySelector('.tvrow');if(row){const r=$('tvreset');(r||row.lastChild).after(tb)}
const mob=()=>matchMedia('(max-width:760px)').matches;
const setOpen=v=>{as.hidden=!v;tb.classList.toggle('on',v);if(!mob())localStorage.setItem(OPEN,v?'1':'0')};
setOpen(mob()?false:localStorage.getItem(OPEN)!=='0');
tb.onclick=()=>setOpen(as.hidden);$('wlx').onclick=()=>setOpen(false);
const cur=()=>(new URLSearchParams(location.search).get('s')||($('tvsym')||{}).value||'').toUpperCase();
const list=()=>tab==='me'?mine():WL;
const fmt=(v,d)=>v==null||isNaN(v)?'':v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function draw(){
 for(const b of as.querySelectorAll('[data-t]'))b.classList.toggle('on',b.dataset.t===tab);
 $('wla').hidden=tab!=='me';const L=list(),c=cur(),ll=$('wll');
 if(!L.length){ll.innerHTML='<div class="wle">Chưa có mã nào. Gõ mã vào ô trên rồi bấm "+ Thêm" để theo dõi.</div>';return}
 ll.innerHTML=L.map(s=>{const q=Q[s]||{},d=q.ch==null?'':q.ch>0?'up':q.ch<0?'dn':'eq',dg=q.p>=500?2:2;
  return `<div class="wlr${s===c?' on':''}" data-s="${esc(s)}"><b>${esc(s)}</b><span class="p">${fmt(q.p,dg)}</span><small>${esc(names[s]||NM[s]||'')}</small><span class="c ${d}">${q.ch==null?'':(q.ch>0?'+':'')+fmt(q.ch,2)+' / '+(q.ch>0?'+':'')+fmt(q.pc,2)+'%'}</span>${tab==='me'?`<button type="button" class="x" data-r="${esc(s)}" title="Bỏ mã">✕</button>`:''}</div>`}).join('');
}
async function quote(s){try{const to=Math.floor(Date.now()/1000)+86400,r=await fetch(`https://dchart-api.vndirect.com.vn/dchart/history?resolution=D&symbol=${encodeURIComponent(s)}&from=${to-86400*20}&to=${to}`),j=await r.json();const c=j.c||[];if(c.length){const p=c[c.length-1],b=c.length>1?c[c.length-2]:p;Q[s]={p,ch:p-b,pc:b?(p-b)/b*100:0}}}catch(e){}}
async function nmz(a){const need=a.filter(s=>!names[s]&&!NM[s]);if(!need.length)return;try{const j=await (await fetch('https://api-finfo.vndirect.com.vn/v4/stocks?q=code:'+need.join(',')+'&size='+need.length)).json();for(const d of j.data||[])names[d.code]=(d.shortName||d.companyName||'').trim()}catch(e){}}
let busy=false;async function refresh(){if(busy)return;busy=true;const a=[...new Set([...WL,...mine()])];await Promise.all([nmz(a),...a.map(quote)]);busy=false;draw()}
as.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){tab=t.dataset.t;localStorage.setItem(TAB,tab);draw();return}
 const r=e.target.closest('[data-r]');if(r){e.stopPropagation();saveMine(mine().filter(x=>x!==r.dataset.r));draw();return}
 const w=e.target.closest('.wlr');if(w){const i=$('tvsym'),f=$('tvq');if(i&&f){i.value=w.dataset.s;f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true}))}if(mob())setOpen(false);setTimeout(draw,50)}});
$('wla').addEventListener('submit',async e=>{e.preventDefault();const v=$('wli').value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(!v)return;const m=mine();if(!m.includes(v)){m.push(v);saveMine(m)}$('wli').value='';draw();await Promise.all([nmz([v]),quote(v)]);draw()});
const q=$('tvq');if(q)q.addEventListener('submit',()=>setTimeout(draw,50));
draw();refresh();setInterval(()=>{if(document.visibilityState!=='visible')return;const n=new Date(Date.now()+7*3600e3),d=n.getUTCDay(),m=n.getUTCHours()*60+n.getUTCMinutes();if(d>0&&d<6&&m>=540&&m<=905)refresh()},30000);
})();
