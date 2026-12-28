/* Tạo bởi web-nghiasmc/tools/mkvv.py từ phần CORE của ps2.html, đừng sửa phần tính ở đây */
(()=>{
const VN=25200, hm=t=>new Date((t+VN)*1e3).toISOString().slice(11,16), dy=t=>new Date((t+VN)*1e3).toISOString().slice(0,10);
const isATC=t=>hm(t)>='14:45';
// Ngày đáo hạn: thứ Năm tuần thứ ba của tháng chứa ngày d
function expiry(d){const f=new Date(d.slice(0,8)+'01T00:00Z').getUTCDay();return d.slice(0,8)+String(1+(4-f+7)%7+14).padStart(2,'0')}
function rolled(a,b){return [a,b].some(d=>{const e=expiry(d);return a<=e&&b>e})}
// Rải KL một nến 1 phút lên các mức giá (đơn vị 0,1 điểm)
function spread(lv,b,prevC){
  const add=(p,s,v)=>{let r=lv.get(p);if(!r)lv.set(p,r=[0,0]);r[s]+=v};
  const up=b.c>b.o||(b.c===b.o&&b.c>=prevC), path=up?[b.o,b.l,b.h,b.c]:[b.o,b.h,b.l,b.c];
  let n=0;for(let k=0;k<3;k++)n+=Math.abs(path[k+1]-path[k]);
  if(!n||isATC(b.t)){const m=b.h-b.l+1;for(let p=b.l;p<=b.h;p++){add(p,0,b.v/m/2);add(p,1,b.v/m/2)}return}
  const q=b.v/n/2;
  for(let k=0;k<3;k++){const s=Math.sign(path[k+1]-path[k]);for(let p=path[k];p!==path[k+1];p+=s){add(p,s>0?1:0,q);add(p+s,s>0?1:0,q)}}
}
function valueArea(lv){
  let poc=null,m=-1,tot=0,lo=Infinity,hi=-Infinity;const T=p=>{const r=lv.get(p);return r?r[0]+r[1]:0};
  for(const [p,r] of lv){const v=r[0]+r[1];tot+=v;if(v>m){m=v;poc=p}lo=Math.min(lo,p);hi=Math.max(hi,p)}
  let a=poc,b=poc,s=m;while(s<tot*.7&&(a>lo||b<hi)){const u=b<hi?T(b+1):-1,d=a>lo?T(a-1):-1;if(u>=d)s+=T(++b);else s+=T(--a)}
  return{poc,vah:b,val:a,tot,max:m};
}
// closedTo: mốc thời gian; cột kết thúc sau mốc này là cột đang chạy
// tf: số phút mỗi cột (1, 5, 15 hoặc 60). Khung 1 giờ: phiên ATC tách thành cột riêng, cột 14:00 đóng khi ATC bắt đầu
function compute(bars,closedTo,tf=5){
  const cols=[],days=[];let c=null,D=null,pc=bars[0].o;
  for(let k=0;k<bars.length;k++){const b=bars[k];b.k=k;
    const t=tf===60&&isATC(b.t)?b.t-b.t%900:b.t-b.t%(tf*60);
    if(!c||c.t!==t){c={t,day:dy(t),o:b.o,h:b.h,l:b.l,c:b.c,v:0,lv:new Map(),atc:isATC(t),i:cols.length};cols.push(c)}
    c.h=Math.max(c.h,b.h);c.l=Math.min(c.l,b.l);c.c=b.c;c.v+=b.v;(c.bs||(c.bs=[])).push(b);spread(c.lv,b,pc);pc=b.c;
  }
  let zones=[],lines=[],cont=[],broken=[];
  for(const c of cols){
    if(!D||D.day!==c.day){
      if(D&&rolled(D.day,c.day)){zones=[];broken=[];lines.forEach(l=>{if(l.b==null)l.b=c.i});cont=[]}
      D={day:c.day,a:c.i,lv:new Map(),V:0,P:0,Q:0,cvd:0};days.push(D)}
    D.b=c.i;let sell=0,buy=0,m=-1;
    for(const [p,r] of c.lv){sell+=r[0];buy+=r[1];const v=r[0]+r[1];if(v>m)m=v;
      let q=D.lv.get(p);if(!q)D.lv.set(p,q=[0,0]);q[0]+=r[0];q[1]+=r[1];D.V+=v;D.P+=v*p;D.Q+=v*p*p}
    // nhiều mức giá bằng nhau: lấy mức gần giữa cột nhất
    {let far=Infinity;for(let p=c.l;p<=c.h;p++){const r=c.lv.get(p),q=Math.abs(2*p-c.h-c.l);if(r&&r[0]+r[1]>=m*.9999&&q<far){far=q;c.poc=p}}}
    c.delta=buy-sell;D.cvd+=c.delta;c.cvd=D.cvd;
    c.vwap=D.V?D.P/D.V:c.c;c.sd=D.V?Math.sqrt(Math.max(0,D.Q/D.V-c.vwap**2)):0;
    c.max=m;c.ratio=c.v?m/(c.v/c.lv.size):0;c.imb=new Map();
    const at=(p,s)=>{const r=c.lv.get(p);return r?r[s]:null};
    for(const [p,r] of c.lv){const s=at(p-1,0),u=at(p+1,1);let f=0;
      if(u!=null&&r[0]>=30&&r[0]>=3*u)f|=1;if(s!=null&&r[1]>=30&&r[1]>=3*s)f|=2;if(f)c.imb.set(p,f)}
    c.done=c.atc||c.t+(tf===60&&hm(c.t)==='14:00'?45:tf)*60<=closedTo;
    for(const l of lines)if(l.b==null&&c.l<=l.p&&c.h>=l.p)l.b=c.i;
    if(c.ratio>=2.1)lines.push({p:c.poc,a:c.i,b:null});
    if(compute.hook)compute.hook(c,zones,cols);
    for(const z of zones)if(!c.atc&&z.a<c.i&&(z.role===1&&c.l<=z.hi||z.role===-1&&c.h>=z.lo))z.tested=true;
    if(c.done)zones=zones.filter(z=>{
      if(c.c<z.lo){if(z.role===1){broken.push({...z,was:1,b:c.i});return false}z.role=-1}else if(c.c>z.hi){if(z.role===-1){broken.push({...z,was:-1,b:c.i});return false}z.role=1}return true});
    if(!c.atc){
      if(cont.length===20&&c.done){const av=cont.reduce((s,x)=>s+x.v,0)/20,rg=cont.reduce((s,x)=>s+x.h-x.l,0)/20;
        c.volx=av?c.v/av:0;
        if(c.volx>=2){const w=Math.max(.25*rg,3);zones.push({mid:c.poc,lo:c.poc-w,hi:c.poc+w,a:c.i,x:c.volx,role:c.c>c.poc+w?1:c.c<c.poc-w?-1:0})}}
      cont.push(c);if(cont.length>20)cont.shift();
    }
  }
  const show=[];for(const z of [...zones].reverse()){if(show.length===4)break;if(!show.some(q=>z.lo<=q.hi&&q.lo<=z.hi))show.push(z)}
  for(const d of days)Object.assign(d,valueArea(d.lv));
  const brk=[1,-1].map(w=>broken.filter(z=>z.was===w).pop()).filter(Boolean);
  return{cols,days,zones:show,lines,broken:brk};
}
/* ==== Vùng volume cho chart.html (hệ thống Đánh PS) ==== */
const DH='https://dchart-api.vndirect.com.vn/dchart/history?symbol=VN30F1M&resolution=',J=u=>fetch(u).then(r=>r.json());
let RAW=null,B=null,fullAt=0,last=0,busy=false,M=null,mk='';
const on=()=>window.VVON!==false;
/* Cùng nhóm được xem PS Bot: quản trị và Khách hàng PS */
const duoc=()=>{const a=window.nsmcAccess;return!!(a&&(a.admin||a.ps))};
const hop=(mode,sym,tf)=>mode==='ps'&&sym==='VN30F1M'&&['1','3','5','15','60'].includes(tf)&&duoc();
/* Lần đầu tải đủ 14 ngày nến 1 phút, sau đó chỉ tải 30 phút gần nhất; 10 phút tải đủ lại một lần. Nến ATC về trễ thì dựng tạm từ nến ngày */
const tai=async()=>{const now=Math.floor(Date.now()/1e3),full=!RAW||now-fullAt>600,from=full?now-14*864e2:Math.max(...RAW.keys())-1800;
 const [j,dd]=await Promise.all([J(DH+'1&from='+from+'&to='+(now+60)),hm(now)<'14:45'?null:J(DH+'D&from='+(now-5*864e2)+'&to='+(now+60)).catch(()=>null)]);
 if(!j.t||j.t.length<(full?200:1))throw 0;const k=v=>Math.round(v*10),m=full?new Map():new Map(RAW);j.t.forEach((t,i)=>m.set(t,{t,o:k(j.o[i]),h:k(j.h[i]),l:k(j.l[i]),c:k(j.c[i]),v:j.v[i]}));RAW=m;if(full)fullAt=now;
 const b=[...m.values()].sort((x,y)=>x.t-y.t),L=b[b.length-1],day=dy(L.t);
 if(dd&&dd.t&&dd.t.length&&hm(L.t)<'14:45'&&dy(now)===day){const n=dd.t.length-1;if(dy(dd.t[n])===day){const rest=dd.v[n]-b.reduce((a,x)=>a+(dy(x.t)===day?x.v:0),0),c=k(dd.c[n]);if(rest>0)b.push({t:L.t-(L.t+VN)%86400+53100,o:c,h:c,l:c,c,v:rest})}}
 B=b};
/* den: mốc thời gian đang xem khi tua lại (0 = trực tiếp) */
const tinh=den=>{const b=den?B.filter(x=>x.t<den):B;if(b.length<200){M=null;return}const r=compute(b.map(x=>({...x})),den||Date.now()/1e3,5);M={z:r.zones.map(z=>({...z,ta:r.cols[z.a].t})),p:r.broken.map(z=>({...z,ta:r.cols[z.a].t,tb:r.cols[z.b].t+300}))}};
const nap=async(mode,sym,tf,rp)=>{nut(hop(mode,sym,tf));if(!hop(mode,sym,tf)||!on()||busy)return;const den=rp?rp+(+tf)*60:0;
 busy=true;try{if(!B||!rp&&Date.now()-last>4400){last=Date.now();await tai();mk=''}const k=den+'|'+B[B.length-1].t;if(k!==mk||!den){tinh(den);mk=k}}catch(e){}busy=false;window.__later&&window.__later()};
const f1=p=>(p/10).toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1}),lan=x=>x.toFixed(1).replace('.',',')+' lần';
/* a: {mode,sym,tf,K,X,Y,W}. Trả về [nền vùng, nhãn, các khoảng y của vùng] để chart vẽ nền ở dưới, nhãn ở trên */
const ve=a=>{const ok=hop(a.mode,a.sym,a.tf);nut(ok);if(!ok||!on()||!M||!a.K.length)return['',''];let h='',n='';const nh=[];
 const chu=(x,y,t,c,neo,co)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+co+'" font-weight="700" text-anchor="'+neo+'">'+t+'</text>';
 const vt=t=>{let lo=0,hi=a.K.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(a.K[m].time<=t)lo=m;else hi=m-1}return a.X(lo)};
 const o=(z,x2,c,t,pha)=>{const x=Math.max(0,vt(z.ta)??0),y=a.Y((z.hi+.5)/10),y2=a.Y((z.lo-.5)/10);if(y==null||y2==null||x2<=x||y2<0)return;
  h+='<rect x="'+x+'" y="'+y+'" width="'+(x2-x)+'" height="'+Math.max(2,y2-y)+'" fill="'+c+'" fill-opacity="'+(pha?.07:.15)+'" stroke="'+c+'" stroke-opacity=".85" stroke-width="'+(pha?1:1.5)+'"'+(pha?' stroke-dasharray="4 3"':'')+'/>';
  if(pha)n+=chu(x+3,(y+y2)/2+3,t,'#5d606b','start',8.5);else nh.push([y,Math.max(y2,y+2),t,c,z])};
 for(const z of M.p)o(z,Math.min(a.W,vt(z.tb)??a.W),'#787b86','Đã phá '+f1(z.mid),1);
 for(const z of M.z)o(z,a.W,z.role===-1?'#8a3ab3':'#1d5fc4',(z.role===1?'HT ':z.role===-1?'KC ':'Trong vùng ')+f1(z.mid)+' · '+lan(z.x).replace(' lần','x'),0);
 /* Chữ nhỏ, không nền, nằm gọn trong vùng: ưu tiên chỗ trống bên trái cột khối lượng theo giá, rồi sát lề phải, vướng nhãn POC thì lùi sang trái */
 for(const [y,y2,t,c,z] of nh){const co=Math.max(8,Math.min(9.5,y2-y)),rong=t.length*co*.56,can=(a.tranh||[]).filter(k=>k[0]!=null&&k[1]!=null&&Math.abs(k[1]-(y+y2)/2)<10).sort((p,q)=>q[0]-p[0]);
  const vuong=x=>can.find(k=>k[0]<x&&k[0]+k[2]>x-rong),vp=a.vp&&a.vp(z.lo/10-.5,z.hi/10+.5),het=a.X(a.K.length-1);
  let x=a.W-5;if(vp!=null&&vp-5<x&&vp-5-rong>het&&!vuong(vp-5))x=vp-5;for(let k;k=vuong(x);)x=k[0]-5;
  n+='<text x="'+x+'" y="'+((y+y2)/2+co*.36)+'" fill="'+c+'" font-size="'+co+'" font-weight="700" text-anchor="end">'+t+'</text>'}
 return[h,n,nh.map(k=>[k[0],k[1]]).sort((p,q)=>p[0]-q[0])]};
/* Nút 👁 bật/tắt, nằm cạnh nút Mây, ở hàng ngày giờ dưới các cây Vol */
let b=null;const nut=ok=>{if(!b){const l=document.querySelector('.tvbox');if(!l||!ok)return;window.VVON=localStorage.getItem('nsmc_vvol')!=='0';b=document.createElement('button');b.type='button';b.className='llb icb2';b.title='Ẩn/hiện vùng kháng cự, hỗ trợ theo Vol'; const s=()=>{b.textContent=(on()?'👁':'🙈')+(innerWidth<=500?' Vol':' Vùng Vol');b.classList.toggle('on',on())};s();b.onclick=()=>{window.VVON=!on();localStorage.setItem('nsmc_vvol',on()?'1':'0');s();window.VV.lai&&window.VV.lai();window.__later&&window.__later()};let w=l.querySelector('.mat');if(!w){w=document.createElement('div');w.className='mat';l.append(w)}w.prepend(b)}b.hidden=!ok};
window.VV={nap,ve,get M(){return M}};document.addEventListener('nsmc-access',()=>window.VV.lai&&window.VV.lai());
})();
