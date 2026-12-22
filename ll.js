// Lệnh lớn (cá mập): khung bên hông chart, dữ liệu khớp lệnh từng giao dịch từ VNDirect finfo
(()=>{
const $=id=>document.getElementById(id);
const box=$('chart');if(!box)return;
const OPEN='nsmc_ll_open',THR='nsmc_ll_thr';
const API='https://api-finfo.vndirect.com.vn/v4/stock_intraday_latest';
const st=document.createElement('style');st.textContent=`
.ll{flex:0 0 280px;position:relative;border:1px solid #e0e3eb;border-radius:14px;background:#fff}.ll[hidden]{display:none}
.lli{position:absolute;inset:0;display:flex;flex-direction:column;border-radius:14px;overflow:hidden;font:13px Inter,system-ui,sans-serif;color:#131722}
.llh{display:flex;align-items:center;gap:6px;padding:8px 8px 6px 10px;font-weight:700;font-size:15px}
.llh b{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.llh select{border:1px solid #d1d4dc;border-radius:6px;padding:3px 4px;font:12px Inter,system-ui,sans-serif;background:#fff}
.llh button{border:0;background:none;font-size:17px;cursor:pointer;color:#5d606b;padding:2px}
.lls{padding:2px 10px 8px;border-bottom:1px solid #e0e3eb}
.lls .r{display:flex;justify-content:space-between;padding:2px 0}.lls .r span{color:#5d606b}
.lls .bar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:#f0f3fa;margin:6px 0 4px}
.lls .bar i{display:block}.up{color:#089981}.dn{color:#f23645}.ac{color:#7c3aed}
.lls .nt{font-size:11px;color:#9598a1;margin-top:4px;line-height:1.35}
.llt{display:grid;grid-template-columns:58px 30px 1fr 1fr 50px;gap:0 4px;padding:5px 10px;font-size:12px;color:#787b86;border-bottom:1px solid #f0f3fa}
.lll{flex:1;overflow:auto}
.lll .x{display:grid;grid-template-columns:58px 30px 1fr 1fr 50px;gap:0 4px;padding:4px 10px;border-bottom:1px solid #f5f7fa;font-size:12.5px}
.lll .x>*{text-align:right}.lll .x>:first-child,.lll .x>:nth-child(2),.llt>:first-child,.llt>:nth-child(2){text-align:left}.llt>*{text-align:right}
.lll .x.b{background:#08998110}.lll .x.s{background:#f2364510}
.lle{padding:14px 12px;color:#787b86;line-height:1.5}
.llb{display:inline-flex;align-items:center;border:1px solid #d1d4dc;border-radius:8px;background:#fff;font:600 13px Inter,system-ui,sans-serif;padding:0 10px;min-height:36px;cursor:pointer;color:#131722}
.llb[hidden]{display:none}.llb.on{border-color:#2962ff;color:#2962ff}
@media(max-width:760px){.ll{position:fixed;inset:auto 8px 8px 8px;height:66svh;z-index:41;box-shadow:0 10px 40px #0004}}`;
document.head.appendChild(st);
let cw=document.querySelector('.cw');
if(!cw){cw=document.createElement('div');cw.className='cw';const cm=document.createElement('div');cm.className='cm';box.before(cw);cw.append(cm);for(const el of [box,...document.querySelectorAll('.pw')])cm.append(el);
 const s2=document.createElement('style');s2.textContent='.cw{display:flex;gap:10px;align-items:stretch}.cm{flex:1;min-width:0}@media(max-width:760px){.cw{display:block}}';document.head.appendChild(s2)}
const as=document.createElement('aside');as.className='ll';as.innerHTML=`<div class="lli"><div class="llh"><b id="llt">🦈 Lệnh lớn</b>
<select id="llthr" title="Ngưỡng giá trị một lệnh"><option value="0">Tự động</option><option value="2e8">≥ 200 tr</option><option value="5e8">≥ 500 tr</option><option value="1e9">≥ 1 tỷ</option><option value="3e9">≥ 3 tỷ</option><option value="1e10">≥ 10 tỷ</option></select>
<button type="button" id="llx" title="Ẩn Lệnh lớn">✕</button></div>
<div class="lls" id="lls"></div>
<div class="llt"><span>Giờ</span><span>M/B</span><span>Giá</span><span>KL</span><span>GT tỷ</span></div>
<div class="lll" id="lll"></div></div>`;
cw.append(as);
const tb=document.createElement('button');tb.type='button';tb.className='llb';tb.textContent='🦈 Lệnh lớn';
const wlb=document.querySelector('.wlb'),row=document.querySelector('.tvrow');
if(wlb)wlb.after(tb);else if(row)row.append(tb);
const mob=()=>matchMedia('(max-width:760px)').matches;
const setOpen=v=>{as.hidden=!v;tb.classList.toggle('on',v);if(!mob())localStorage.setItem(OPEN,v?'1':'0');if(v)load(true)};
const sel=$('llthr');sel.value=localStorage.getItem(THR)||'0';
sel.onchange=()=>{localStorage.setItem(THR,sel.value);render()};
const cur=()=>(new URLSearchParams(location.search).get('s')||($('tvsym')||{}).value||'').toUpperCase();
const isStock=s=>/^[A-Z0-9]{3}$/.test(s)&&!/^VN\d/.test(s);
const nf=(v,d=0)=>v.toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});
const ty=v=>nf(v/1e9,v>=1e10?0:1);
let sym='',D=null,busy=false,lastLoad=0;
async function fetchAll(s){
 const out=[];for(let p=1;p<=12;p++){
  const r=await fetch(`${API}?q=code:${s}&sort=time:desc&size=5000&page=${p}`).then(r=>r.json());
  const a=r.data||[];out.push(...a);if(p>=(r.totalPages||1)||!a.length)break}
 return out}
