/* Sự kiện trên biểu đồ (anh Nghĩa 29/12): dấu tròn C = cổ tức / phát hành, K = kết quả kinh doanh quý; bấm vào xem chi tiết.
   chart.html gọi SK.ve(...) mỗi lần vẽ lại. Dữ liệu VNDirect: events + financial_statements. Khung D1, W1, M1. */
(()=>{
const A='https://api-finfo.vndirect.com.vn/v4/',KHO={},CHO={};
const J=u=>fetch(A+u).then(r=>r.json()).then(j=>j.data||[]);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const dd=s=>s&&/^\d{4}-\d\d-\d\d/.test(s)?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'';
const hien=()=>localStorage.getItem('nsmc_sk')!=='0';
const st=document.createElement('style');st.textContent=`
.skl{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:5}
.skl button{position:absolute;width:17px;height:17px;margin:-8.5px 0 0 -8.5px;padding:0;border-radius:50%;border:1.8px solid;background:#fff;font:700 10px/1 Inter,system-ui,sans-serif;cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-content:center}
.skl button::after{content:'';position:absolute;inset:-6px -5px}
.skl .k{color:#16a34a;border-color:#16a34a}.skl .k.g{color:#e11d48;border-color:#e11d48}.skl .c{color:#9333ea;border-color:#9333ea}
.skl button.on.on.on{color:#fff}.skl .k.on{background:#16a34a}.skl .k.g.on{background:#e11d48}.skl .c.on{background:#9333ea}
.skp{position:absolute;z-index:8;width:248px;max-width:calc(100% - 12px);box-sizing:border-box;background:#fff;border:1px solid #e0e3eb;border-left:4px solid #16a34a;border-radius:8px;box-shadow:0 6px 22px #0003;padding:9px 11px;font:12.5px/1.5 Inter,system-ui,sans-serif;color:#131722;overflow:auto}
.skp.c{border-left-color:#9333ea}.skp.g{border-left-color:#e11d48}
.skp h5{margin:0 18px 2px 0;font-size:13.5px;line-height:1.35}.skp hr{border:0;border-top:1px solid #e0e3eb;margin:7px 0}
.skp small{display:block;color:#787b86;font-size:11.5px}.skp p{margin:3px 0 0}.skp .u{color:#089981;font-weight:600}.skp .d{color:#e11d48;font-weight:600}
.skp .x{position:absolute;right:4px;top:3px;border:0;background:none;font-size:15px;line-height:1;padding:5px;color:#787b86;cursor:pointer}`;document.head.append(st);
/* lấy dữ liệu một lần cho mỗi mã; lỗi mạng thì 60 giây sau thử lại */
async function nap(s,xong){if(KHO[s]||CHO[s]>Date.now())return;CHO[s]=Date.now()+6e4;const [ev,fs]=await Promise.allSettled([
 J('events?q=code:'+s+'~locale:VN~type:DIVIDEND,STOCKDIV,KINDDIV,ISSUE&sort=effectiveDate:desc&size=100'),
 J('financial_statements?q=code:'+s+'~reportType:QUARTER~itemCode:23000,23003,21001,21000,421701~fiscalDate:gte:2017-01-01&sort=fiscalDate:desc&size=300')]);
 if(ev.status!='fulfilled'&&fs.status!='fulfilled')return;const o=[];
 const TEN={DIVIDEND:'Cổ tức bằng tiền',STOCKDIV:'Cổ tức bằng cổ phiếu',KINDDIV:'Cổ phiếu thưởng',ISSUE:'Phát hành thêm'};
 for(const e of ev.value||[])if(e.effectiveDate&&TEN[e.type])o.push({l:'c',d:e.effectiveDate.slice(0,10),h:'<h5>'+TEN[e.type]+'</h5><p>'+esc(e.note)+'</p><p>Ngày giao dịch không hưởng quyền: <b>'+dd(e.effectiveDate)+'</b></p>'+(dd(e.actualDate)?'<p>Ngày thực hiện: <b>'+dd(e.actualDate)+'</b></p>':'')});
 const Q={};for(const x of fs.value||[]){const q=Q[x.fiscalDate.slice(0,10)]??={cb:''};q[x.itemCode]=+x.numericValue;const c=(x.createdDate||'').slice(0,10);if(c>q.cb)q.cb=c}
 const ln=q=>q&&(q[23000]??q[23003]),dt=q=>q&&(q[421701]??q[21001]??q[21000]),truoc=(k,n)=>{const [y,m]=k.split('-').map(Number),t=y*12+m-1-n*3,y2=Math.floor(t/12),m2=t%12+1;return Q[y2+'-'+String(m2).padStart(2,'0')+'-'+(m2==3||m2==12?31:30)]};
 const so=v=>{const t=v/1e9;return t.toLocaleString('vi-VN',{maximumFractionDigits:Math.abs(t)<100?1:0})+'\u00a0tỷ'};
 const ss=(a,b,n)=>{if(a==null||b==null||!b)return'';if(a<0||b<0)return '<small>'+n+': '+so(b)+'</small>';const p=(a/b-1)*100;return '<small>so với '+n+': <span class="'+(p>=0?'u':'d')+'">'+(p>=0?'+':'')+p.toLocaleString('vi-VN',{maximumFractionDigits:1})+'%</span></small>'};
 for(const k in Q){const q=Q[k],a=ln(q);if(a==null||!q.cb)continue;const nam=truoc(k,4),qt=truoc(k,1),b=ln(nam),quy='Q'+Math.ceil(+k.slice(5,7)/3)+'/'+k.slice(0,4),D=dt(q);
  /* ngày cập nhật cách cuối quý quá 120 ngày là số nhập lại sau, không phải ngày công bố: đặt ở 30 ngày sau cuối quý */
  let d=q.cb,uoc=false;if(Date.parse(d)-Date.parse(k)>120*864e5||d<k){d=new Date(Date.parse(k)+30*864e5).toISOString().slice(0,10);uoc=true}
  o.push({l:'k',g:b!=null?a<b:a<0,d,h:'<h5>Kết quả kinh doanh '+quy+'</h5><small>'+(uoc?'Khoảng ngày công bố':'Cập nhật ngày')+' '+dd(d)+'</small>'+(D!=null?'<p>'+(q[421701]!=null?'Tổng thu nhập hoạt động':'Doanh thu thuần')+': <b>'+so(D)+'</b></p>'+ss(D,dt(nam),'cùng kỳ'):'')+'<p>Lợi nhuận sau thuế công ty mẹ: <b>'+so(a)+'</b></p>'+ss(a,b,'cùng kỳ')+ss(a,ln(qt),'quý trước')})}
 KHO[s]=o;xong()}
let lop=null,bang=null,nut=null,mo='',cuoi='',C=null;
const dong=()=>{mo='';if(bang){bang.remove();bang=null}};
const ngay=t=>new Date((t+25200)*1000).toISOString().slice(0,10);
/* vị trí nến của sự kiện: D1 = phiên đầu tiên từ ngày đó, W1/M1 = nến chứa ngày đó; sự kiện sắp tới đặt sau nến cuối */
function gom(){const {K,tf,RP}=C,N=K.map(k=>ngay(k.time)),L=N.length-1,m=new Map();for(const e of KHO[C.sym]||[]){let i;if(e.d<N[0])continue;if(e.d>N[L]&&tf=='D'){if(RP)continue;let n=0,t=Date.parse(N[L]);const z=Date.parse(e.d);if(z-t>90*864e5)continue;while(t<z){t+=864e5;const w=new Date(t).getUTCDay();if(w>0&&w<6)n++}i=L+Math.max(1,n)}else{let a=0,b=L;while(a<b){const g=(a+b+1)>>1;if(N[g]<=e.d)a=g;else b=g-1}i=a;if(tf=='D'&&N[a]<e.d)i=Math.min(L,a+1);if(tf!='D'&&a==L&&(tf=='M'?e.d.slice(0,7)>N[L].slice(0,7):Date.parse(e.d)-Date.parse(N[L])>=7*864e5))i=L+1;if(RP&&e.d>N[L])continue}
 const id=i+e.l;(m.get(id)||m.set(id,{i,l:e.l,a:[]}).get(id)).a.push(e)}return[...m.values()].sort((x,y)=>x.i-y.i||(x.l<y.l?-1:1))}
function ve(c){C=c;const box=c.box,ok=['D','W','M'].includes(c.tf)&&/^[A-Z0-9]{3}$/.test(c.sym);
 if(!nut){const T=box.parentElement;let w=T.querySelector('.mat');if(!w){w=document.createElement('div');w.className='mat';T.append(w)}nut=document.createElement('button');nut.type='button';nut.className='llb icb2 icsk';nut.style.order=9;nut.textContent='SK';nut.title='Ẩn/hiện sự kiện: C = cổ tức, K = kết quả kinh doanh';nut.onclick=()=>{localStorage.setItem('nsmc_sk',hien()?'0':'1');dong();cuoi='';ve(C)};w.append(nut)}
 nut.hidden=!ok;nut.classList.toggle('on',hien());
 if(!lop){lop=document.createElement('div');lop.className='skl';box.append(lop);lop.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const id=b.dataset.id;if(mo==id){dong();cuoi='';ve(C);return}dong();mo=id;cuoi='';ve(C)});
  document.addEventListener('pointerdown',e=>{if(mo&&!e.target.closest('.skp,.skl button')){dong();cuoi='';ve(C)}})}
 const khoa=c.sym+c.tf;if(lop.dataset.k!==khoa){lop.dataset.k=khoa;dong()}
 if(!ok||!hien()||!c.K.length){lop.innerHTML='';cuoi='';dong();return}
 nap(c.sym,()=>{if(C.sym==c.sym)ve(C)});
 const ts=c.ch.timeScale(),W=box.clientWidth-(c.ch.priceScale('right').width()||60),y0=box.clientHeight-(ts.height()||28)-10;let h='',P=null;const G=gom(),cot={};
 for(const g of G){const x=ts.logicalToCoordinate(g.i);if(x==null||x<4||x>W-6)continue;const n=cot[g.i]=(cot[g.i]??-1)+1,y=y0-n*19-(g.i>c.K.length-1?36:0),/* sự kiện sắp tới: nhích lên để không đè chữ Vol */id=g.i+g.l,xau=g.l=='k'&&g.a[0].g;if(id==mo)P={x,y,g,xau};
  h+='<button type="button" data-id="'+id+'" class="'+g.l+(xau?' g':'')+(id==mo?' on':'')+'" style="left:'+x.toFixed(1)+'px;top:'+y+'px" aria-label="'+(g.l=='c'?'Cổ tức':'Kết quả kinh doanh')+' '+dd(g.a[0].d)+'">'+(g.l=='c'?'C':'K')+'</button>'}
 if(h!==cuoi){lop.innerHTML=h;cuoi=h}
 if(mo&&!P)dong();if(P){if(!bang){bang=document.createElement('div');bang.className='skp '+P.g.l+(P.xau?' g':'');bang.innerHTML='<button type="button" class="x" aria-label="Đóng">✕</button>'+P.g.a.map(e=>e.h).join('<hr>');bang.querySelector('.x').onclick=()=>{dong();cuoi='';ve(C)};for(const v of ['pointerdown','mousedown','touchstart','wheel'])bang.addEventListener(v,e=>e.stopPropagation(),{passive:true});box.append(bang)}
  bang.style.maxHeight=Math.max(90,P.y-20)+'px';const w=bang.offsetWidth,q=bang.offsetHeight;bang.style.left=Math.max(6,Math.min(box.clientWidth-w-6,P.x-w/2))+'px';bang.style.top=Math.max(4,P.y-14-q)+'px'}}
window.SK={ve,KHO};
})();
