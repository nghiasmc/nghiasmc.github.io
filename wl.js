
/* Bộ gõ tiếng Việt (Telex) biến GAS thành GÁ, VIX thành VĨ, MWG thành MƯG: đổi lại thành mã đúng */
window.maVN=s=>{s=String(s||'').trim().toUpperCase();if(s=='HNXINDEX')return 'HNX';if(s=='UPCOMINDEX')return 'UPCOM';if(/^[A-Z0-9]*$/.test(s))return s;const T={'\u0301':'S','\u0300':'F','\u0309':'R','\u0303':'X','\u0323':'J'};let o='',tone='';for(const c of s.normalize('NFD')){if(c=='Đ')o+='DD';else if(T[c])tone=T[c];else if(c=='\u0302')o+=o.slice(-1);else if(c=='\u031b')o=(o.slice(-1)=='U'?o.slice(0,-1):o)+'W';else if(c=='\u0306')o+='W';else if(/[A-Z0-9]/.test(c))o+=c}return o+tone};
(()=>{
const DEF=[{"n":"00 Bắt đáy","s":["VCB","BID","VPB","HDB","VPX","VCI","DSE","FTS","BVH","VHM","PDR","NLG","SCR","EVG","BCM","VCG","LCG","MST","C69","DCM","DPM","BSR","PLX","PVS","PVT","PVP","GEX","PNJ","PAN","HHS","MZG","FIT"]},{"n":"00 Siêu trend","s":["NVB","ABB","KLB","PCB","LPS","ORS","AAS","VPI","TLD","KBC","IDC","PC1","HTN","AMS","PET","HDG","HVN","FRT","ELC","SAB","QNS","TLG","NAF","HNM","VPL","DLG"]},{"n":"List Theo doi","s":["VNINDEX","VN30","VN30F1M","VN30F2M","VCB","BID","CTG","TCB","HPG","VHM","VIC","VRE","ACB","BCM","BVH","FPT","GAS","GVR","HDB","LPB","MBB","MSN","MWG","PLX","SAB","SHB","SSB","SSI","STB","VIB","VJC","VNM","VPB","TPB"]},{"n":"00 PS - VN30","s":["VNINDEX","VN30F1M","VN30","VIC","VHM","VCB","CTG","BID","TCB","VPB","MBB","MCH","VPL","GAS","HPG","HDB","STB","ACB","BSR","VNM","GVR","MSN","VJC","MWG","LPB","TCX","FPT","SAB","SSI","SHB","VRE","SSB","VIB"]},{"n":"00 Theo dõi","s":["FPT","CMG","FRT","ACB","BID"]},{"n":"01 Ngân hàng","s":["VCB","CTG","BID","TCB","VPB","MBB","HDB","STB","ACB","LPB","MSB","SHB","SSB","NVB","VIB","TPB","ABB","OCB","EIB","NAB","KLB","BVB","PCB","VAB"]},{"n":"02 Chứng khoán - Tài chính","s":["TCX","VCK","SSI","VPX","HCM","VIX","VCI","VND","MBS","SHS","ORS","DSE","EVF","BSI","FTS","CTS","VDS","AAS","BVS","VFS","APS"]},{"n":"03 Bảo hiểm","s":["BVH"]},{"n":"04 BĐS dân dụng","s":["VIC","VHM","VRE","NVL","VPI","KDH","DXG","TCH","PDR","NLG","DIG","CEO","IJC","VC3","DXS","HDC","KHG","SCR","NTL","HQC","HPX","EVG","KOS","LDG","TIG","NRC","AAV","CRE","TLD"]},{"n":"05 BĐS KCN","s":["BCM","KBC","VGC","IDC","SZC"]},{"n":"06 Xây dựng - Đầu tư công","s":["HUT","VCG","CII","PC1","CTD","HHV","DPG","FCN","CTI","LCG","HBC","MST","AMS","CDC","HTN"]},{"n":"07 Thép - Vật liệu - Khoáng sản","s":["HPG","MSR","HSG","NKG","HT1","KSB","VGS","HDA","TVN","SHI"]},{"n":"16 Dệt may","s":["TNG","TCM","VGT"]},{"n":"11 Cảng - Logistics - Hàng không","s":["ACV","VJC","HVN","GMD","PHP","VTP","VSC","VOS","TCO","HAH","DXP"]},{"n":"12 Bán lẻ","s":["MWG","FRT","DGW","PNJ"]},{"n":"13 Công nghệ - Viễn thông","s":["FPT","CTR","CMG","YEG","ELC","VGI"]},{"n":"15 Thủy sản","s":["VHC","ANV"]},{"n":"14 Tiêu dùng - Thực phẩm","s":["MCH","VPL","VNM","MSN","SAB","VEA","SBT","HAG","BAF","DBC","HNG","TLG","PAN","NAF","HNM"]},{"n":"17 Khác - Đa ngành","s":["LPS","TAL","HHS","MZG","HHP","FIT","DLG","OGC","CRC","TTF","HID","DST","CTF","DHC","CLI"]},{"n":"08 Hóa chất - Phân bón - Cao su - Nhựa","s":["GVR","DCM","DGC","DPM","PHR","AAA","CSV","VTZ","DRI","DPR","TRC","DDV","TDP","PVC"]},{"n":"09 Dầu khí","s":["GAS","BSR","PLX","PVS","PVD","OIL","PVT","PVP","PVC","PET"]},{"n":"10 Điện - Thiết bị điện","s":["POW","GEE","REE","GEX","GEL","NT2","HDG","VCP","TV2"]}];
const NM={VNINDEX:'Chỉ số VNINDEX',VN30:'Chỉ số VN30',HNX:'Chỉ số HNX',HNXINDEX:'Chỉ số HNX',UPCOM:'Chỉ số UPCOM',VN30F1M:'HĐ tương lai VN30 tháng gần',VN30F2M:'HĐ tương lai VN30 tháng sau',VN30F1Q:'HĐ tương lai VN30 quý gần',VN30F2Q:'HĐ tương lai VN30 quý sau'};
const KM='nsmc_wls',KC='nsmc_wlc',OPEN='nsmc_wlo';
const $=id=>document.getElementById(id),box=document.querySelector('.tvbox');if(!box)return;
const ls=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},lw=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let SMC=[];
let MINE=ls(KM,null);if(!MINE){MINE=JSON.parse(JSON.stringify(DEF));lw(KM,MINE)}
/* 27/12/2026: bỏ PVX, BGE, POM (gần như không giao dịch) khỏi danh sách mặc định đã lưu trên máy; danh sách khách đã tự sửa thì giữ nguyên */
{const BO=['PVX','BGE','POM'];let d=0;MINE.forEach(l=>{const m=DEF.find(x=>x.n===l.n);if(!m||!Array.isArray(l.s)||!l.s.some(s=>BO.includes(s)))return;const s=l.s.filter(s=>!BO.includes(s));if(s.join()===m.s.join()){l.s=s;d=1}});if(d)lw(KM,MINE)}
let C=ls(KC,{g:'smc',n:''});if(C.n==='🟢 Xanh Hồng chuyển Xanh')C.n='🟢 Xanh Hồng đang Xanh';const Q={},names={};
const adm=()=>!!(window.nsmcAccess&&window.nsmcAccess.admin);
/* Danh sách theo bộ lọc = mã đang còn tín hiệu của từng hệ thống: loc.html quét và ghi vào nsmc_wlf, ở đây chỉ đọc. Chỉ Khách hàng, KH PS, Full 15 ngày, Nhân viên và quản trị */
const KF='nsmc_wlf',LN=['⭐ Hội tụ','⚓ Bắt đáy','🟣 Chân sóng SMC','🟢 Xanh Hồng đang Xanh','🚀 Siêu trend','💧 Dòng tiền vào','💪 Mạnh hơn VNINDEX'];
const DAU={'⚓ Bắt đáy':['✅','đã có nến đảo chiều'],'🟣 Chân sóng SMC':['🆕','đạt hôm nay'],'🟢 Xanh Hồng đang Xanh':['🆕','đạt hôm nay'],'🚀 Siêu trend':['🆕','đạt hôm nay']};
const VN=['Vốn hóa lớn','Vốn hóa vừa','Vốn hóa nhỏ'],gop=()=>{const g=localStorage.getItem('nsmc_gop');return ['','nganh','von'].includes(g)?g:'nganh'};
const lok=()=>{const a=window.nsmcAccess;return !!(a&&a.user&&(a.admin||a.kh||a.ps||a.tr||a.nv))};
let LOC=[],LT=0,LG=1,LM={},LN2=[];const rdL=()=>{const d=ls(KF,null)||{};LM=d.m||{};LN2=d.ng||[];LT=d.ng&&d.gt==1&&d.v==3?d.t||0:0;LG=d.gt||1;LOC=LN.map(n=>{const l=(d.lists||[]).find(l=>l.n===n)||{s:[]};const h=l.h||[];return{n,s:[...h,...l.s.filter(s=>!h.includes(s))],c:l.c||[],h}})};rdL();
/* "00 Bắt đáy" trong Danh sách của tôi tự chạy theo bộ lọc ⚓ Bắt đáy (anh chốt 29/12). Chỉ tài khoản được xem bộ lọc; khách đã tự sửa danh sách này thì giữ nguyên của khách */
const BD='00 Bắt đáy',KD='nsmc_wl_bd',theoLoc=()=>C.g==='loc'||C.g==='me'&&C.n===BD&&lok(),dongBo=()=>{if(!LT||!lok())return;const a=LOC.find(l=>l.n==='⚓ Bắt đáy'),l=MINE.find(l=>l.n===BD);if(!a||!a.s.length||!l)return;const nay=l.s.join(),moi=a.s.join();if(!adm()&&nay!==moi&&nay!==DEF.find(l=>l.n===BD).s.join()&&nay!==localStorage.getItem(KD))return;if(nay!==moi){l.s=[...a.s];lw(KM,MINE)}localStorage.setItem(KD,moi)};
const G=g=>g==='me'?MINE:g==='loc'?LOC:SMC,curL=()=>C.g==='loc'&&!lok()?{n:C.n,s:[],lock:1}:G(C.g).find(l=>l.n===C.n)||(()=>{const f=SMC[0]?['smc',SMC[0]]:MINE[0]?['me',MINE[0]]:null;if(f){C={g:f[0],n:f[1].n};return f[1]}return null})()||{n:'',s:[],none:1};
const canEdit=()=>!curL().none&&C.g!=='loc'&&(C.g==='me'||adm());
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
.wlg{display:flex;gap:4px;padding:0 8px 6px 10px}.wlg[hidden]{display:none}.wlg button{border:1px solid #d1d4dc;background:#fff;border-radius:999px;padding:4px 10px;font:600 12px Inter,system-ui,sans-serif;color:#131722;cursor:pointer}.wlg button.on{border-color:#16a34a;background:#f0fdf4;color:#15803d}
.wlgr{display:flex;justify-content:space-between;gap:6px;align-items:center;background:#eef2f7;padding:6px 10px;font:12px Inter,system-ui,sans-serif;color:#5d606b;position:sticky;top:0;z-index:2}.wlgr b{flex:1 1 0;min-width:0;color:#131722;font-size:12.5px}.wlgr span{flex:none;white-space:nowrap}.wlgr i{font-style:normal;font-weight:600}.wlgr .up{color:#089981}.wlgr .dn{color:#f23645}
.wll{flex:1;overflow:auto;border-top:1px solid #e0e3eb}
.wlr{display:grid;grid-template-columns:auto 1fr auto;gap:1px 6px;padding:8px 10px;border-bottom:1px solid #f0f3fa;border-left:3px solid transparent;cursor:pointer;position:relative}
.wlr:hover{background:#f5f7fa}.wlr.nen{background:#ecfdf3;border-left-color:#16a34a}.wlr.on{background:#e8eefc;border-left-color:#2962ff}
.wlr b{font:700 14px Inter,system-ui,sans-serif;color:#131722}.wlr .p{font:600 14px Inter,system-ui,sans-serif;color:#131722;text-align:right}
.wlr small{font:12px Inter,system-ui,sans-serif;color:#787b86;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wlr .c{font-size:12.5px;text-align:right;white-space:nowrap}
.wlr .up{color:#089981}.wlr .dn{color:#f23645}.wlr .eq{color:#d4a20a}
.wlr .x{position:absolute;left:70px;top:7px;border:0;background:#fee2e2;color:#dc2626;border-radius:4px;cursor:pointer;font-size:11px;padding:1px 5px;display:none}.wlr:hover .x{display:block}
.wlr .dg{grid-row:span 2;align-self:center;cursor:grab;color:#b2b5be;font-size:16px;padding:4px 2px;touch-action:none;user-select:none}.wlr .dg:hover{color:#2962ff}.wlr.drag{opacity:.45}.wlr.dt{box-shadow:inset 0 2px 0 #2962ff}.wlr.db{box-shadow:inset 0 -2px 0 #2962ff}.wlr .nd{grid-row:span 2}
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
<div class="wlg" id="wlg" hidden><button type="button" data-gop="nganh">Ngành</button><button type="button" data-gop="von">Vốn hóa</button><button type="button" data-gop="">Không chia</button></div><div class="wlst" id="wlst"></div><div class="wll" id="wll"></div></div>`;cw.append(as);
const tb=document.createElement('button');tb.type='button';tb.className='wlb';tb.textContent='★ Watchlist';const row=document.querySelector('.tvrow');if(row){const r=$('tvreset');(r||row.lastChild).after(tb)}
const mob=()=>matchMedia('(max-width:760px)').matches;
const setOpen=v=>{as.hidden=!v;tb.classList.toggle('on',v);if(!mob())localStorage.setItem(OPEN,v?'1':'0')};
setOpen(mob()?false:localStorage.getItem(OPEN)!=='0');
tb.onclick=()=>setOpen(as.hidden);$('wlx').onclick=()=>setOpen(false);tb.addEventListener('click',()=>quet());
const cur=()=>(new URLSearchParams(location.search).get('s')||($('tvsym')||{}).value||'').toUpperCase();
const fmt=(v,d)=>v==null||isNaN(v)?'':v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const stat=t=>{$('wlst').textContent=t||''};
function menu(){const it=(g,l)=>`<button type="button" data-g="${g}" data-n="${esc(l.n)}" class="${C.g===g&&C.n===l.n?'on':''}"><span>${esc(l.n)}</span>${C.g===g&&C.n===l.n?'✓':`<small style="color:#9598a1">${g==='loc'&&!LT?'':l.s.length}</small>`}</button>`;
 $('wlm').innerHTML='<h6>Theo bộ lọc</h6>'+(lok()?LOC.map(l=>it('loc',l)).join(''):'<div class="wle" style="padding:4px 12px 8px">🔒 Dành cho Khách hàng, Khách hàng PS và tài khoản Full 15 ngày.</div>')+'<h6>Danh sách của tôi</h6>'+MINE.map(l=>it('me',l)).join('')+'<button type="button" class="nw" data-new="me">+ Tạo danh sách của tôi</button>'}
function draw(){const L=curL();$('wln').textContent=L.none?'Tạo watchlist':L.n;$('wla').hidden=!canEdit();
 const c=cur(),ll=$('wll'),ed=canEdit();$('wlg').hidden=true;
 if(L.lock){stat('');ll.innerHTML='<div class="wle">'+(window.nsmcAccess?'🔒 Danh sách theo bộ lọc dành cho Khách hàng, Khách hàng PS và tài khoản Full 15 ngày. Bấm tên danh sách ở trên để chọn danh sách khác.':'Đang kiểm tra tài khoản…')+'</div>';return}
 if(C.g==='loc'){stat(LT?'Quét lúc '+new Date(LT).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})+' · '+L.s.length+' mã · GTGD từ '+LG+' tỷ'+(L.c&&L.c.length&&DAU[L.n]&&DAU[L.n][0]!=='🆕'?' · '+DAU[L.n].join(' '):'')+(ifr?' · đang quét lại…':''):'');if(!L.s.length){ll.innerHTML='<div class="wle">'+(LT?'Hiện chưa có mã nào đạt bộ lọc này.':ifr?'Đang quét bộ lọc, chờ khoảng nửa phút…':'Chưa quét được. Mở trang <a href="loc.html">Lọc cổ phiếu</a> để quét.')+'</div>';return}}
 if(C.g==='me'&&L.n===BD&&lok()&&L.s.join()===localStorage.getItem(KD))stat('Tự cập nhật theo bộ lọc Bắt đáy · '+L.s.length+' mã'+(LT?' · quét lúc '+new Date(LT).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'}):'')+(ifr?' · đang quét lại…':''));
 if(L.none){ll.innerHTML='<div class="wle">Chưa có danh sách nào. Bấm ô <b>Tạo watchlist ▾</b> ở trên, chọn <b>+ Tạo danh sách của tôi</b>, đặt tên rồi thêm mã.</div>';return}
 if(!L.s.length){ll.innerHTML=`<div class="wle">${ed?'Danh sách trống. Gõ mã vào ô trên rồi bấm "+ Thêm".':'Danh sách này đang được cập nhật.'}</div>`;return}
 /* mã đạt hôm nay đứng trên cùng, mã các hôm trước còn tín hiệu nằm dưới (anh chốt 29/12) */
 const B=C.g==='me'&&L.n===BD&&lok()&&L.s.join()===localStorage.getItem(KD)?LOC.find(l=>l.n==='⚓ Bắt đáy'):L,nay=B.h||[],dau=s=>(B.c||[]).includes(s)?DAU[B.n]:nay.includes(s)?['🆕','đạt hôm nay']:null;
 const dong=s=>{const q=Q[s]||{},d=q.ch==null?'':q.ch>0?'up':q.ch<0?'dn':'eq';
  return `<div class="wlr${s===c?' on':''}${B.n==='⚓ Bắt đáy'&&B.c.includes(s)?' nen':''}" data-s="${esc(s)}">${ed?'<span class="dg" title="Kéo để đổi thứ tự">⠿</span>':'<span class="nd"></span>'}<b>${esc(s)}${dau(s)?' <span title="'+dau(s)[1]+'">'+dau(s)[0]+'</span>':''}</b><span class="p">${fmt(q.p,2)}</span><small style="grid-column:2">${esc(names[s]||NM[s]||'')}</small><span class="c ${d}">${q.ch==null?'':(q.ch>0?'+':'')+fmt(q.ch,2)+' / '+(q.ch>0?'+':'')+fmt(q.pc,2)+'%'}</span>${ed?`<button type="button" class="x" data-r="${esc(s)}" title="Bỏ mã khỏi danh sách">✕ bỏ</button>`:''}</div>`};
 $('wlg').hidden=C.g!=='loc'||!!L.lock;const g=gop();$('wlg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.gop===g));
 const hd=(n,a)=>{const p=a.map(s=>Q[s]&&Q[s].pc).filter(v=>v!=null),t=p.length?p.reduce((x,y)=>x+y,0)/p.length:null;return `<div class="wlgr"><b>${n}</b><span>${a.length} mã${t==null?'':` · TB <i class="${t>0?'up':t<0?'dn':'eq'}">${t>0?'+':''}${fmt(t,1)}%</i>`}</span></div>`+a.map(dong).join('')},cu=L.s.filter(s=>!nay.includes(s)),tr=C.g==='loc'&&nay.length?hd('🆕 Đạt hôm nay',L.s.filter(s=>nay.includes(s))):'';
 if(C.g!=='loc'){ll.innerHTML=L.s.map(dong).join('');return}
 if(!g){ll.innerHTML=tr+(tr&&cu.length?hd('Các hôm trước',cu):cu.map(dong).join(''));return}
 /* chia nhóm giống trang Lọc cổ phiếu: ngành theo thứ tự cố định (Ngân hàng, Chứng khoán đứng đầu), vốn hóa từ lớn đến nhỏ */
 const M=new Map();(g==='von'?VN:LN2).forEach(v=>M.set(v,[]));
 for(const s of cu){const m=LM[s]||['Khác',2],k=g==='von'?VN[m[1]]:m[0];if(!M.has(k))M.set(k,[]);M.get(k).push(s)}
 ll.innerHTML=tr+[...M].filter(x=>x[1].length).map(x=>hd(...x)).join('')}
let svT=0;function save(){if(C.g==='me'){lw(KM,MINE);stat('Đã lưu trên máy này ✓');return}
 if(!adm())return;lw('nsmc_wls_smc',SMC);if(!window.nsmcPub){stat('Đã lưu trên máy này ✓');return}clearTimeout(svT);stat('Đang lưu...');svT=setTimeout(async()=>{try{await window.nsmcPub.set({lists:SMC.map(l=>({n:l.n,s:l.s})),at:Date.now()});stat('Đã lưu cho mọi khách ✓')}catch(e){stat('Đã lưu trên máy này ✓ (chưa đồng bộ cho khách)')}},400)}
async function quote(s){try{const to=Math.floor(Date.now()/1000)+86400,r=await fetch(`https://dchart-api.vndirect.com.vn/dchart/history?resolution=D&symbol=${encodeURIComponent(s)}&from=${to-86400*20}&to=${to}`),j=await r.json();const c=j.c||[];if(c.length){const p=c[c.length-1],b=c.length>1?c[c.length-2]:p;Q[s]={p,ch:p-b,pc:b?(p-b)/b*100:0}}}catch(e){}}
async function nmz(a){const need=a.filter(s=>!names[s]&&!NM[s]);if(!need.length)return;try{const j=await (await fetch('https://api-finfo.vndirect.com.vn/v4/stocks?q=code:'+need.join(',')+'&size='+need.length)).json();for(const d of j.data||[])names[d.code]=(d.shortName||d.companyName||'').trim();for(const s of need)if(!names[s])names[s]=' '}catch(e){}}
/* kết quả lọc cũ quá 5 phút (trong phiên) hoặc 15 phút thì quét lại ngầm bằng trang Lọc cổ phiếu */
let ifr=null,lanQ=0;const gio=()=>{const n=new Date(Date.now()+7*3600e3),d=n.getUTCDay(),m=n.getUTCHours()*60+n.getUTCMinutes();return d>0&&d<6&&m>=540&&m<=905};
const dong=()=>{if(ifr){ifr.remove();ifr=null}};
function quet(){if(!theoLoc()||!lok()||as.hidden||ifr||Date.now()-LT<(gio()?5:15)*60e3||Date.now()-lanQ<3*60e3)return;lanQ=Date.now();ifr=document.createElement('iframe');ifr.src='loc.html';ifr.title='Quét bộ lọc';ifr.setAttribute('aria-hidden','true');ifr.style.display='none';document.body.append(ifr);const f=ifr;setTimeout(()=>{if(ifr===f){dong();draw()}},120e3);draw()}
window.addEventListener('storage',e=>{if(e.key!==KF)return;rdL();dong();dongBo();if(theoLoc()){draw();refresh()}});
let busy=false;async function refresh(all){if(busy)return;busy=true;const a=curL().s.filter(s=>all||!Q[s]);await Promise.all([nmz(curL().s),...a.map(quote)]);busy=false;draw()}
const pick=(g,n)=>{C={g,n};lw(KC,C);$('wlm').hidden=true;stat('');draw();quet();refresh()};
as.addEventListener('click',e=>{
 if(e.target.closest('#wls')){menu();$('wlm').hidden=!$('wlm').hidden;return}
 const nw=e.target.closest('[data-new]');if(nw){const g=nw.dataset.new,n=(prompt('Tên danh sách mới:')||'').trim().slice(0,40);if(!n)return;const A=G(g);if(A.some(l=>l.n===n)){alert('Đã có danh sách tên này.');return}A.push({n,s:[]});C={g,n};lw(KC,C);save();$('wlm').hidden=true;draw();return}
 const gb=e.target.closest('[data-gop]');if(gb){localStorage.setItem('nsmc_gop',gb.dataset.gop);draw();return}
 const mi=e.target.closest('.wlm [data-g]');if(mi){pick(mi.dataset.g,mi.dataset.n);return}
 if(!e.target.closest('.wlm'))$('wlm').hidden=true;
 const r=e.target.closest('[data-r]');if(r){e.stopPropagation();const L=curL();L.s=L.s.filter(x=>x!==r.dataset.r);save();draw();return}
 if(e.target.closest('.dg'))return;
 const w=e.target.closest('.wlr');if(w){const i=$('tvsym'),f=$('tvq');if(i&&f){i.value=w.dataset.s;f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true}))}if(mob())setOpen(false);setTimeout(draw,50)}});
$('wla').addEventListener('submit',async e=>{e.preventDefault();const v=maVN($('wli').value);if(!v||!canEdit())return;const L=curL();if(!L.s.includes(v)){L.s.push(v);save()}$('wli').value='';draw();await Promise.all([nmz([v]),quote(v)]);draw()});
$('wlr').onclick=()=>{const L=curL(),n=(prompt('Tên mới cho danh sách:',L.n)||'').trim().slice(0,40);if(!n||n===L.n)return;if(G(C.g).some(l=>l.n===n)){alert('Đã có danh sách tên này.');return}L.n=n;C.n=n;lw(KC,C);save();draw()};
$('wld').onclick=()=>{const L=curL();if(!confirm('Xoá danh sách "'+L.n+'"?'))return;const A=G(C.g),i=A.indexOf(L);if(i>=0)A.splice(i,1);save();const B=A[0]||SMC[0];C={g:A[0]?C.g:'smc',n:B?B.n:''};lw(KC,C);draw();refresh()};
$('wll').addEventListener('pointerdown',e=>{const h=e.target.closest('.dg');if(!h||!canEdit())return;e.preventDefault();const ll=$('wll'),row=h.closest('.wlr'),rows=[...ll.querySelectorAll('.wlr')],from=rows.indexOf(row);let to=from;row.classList.add('drag');try{h.setPointerCapture(e.pointerId)}catch(x){}
 const mv=ev=>{const y=ev.clientY,b=ll.getBoundingClientRect();if(y<b.top+24)ll.scrollTop-=12;else if(y>b.bottom-24)ll.scrollTop+=12;to=rows.length;for(let i=0;i<rows.length;i++){const r=rows[i].getBoundingClientRect();if(y<r.top+r.height/2){to=i;break}}rows.forEach(r=>r.classList.remove('dt','db'));if(to<rows.length)rows[to].classList.add('dt');else rows[rows.length-1].classList.add('db')};
 const up=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);row.classList.remove('drag');rows.forEach(r=>r.classList.remove('dt','db'));let ins=to;if(ins>from)ins--;if(ins!==from){const L=curL(),[s]=L.s.splice(from,1);L.s.splice(ins,0,s);save()}draw()};
 h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up)});
const q=$('tvq');if(q)q.addEventListener('submit',()=>setTimeout(draw,50));
document.addEventListener('nsmc-access',()=>{dongBo();draw();if(theoLoc()&&lok()){quet();refresh()}});
let pubDone=true;async function pub(){if(pubDone||!window.nsmcPub)return;pubDone=true;try{const d=await window.nsmcPub.get();if(d&&Array.isArray(d.lists)&&d.lists.length){SMC=d.lists.map(l=>({n:String(l.n),s:(l.s||[]).map(String)}));lw('nsmc_wls_smc',SMC);draw();refresh()}}catch(e){}}
document.addEventListener('nsmc-pub',pub);pub();
draw();refresh(true);let nhip=0;setInterval(()=>{if(document.visibilityState!=='visible'||!gio())return;quet();nhip++;if(curL().s.length>40&&nhip%2)return;refresh(true)},30000);
})();