async function load(force){
 const s=cur();if(as.hidden||busy||!OK())return;
 if(!force&&s===sym&&Date.now()-lastLoad<14000)return;
 if(s!==sym){sym=s;D=null;$('lll').innerHTML='';}
 $('llt').textContent='🦈 Lệnh lớn '+(s||'');
 if(!isStock(s)){D=null;$('lls').innerHTML='';$('lll').innerHTML='<div class="lle">Lệnh lớn chỉ có cho cổ phiếu. Chọn một mã cổ phiếu để xem.</div>';return}
 busy=true;try{const a=await fetchAll(s);if(s===cur())D=a,lastLoad=Date.now()}catch(e){if(!D)$('lll').innerHTML='<div class="lle">Chưa tải được dữ liệu khớp lệnh, thử lại sau.</div>'}busy=false;render()}
function render(){
 if(!D)return;const a=D;
 if(!a.length){$('lls').innerHTML='';$('lll').innerHTML='<div class="lle">Chưa có giao dịch khớp lệnh.</div>';return}
 const tot=Math.max(...a.map(x=>x.accumulatedVal||0));
 let thr=+sel.value;if(!thr)thr=Math.min(3e9,Math.max(1e8,tot/200));
 const v=x=>x.lastVol*x.last*1000;
 const big=a.filter(x=>v(x)>=thr);
 let mb=0,bb=0,ac=0,nm=0,nb=0;for(const x of big){const g=v(x);if(x.side==='PB'){mb+=g;nm++}else if(x.side==='PS'){bb+=g;nb++}else ac+=g}
 const net=mb-bb,sum=mb+bb||1,day=a[0].tradingDate.split('-').reverse().slice(0,2).join('/');
 $('lls').innerHTML=`<div class="r"><span>Phiên ${day} · ngưỡng ${ty(thr)} tỷ</span><span>${big.length} lệnh</span></div>
<div class="bar"><i style="width:${mb/sum*100}%;background:#089981"></i><i style="width:${bb/sum*100}%;background:#f23645"></i></div>
<div class="r"><span>Cầu chủ động lớn</span><b class="up">${ty(mb)} tỷ · ${nm}</b></div>
<div class="r"><span>Cung chủ động lớn</span><b class="dn">${ty(bb)} tỷ · ${nb}</b></div>
<div class="r"><span>Ròng lệnh lớn</span><b class="${net>=0?'up':'dn'}">${net>=0?'+':''}${ty(net)} tỷ</b></div>
${ac?`<div class="r"><span>Lệnh lớn ATO/ATC</span><b class="ac">${ty(ac)} tỷ</b></div>`:''}
<div class="r"><span>Tỷ trọng lệnh lớn / tổng GT</span><b>${nf((mb+bb+ac)/(tot||1)*100)}%</b></div>
<div class="nt">Mỗi dòng là một lần khớp lệnh. M = cầu chủ động, B = cung chủ động. Lệnh lớn có thể bị chia nhỏ nên đây là ước tính, chỉ để tham khảo.</div>`;
 $('lll').innerHTML=big.slice(0,400).map(x=>{const k=x.side==='PB'?'b':x.side==='PS'?'s':'',lb=x.side==='PB'?'<b class="up">M</b>':x.side==='PS'?'<b class="dn">B</b>':`<b class="ac">${x.side==='ATC'?'ATC':'ATO'}</b>`;
  return `<div class="x ${k}"><span>${x.time}</span>${lb}<span>${nf(x.last,2)}</span><span>${nf(x.lastVol)}</span><span>${nf(v(x)/1e9,2)}</span></div>`}).join('')||'<div class="lle">Chưa có lệnh nào vượt ngưỡng.</div>'}
const OK=()=>{const a=window.nsmcAccess;return !!(a&&(a.kh||a.nv||a.tr))};
const gate=()=>{const ok=OK();tb.hidden=!ok;if(!ok){as.hidden=true;tb.classList.remove('on');D=null;$('lll').innerHTML='';$('lls').innerHTML=''}else if(as.hidden&&!mob()&&localStorage.getItem(OPEN)==='1')setOpen(true)};
tb.hidden=true;as.hidden=true;document.addEventListener('nsmc-access',gate);if(window.nsmcAccess)gate();
tb.onclick=()=>{if(OK())setOpen(as.hidden)};$('llx').onclick=()=>setOpen(false);
const inSess=()=>{const n=new Date(Date.now()+7*3600e3),d=n.getUTCDay(),m=n.getUTCHours()*60+n.getUTCMinutes();return d>0&&d<6&&m>=540&&m<=905};
setInterval(()=>{if(as.hidden||document.hidden)return;const s=cur();if(s!==sym)load(true);else if(inSess())load(false)},1000);
})();
