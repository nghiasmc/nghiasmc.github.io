// Công cụ vẽ dùng cho ps2.html và so-sanh.html, lấy từ bộ công cụ vẽ của chart.html (hình lưu trên máy người dùng)
/* ===== Công cụ vẽ (Nghĩa SMC Invest) - bộ công cụ kiểu FireAnt/TradingView ===== */
window.nsmcVe=({box,sym:SY,ten,bars,barSec,ch,cs,fmt,plotW,plotH,unit=''})=>{let sym=typeof SY=='function'?SY():SY;const NS='http://www.w3.org/2000/svg',lay=document.createElementNS(NS,'svg');lay.setAttribute('style','position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4');box.appendChild(lay);
const IC={
cur:'<path d="M9 2v14M2 9h14"/>',
tl:'<path d="M3 15L15 3"/><circle cx="3" cy="15" r="1.6"/><circle cx="15" cy="3" r="1.6"/>',
ray:'<path d="M3 15L16 2M11 2h5v5"/><circle cx="3" cy="15" r="1.6"/>',
xl:'<path d="M1 17L17 1"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="6" r="1.6"/>',
hl:'<path d="M1 9h16"/><circle cx="9" cy="9" r="1.8"/>',
hr:'<path d="M5 9h12"/><circle cx="4" cy="9" r="1.8"/>',
vl:'<path d="M9 1v16"/><circle cx="9" cy="9" r="1.8"/>',
cr:'<path d="M9 1v16M1 9h16"/>',
ch:'<path d="M2 12L12 3M6 16L16 7"/><circle cx="2" cy="12" r="1.4"/><circle cx="12" cy="3" r="1.4"/><circle cx="6" cy="16" r="1.4"/>',
fib:'<path d="M2 3h14M2 7h14M2 11h14M2 15h14"/>',
fe:'<path d="M2 16l4-8 4 4M8 3h9M8 7h9M8 11h9"/>',
pl:'<path d="M2 14l4-6 4 4 6-9"/><circle cx="2" cy="14" r="1.3"/><circle cx="16" cy="3" r="1.3"/>',
xabcd:'<path d="M1 14L5 4l4 7 4-8 4 11"/><path d="M1 14l8-3M9 11l8 3" stroke-dasharray="2 2"/>',
pos:'<rect x="3" y="2" width="12" height="7"/><rect x="3" y="9" width="12" height="7"/>',
pr:'<path d="M9 2v14M6 5l3-3 3 3M6 13l3 3 3-3M3 2h12M3 16h12"/>',
dr:'<path d="M2 9h14M5 6L2 9l3 3M13 6l3 3-3 3M2 3v12M16 3v12"/>',
ms:'<path d="M2 12L12 2l4 4L6 16z"/><path d="M5 9l2 2M8 6l2 2"/>',
br:'<path d="M3 14c2-1 2-4 4-5s3 1 5-1 2-4 4-5"/>',
rect:'<rect x="2.5" y="4" width="13" height="10" rx="1"/>',
el:'<ellipse cx="9" cy="9" rx="7" ry="5"/>',
tri:'<path d="M9 3l7 12H2z"/>',
txt:'<path d="M4 4h10M9 4v11"/>',
cm:'<path d="M3 3h12v9H8l-4 3v-3H3z"/><path d="M6 6.5h6M6 9h4"/>',
lb:'<path d="M2 9l4-5h10v10H6z"/><circle cx="7" cy="9" r="1.2"/>',
au:'<path d="M9 16V3M4 8l5-5 5 5"/>',
ad:'<path d="M9 2v13M4 10l5 5 5-5"/>',
mag:'<path d="M4 3v7a5 5 0 0 0 10 0V3h-3v7a2 2 0 0 1-4 0V3z"/>',
keep:'<path d="M5 15l2-5 6-6 2 2-6 6z"/><path d="M3 4h4M5 2v4"/>',
lk:'<rect x="4" y="8" width="10" height="8" rx="1.5"/><path d="M6 8V6a3 3 0 0 1 6 0v2"/>',
hd:'<path d="M1 9s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z"/><circle cx="9" cy="9" r="2.2"/><path d="M2 16L16 2"/>',
del:'<path d="M3 5h12M7 5V3h4v2M5 5l1 11h6l1-11"/>',und:'<path d="M7 4L3 8l4 4"/><path d="M3 8h8a4 4 0 0 1 0 8H8"/>'};
const NM={cur:'Con trỏ (kéo chart / chọn hình)',tl:'Đường xu hướng',ray:'Tia',xl:'Đường mở rộng 2 đầu',hl:'Đường ngang',hr:'Tia ngang',vl:'Đường dọc',cr:'Đường chữ thập',ch:'Kênh song song (3 điểm)',fib:'Fibonacci thoái lui',fe:'Fibonacci mở rộng (3 điểm)',pl:'Đường gấp khúc / vẽ sóng (bấm lại điểm cuối để xong)',xabcd:'Mẫu hình XABCD (5 điểm)',pos:'Vị thế (điểm vào, rồi mốc giữ)',pr:'Vùng giá',dr:'Vùng thời gian',ms:'Đo nhanh (kéo để đo)',br:'Cọ vẽ tự do',rect:'Hình chữ nhật',el:'Hình elip',tri:'Tam giác (3 điểm)',txt:'Văn bản',cm:'Ô ghi chú',lb:'Nhãn giá',au:'Mũi tên xanh (lên)',ad:'Mũi tên hồng (xuống)',mag:'Nam châm: bám giá Mở/Cao/Thấp/Đóng',keep:'Giữ chế độ vẽ (vẽ liên tục nhiều hình)',lk:'Khoá tất cả hình vẽ',hd:'Ẩn tất cả hình vẽ',del:'Xoá hình đang chọn (chưa chọn hình nào thì hỏi xoá hết)',und:'Xoá hình vừa vẽ (hoàn tác)'};
const GR=[['cur'],['tl','ray','xl','hl','hr','vl','cr','ch'],['fib','fe'],['pl','xabcd'],['pos','pr','dr','ms'],['br','rect','el','tri'],['txt','cm','lb','au','ad']];
const NP={tl:2,ray:2,xl:2,ch:3,fib:2,fe:3,xabcd:5,pos:2,pr:2,dr:2,rect:2,el:2,tri:3};
const CO={hl:'#2962ff',hr:'#2962ff',vl:'#787b86',cr:'#787b86',ch:'#2962ff',pl:'#e91e63',xabcd:'#7e57c2',pr:'#2962ff',dr:'#2962ff',br:'#e91e63',el:'#ff9800',tri:'#089981',cm:'#2962ff',lb:'#2962ff',au:'#089981',ad:'#f23645'};
const svg=k=>'<svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+IC[k]+'</svg>';
const GL=GR.map(g=>g[0]);
const bar=document.createElement('div');bar.className='dtb';
bar.innerHTML=['und','del'].map(k=>'<button type="button" data-t="'+k+'" title="'+NM[k]+'" aria-label="'+NM[k]+'">'+svg(k)+'</button>').join('')+'<hr>'+GR.map((g,i)=>'<button type="button" data-g="'+i+'" title="'+NM[g[0]]+'" aria-label="'+NM[g[0]]+'">'+svg(g[0])+(g.length>1?'<i class="dar"></i>':'')+'</button>').join('')+'<hr>'+['mag','keep','lk','hd'].map(k=>'<button type="button" data-t="'+k+'" title="'+NM[k]+'" aria-label="'+NM[k]+'">'+svg(k)+'</button>').join('');
box.appendChild(bar);
const dsb=document.createElement('button');dsb.type='button';dsb.className='dsel';dsb.hidden=true;dsb.innerHTML=svg('del')+'<span>Xoá</span>';dsb.title='Xoá hình này';box.appendChild(dsb);
const dsE=document.createElement('button');dsE.type='button';dsE.className='dsel ed';dsE.hidden=true;dsE.innerHTML='⚙ <span>Sửa</span>';dsE.title='Chỉnh tọa độ, màu, độ dày (hoặc bấm đúp vào hình)';box.appendChild(dsE);
const dset=document.createElement('div');dset.className='dset';dset.hidden=true;box.appendChild(dset);['pointerdown','pointermove','pointerup','wheel','keydown'].forEach(ev=>dset.addEventListener(ev,e=>e.stopPropagation()));
const fly=document.createElement('div');fly.className='dfly';fly.hidden=true;box.appendChild(fly);
{const tb=document.createElement('button');tb.type='button';tb.className='dtog on';tb.title='Công cụ vẽ';tb.setAttribute('aria-label','Công cụ vẽ');tb.innerHTML='<svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15l1-4 8-8 3 3-8 8-4 1zM10 5l3 3"/></svg>';tb.onclick=()=>{fly.hidden=true;const an=bar.classList.toggle('open');tb.classList.toggle('on',!an);if(innerWidth>700)try{localStorage.setItem('nsmc_ve_an',an?'1':'0')}catch(e){}};box.appendChild(tb)}
let tool='cur',mag=false,keep=false,lock=false,hide=false,D=[],key='',sel=-1,tmp=null,drag=null,ms=null,rq=0;
const setT=k=>{if(tmp&&tmp.k=='pl'){const p=tmp.p.slice(0,-1);if(p.length>1){D.push({k:'pl',p});sel=D.length-1;sv()}}tool=k;tmp=null;ms=null;if(k!='cur')sel=-1;
for(const b of bar.querySelectorAll('button[data-g]')){const g=GR[+b.dataset.g],on=g.includes(tool);if(on&&g.length>1){GL[+b.dataset.g]=tool;b.innerHTML=svg(tool)+'<i class="dar"></i>';b.title=NM[tool]}b.classList.toggle('on',on)}
for(const b of bar.querySelectorAll('button[data-t]')){const t=b.dataset.t;b.classList.toggle('on',(t=='mag'&&mag)||(t=='keep'&&keep)||(t=='lk'&&lock)||(t=='hd'&&hide))}
box.classList.toggle('drw',tool!='cur');rd()};
const done=()=>{if(!keep)setT('cur');else setT(tool)};
const sv=()=>{try{localStorage.setItem('nsmc_dr_'+sym,JSON.stringify(D))}catch(e){}};
const ld=()=>{key=sym;sel=-1;tmp=null;ms=null;try{D=JSON.parse(localStorage.getItem('nsmc_dr_'+sym)||'[]')}catch(e){D=[]}};
const bt=barSec;
const x2t=x=>{const l=ch.timeScale().coordinateToLogical(x);if(l==null||!bars().length)return null;const i=Math.round(l),n=bars().length;return i<0?bars()[0].time+i*bt():i>=n?bars()[n-1].time+(i-n+1)*bt():bars()[i].time};
const t2l=t=>{const n=bars().length;if(!n)return null;let lo=0,hi=n-1;if(t>=bars()[hi].time)return hi+(t-bars()[hi].time)/bt();if(t<=bars()[0].time)return(t-bars()[0].time)/bt();while(hi-lo>1){const m=(lo+hi)>>1;bars()[m].time<=t?lo=m:hi=m}return lo+(t-bars()[lo].time)/((bars()[hi].time-bars()[lo].time)||1)};
const t2x=t=>{const l=t2l(t);return l==null?null:ch.timeScale().logicalToCoordinate(l)};
const Y=p=>cs.priceToCoordinate(p),P=y=>cs.coordinateToPrice(y),W=plotW,H=plotH;
const pt=e=>{const r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let t=x2t(x),p=P(y);if(t==null||p==null)return null;if(mag){const l=Math.round(ch.timeScale().coordinateToLogical(x)),k=bars()[Math.max(0,Math.min(bars().length-1,l))];if(k){let b=p,d=1e18;for(const v of [k.open,k.high,k.low,k.close]){const dd=Math.abs(Y(v)-y);if(dd<d){d=dd;b=v}}if(d<40)p=b}}return{t,p,x,y}};
const xy=q=>[t2x(q.t),Y(q.p)];
const f2=v=>fmt(+v.toFixed(Math.abs(v)>=100?2:3)),pc=(a,b)=>(b-a)/a*100,ps=v=>(v>=0?'+':'')+v.toFixed(2)+'%';
const dstr=t=>{const d=new Date(t*1000);return d.getUTCDate()+'/'+(d.getUTCMonth()+1)+'/'+(''+d.getUTCFullYear()).slice(2)+(bt()<86400?' '+(''+d.getUTCHours()).padStart(2,'0')+':'+(''+d.getUTCMinutes()).padStart(2,'0'):'')};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const FL=[[0,'#787b86'],[.236,'#f23645'],[.382,'#ff9800'],[.5,'#4caf50'],[.618,'#089981'],[.786,'#00bcd4'],[1,'#787b86'],[1.618,'#2962ff']];
const FX=[[0,'#787b86'],[.382,'#f23645'],[.618,'#ff9800'],[1,'#089981'],[1.272,'#00bcd4'],[1.618,'#2962ff'],[2,'#7e57c2'],[2.618,'#e91e63']];
const tx=(x,y,s,c,a,bg)=>{const w=s.length*6.4+8;const x0=a=='end'?x-w:a=='middle'?x-w/2:x;return(bg?'<rect x="'+x0+'" y="'+(y-12)+'" width="'+w+'" height="16" rx="3" fill="'+bg+'"/>':'')+'<text x="'+(x0+4)+'" y="'+y+'" fill="'+c+'" font-size="11.5" font-family="Inter,system-ui,sans-serif" font-weight="600">'+esc(s)+'</text>'};
const ext=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1];if(Math.abs(dx)<1e-6)return[b[0],dy>0?9999:-9999];const xe=dx>0?W():0;return[xe,a[1]+dy*(xe-a[0])/dx]};
const geo=d=>{const A=d.p.map(xy);if(A.some(v=>v[0]==null||v[1]==null))return null;return A};
const chOff=A=>{const [a,b,c]=A,dx=b[0]-a[0],yl=Math.abs(dx)<1e-6?a[1]:a[1]+(b[1]-a[1])*(c[0]-a[0])/dx;return c[1]-yl};
const ren=(d,on)=>{const A=geo(d);if(!A)return'';const c=d.c||CO[d.k]||'#2962ff',sw=(d.w||1.6)+(on?.6:0),DD=d.ds=='dash'?'7 5':d.ds=='dot'?'2 3':'';let h='';const L=(a,b,col,w,da)=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(col||c)+'" stroke-width="'+(w||sw)+'"'+((da=da||(col?'':DD))?' stroke-dasharray="'+da+'"':'')+'/>';
const k=d.k,n=A.length;
if(k=='tl')h+=L(A[0],A[1]);
else if(k=='ray')h+=L(A[0],ext(A[0],A[1]));
else if(k=='xl')h+=L(ext(A[1],A[0]),ext(A[0],A[1]));
else if(k=='hl'){const y=A[0][1];h+=L([0,y],[W(),y]);if(!d.nl)h+=tx(W()-2,y-4,f2(d.p[0].p),'#fff','end',c)}
else if(k=='hr'){const [x,y]=A[0];h+=L([x,y],[W(),y]);if(!d.nl)h+=tx(W()-2,y-4,f2(d.p[0].p),'#fff','end',c)}
else if(k=='vl'){const x=A[0][0];h+=L([x,0],[x,H()]);if(!d.nl)h+=tx(x,H()-6,dstr(d.p[0].t),'#fff','middle',c)}
else if(k=='cr'){const [x,y]=A[0];h+=L([x,0],[x,H()],c,on?1.6:1.1,'5 4')+L([0,y],[W(),y],c,on?1.6:1.1,'5 4');if(!d.nl){h+=tx(W()-2,y-4,f2(d.p[0].p),'#fff','end',c);h+=tx(x,H()-6,dstr(d.p[0].t),'#fff','middle',c)}}
else if(k=='ch'){if(n<3){h+=L(A[0],A[1])}else{const o=chOff(A),a2=[A[0][0],A[0][1]+o],b2=[A[1][0],A[1][1]+o],m=o/2;h+='<path d="M'+A[0]+'L'+A[1]+'L'+b2+'L'+a2+'z" fill="#2962ff14" stroke="none"/>';h+=L(A[0],A[1])+L(a2,b2)+L([A[0][0],A[0][1]+m],[A[1][0],A[1][1]+m],c,1,'4 4')}}
else if(k=='rect'){const x=Math.min(A[0][0],A[1][0]),y=Math.min(A[0][1],A[1][1]);h+='<rect x="'+x+'" y="'+y+'" width="'+Math.abs(A[1][0]-A[0][0])+'" height="'+Math.abs(A[1][1]-A[0][1])+'" fill="#2962ff1f" stroke="'+c+'" stroke-width="'+sw+'"/>'}
else if(k=='el'){h+='<ellipse cx="'+(A[0][0]+A[1][0])/2+'" cy="'+(A[0][1]+A[1][1])/2+'" rx="'+Math.abs(A[1][0]-A[0][0])/2+'" ry="'+Math.abs(A[1][1]-A[0][1])/2+'" fill="#ff98001f" stroke="'+c+'" stroke-width="'+sw+'"/>'}
else if(k=='tri'){h+='<polygon points="'+A.map(a=>a.join(',')).join(' ')+'" fill="#0899811f" stroke="'+c+'" stroke-width="'+sw+'" stroke-linejoin="round"/>'}
else if(k=='br'){h+='<polyline points="'+A.map(a=>a.join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+(on?2.6:2)+'" stroke-linejoin="round" stroke-linecap="round"/>'}
else if(k=='pl'){h+='<polyline points="'+A.map(a=>a.join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+sw+'" stroke-linejoin="round"/>';for(const a of A)h+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="2.4" fill="'+c+'"/>'}
else if(k=='xabcd'){const N='XABCD',pr=d.p.map(v=>v.p);if(n>=3)h+='<polygon points="'+[A[0],A[1],A[2]].map(a=>a.join(',')).join(' ')+'" fill="#7e57c21f"/>';if(n>=5)h+='<polygon points="'+[A[2],A[3],A[4]].map(a=>a.join(',')).join(' ')+'" fill="#7e57c21f"/>';h+='<polyline points="'+A.map(a=>a.join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+sw+'" stroke-linejoin="round"/>';
const rt=(i,j,a,b,num,den)=>{if(n>Math.max(i,j)&&Math.abs(den)>1e-12){h+=L(A[i],A[j],c,1,'4 3');h+=tx((A[i][0]+A[j][0])/2,(A[i][1]+A[j][1])/2+4,(Math.abs(num/den)).toFixed(3),'#fff','middle',c)}};
if(n>2)rt(0,2,0,0,pr[2]-pr[1],pr[1]-pr[0]);if(n>3)rt(1,3,0,0,pr[3]-pr[2],pr[2]-pr[1]);if(n>4){rt(2,4,0,0,pr[4]-pr[3],pr[3]-pr[2]);rt(0,4,0,0,pr[4]-pr[1],pr[1]-pr[0])}
A.forEach((a,i)=>{const up=i==0?(n>1&&A[1][1]>a[1]):A[i-1][1]>a[1];h+=tx(a[0],a[1]+(up?-8:18),N[i],'#fff','middle',c)})}
else if(k=='fib'){const x1=Math.min(A[0][0],A[1][0]),x2=Math.max(A[0][0],A[1][0]),a=d.p[0].p,b=d.p[1].p;let py=null;for(const [l,col] of FL){const pr=b+(a-b)*l,y=Y(pr);if(y==null)continue;if(py!=null)h+='<rect x="'+x1+'" y="'+Math.min(py,y)+'" width="'+(x2-x1)+'" height="'+Math.abs(y-py)+'" fill="'+col+'14"/>';h+=L([x1,y],[x2,y],col,1.3);h+=tx(x1-2,y+4,l+' ('+f2(pr)+')',col,'end');py=y}h+=L(A[0],A[1],'#787b86',1,'4 3')}
else if(k=='fe'){h+=L(A[0],A[1],'#787b86',1,'4 3');if(n>2){h+=L(A[1],A[2],'#787b86',1,'4 3');const a=d.p[0].p,b=d.p[1].p,cc=d.p[2].p,x1=A[2][0],x2=x1+Math.max(80,Math.abs(A[1][0]-A[0][0]));let py=null;for(const [l,col] of FX){const pr=cc+(b-a)*l,y=Y(pr);if(y==null)continue;if(py!=null)h+='<rect x="'+x1+'" y="'+Math.min(py,y)+'" width="'+(x2-x1)+'" height="'+Math.abs(y-py)+'" fill="'+col+'14"/>';h+=L([x1,y],[x2,y],col,1.3);h+=tx(x2+3,y+4,l+' ('+f2(pr)+')',col,'start');py=y}}}
else if(k=='pos'){const e=d.p[0].p,s=d.p[1].p,tg=e+2*(e-s),x1=A[0][0],x2=Math.max(A[1][0],x1+90),ye=Y(e),ys=Y(s),yt=Y(tg);if(yt!=null){h+='<rect x="'+x1+'" y="'+Math.min(ye,yt)+'" width="'+(x2-x1)+'" height="'+Math.abs(yt-ye)+'" fill="#08998133" stroke="#089981" stroke-width="'+(on?1.5:1)+'"/>';h+='<rect x="'+x1+'" y="'+Math.min(ye,ys)+'" width="'+(x2-x1)+'" height="'+Math.abs(ys-ye)+'" fill="#f2364533" stroke="#f23645" stroke-width="'+(on?1.5:1)+'"/>';h+=L([x1,ye],[x2,ye],'#131722',1.4);const up=tg>e,m=(x1+x2)/2;h+=tx(m,yt+(up?-4:14),'Kháng cự '+f2(tg)+' ('+ps(pc(e,tg))+')','#fff','middle','#089981');h+=tx(m,ys+(up?14:-4),'Mốc giữ '+f2(s)+' ('+ps(pc(e,s))+')','#fff','middle','#f23645');h+=tx(x2+3,ye+4,(up?'Vào L ':'Vào S ')+f2(e)+' · R:R 2','#131722','start','#ffffffd9')}}
else if(k=='pr'||k=='dr'){const x1=Math.min(A[0][0],A[1][0]),x2=Math.max(A[0][0],A[1][0]),y1=Math.min(A[0][1],A[1][1]),y2=Math.max(A[0][1],A[1][1]),up=d.p[1].p>=d.p[0].p,col=k=='pr'?(up?'#2962ff':'#f23645'):'#2962ff';h+='<rect x="'+x1+'" y="'+y1+'" width="'+(x2-x1)+'" height="'+(y2-y1)+'" fill="'+col+'1f" stroke="none"/>';
if(k=='pr'){const xm=(x1+x2)/2;h+=L([x1,A[0][1]],[x2,A[0][1]],col,1)+L([x1,A[1][1]],[x2,A[1][1]],col,1)+L([xm,A[0][1]],[xm,A[1][1]],col,1.4);h+=tx(xm,(up?y1-6:y2+16),f2(d.p[1].p-d.p[0].p)+unit+' ('+ps(pc(d.p[0].p,d.p[1].p))+')','#fff','middle',col)}
else{const ym=(y1+y2)/2,l0=t2l(d.p[0].t),l1=t2l(d.p[1].t),nb=Math.round(Math.abs(l1-l0)),dd=Math.round(Math.abs(d.p[1].t-d.p[0].t)/86400);h+=L([A[0][0],y1],[A[0][0],y2],col,1)+L([A[1][0],y1],[A[1][0],y2],col,1)+L([x1,ym],[x2,ym],col,1.4);h+=tx((x1+x2)/2,y2+16,nb+' nến'+(bt()>=86400?' · '+dd+' ngày':''),'#fff','middle',col)}}
else if(k=='txt'){h+=tx(A[0][0],A[0][1],d.s||'',c,'start','#ffffffd9')}
else if(k=='cm'){const [x,y]=A[0],s=d.s||'',w=Math.max(40,s.length*6.6+16),bx=x-14,by=y-38;h+='<path d="M'+bx+' '+by+'h'+w+'a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H'+(x+6)+'l-6 9-2-9H'+(bx+5)+'a5 5 0 0 1-5-5v-14a5 5 0 0 1 5-5z" fill="'+c+'" stroke="'+(on?'#131722':c)+'" stroke-width="'+(on?1.4:1)+'"/><text x="'+(bx+8)+'" y="'+(by+16)+'" fill="#fff" font-size="12" font-family="Inter,system-ui,sans-serif" font-weight="600">'+esc(s)+'</text>'}
else if(k=='lb'){const [x,y]=A[0],s=f2(d.p[0].p),w=s.length*7+14;h+='<path d="M'+x+' '+y+'l8 -9h'+w+'v18h-'+w+'z" fill="'+c+'" stroke="'+(on?'#131722':c)+'"/><text x="'+(x+13)+'" y="'+(y+4)+'" fill="#fff" font-size="12" font-family="Inter,system-ui,sans-serif" font-weight="700">'+s+'</text>'}
else if(k=='au'||k=='ad'){const [x,y]=A[0],u=k=='au',s=u?1:-1,b=y+s*6;h+='<path d="M'+x+' '+b+'l9 '+(s*11)+'h-5v'+(s*12)+'h-8v'+(-s*12)+'h-5z" fill="'+c+'" stroke="'+(on?'#131722':'none')+'"/>';h+=tx(x,y+s*(u?44:40)+(u?0:4),(u?'Xanh ':'Hồng ')+f2(d.p[0].p),'#fff','middle',c)}
if(on&&k!='br')for(const a of A)h+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="5" fill="#fff" stroke="'+c+'" stroke-width="2"/>';return h};
const draw2=()=>{rq=0;lay.style.width=W()+'px';lay.style.height=H()+'px';if(typeof SY=='function')sym=SY();if(key!=sym)ld();let h='';if(!hide)D.forEach((d,i)=>{h+=ren(d,i==sel)});if(tmp)h+=ren(tmp,true);
if(ms&&ms.b){const a=xy(ms.a),b=xy(ms.b);if(a[0]!=null&&b[0]!=null&&a[1]!=null&&b[1]!=null){const up=ms.b.p>=ms.a.p,col=up?'#2962ff':'#f23645',l0=ch.timeScale().coordinateToLogical(a[0]),l1=ch.timeScale().coordinateToLogical(b[0]),n=Math.round(Math.abs(l1-l0));h+='<rect x="'+Math.min(a[0],b[0])+'" y="'+Math.min(a[1],b[1])+'" width="'+Math.abs(b[0]-a[0])+'" height="'+Math.abs(b[1]-a[1])+'" fill="'+col+'26" stroke="'+col+'"/>';h+=tx((a[0]+b[0])/2,Math.max(a[1],b[1])+18,f2(ms.b.p-ms.a.p)+unit+' ('+ps(pc(ms.a.p,ms.b.p))+') · '+n+' nến','#fff','middle',col)}}
lay.innerHTML=h;
let sh=false;if(sel>=0&&!hide&&!tmp&&D[sel]){const A=geo(D[sel]);if(A){let x=Math.max(...A.map(a=>a[0])),y=Math.min(...A.map(a=>a[1]));if(['hl','cr'].includes(D[sel].k))x=Math.min(A[0][0]+40,W()-70);x=Math.max(4,Math.min(x+10,W()-70));y=Math.max(4,Math.min(y-34,box.clientHeight-60));dsb.style.left=x+'px';dsb.style.top=y+'px';dsE.style.left=(x>W()-150?x-70:x+68)+'px';dsE.style.top=y+'px';sh=true}}dsb.hidden=!sh;dsE.hidden=!sh||!dset.hidden};
const rd=window.__drw=()=>{if(!rq)rq=requestAnimationFrame(draw2)};
const dSeg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy;let t=L2?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const inR=(p,a,b,m)=>p[0]>=Math.min(a[0],b[0])-m&&p[0]<=Math.max(a[0],b[0])+m&&p[1]>=Math.min(a[1],b[1])-m&&p[1]<=Math.max(a[1],b[1])+m;
const onPath=(p,A)=>{for(let i=1;i<A.length;i++)if(dSeg(p,A[i-1],A[i])<7)return true;return false};
const hit=(d,p)=>{const A=geo(d);if(!A)return false;switch(d.k){case'tl':return dSeg(p,A[0],A[1])<7;case'ray':return dSeg(p,A[0],ext(A[0],A[1]))<7;case'xl':return dSeg(p,ext(A[1],A[0]),ext(A[0],A[1]))<7;case'hl':return Math.abs(p[1]-A[0][1])<7;case'hr':return Math.abs(p[1]-A[0][1])<7&&p[0]>=A[0][0]-7;case'vl':return Math.abs(p[0]-A[0][0])<7;case'cr':return Math.abs(p[1]-A[0][1])<7||Math.abs(p[0]-A[0][0])<7;
case'ch':{if(A.length<3)return dSeg(p,A[0],A[1])<7;const o=chOff(A);return inR(p,[Math.min(A[0][0],A[1][0]),Math.min(A[0][1],A[1][1],A[0][1]+o,A[1][1]+o)],[Math.max(A[0][0],A[1][0]),Math.max(A[0][1],A[1][1],A[0][1]+o,A[1][1]+o)],4)}
case'rect':case'fib':case'el':case'pr':case'dr':return inR(p,A[0],A[1],6);case'tri':case'pl':case'br':case'xabcd':return onPath(p,d.k=='tri'?[...A,A[0]]:A);
case'fe':return onPath(p,A)||(A.length>2&&p[0]>=A[2][0]-4&&p[0]<=A[2][0]+Math.max(80,Math.abs(A[1][0]-A[0][0]))+4&&Math.abs(p[1]-A[2][1])<200&&(()=>{const a=d.p[0].p,b=d.p[1].p,cc=d.p[2].p;return FX.some(([l])=>{const y=Y(cc+(b-a)*l);return y!=null&&Math.abs(p[1]-y)<6})})());
case'pos':{const e=d.p[0].p,s=d.p[1].p,x2=Math.max(A[1][0],A[0][0]+90);return inR(p,[A[0][0],Y(e+2*(e-s))],[x2,Y(s)],4)}
case'cm':{const w=Math.max(40,(d.s||'').length*6.6+16);return p[0]>=A[0][0]-16&&p[0]<=A[0][0]+w&&p[1]>=A[0][1]-40&&p[1]<=A[0][1]+2}
case'lb':return p[0]>=A[0][0]-2&&p[0]<=A[0][0]+f2(d.p[0].p).length*7+24&&Math.abs(p[1]-A[0][1])<11;
case'au':return Math.abs(p[0]-A[0][0])<10&&p[1]>=A[0][1]&&p[1]<=A[0][1]+32;case'ad':return Math.abs(p[0]-A[0][0])<10&&p[1]<=A[0][1]&&p[1]>=A[0][1]-32;
case'txt':return p[0]>=A[0][0]-4&&p[0]<=A[0][0]+(d.s||'').length*6.4+12&&p[1]>=A[0][1]-16&&p[1]<=A[0][1]+6}return false};
const stop=e=>{e.stopPropagation();e.preventDefault()};
const add=d=>{D.push(d);sel=D.length-1;tmp=null;sv();done()};
box.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.dset'))return;if(!dset.hidden)closeSet(true);if(e.target.closest&&e.target.closest('.dtb,.dfly,.dtog,.dsel,.tvrs,a,button'))return;if(e.button>0)return;if(!fly.hidden){fly.hidden=true}const q=pt(e);if(!q||q.x>W()||q.y>H())return;
if(tool=='cur'){if(lock||hide)return;const p=[q.x,q.y];if(sel>=0){const A=geo(D[sel]);if(A&&D[sel].k!='br')for(let j=0;j<A.length;j++)if(Math.hypot(A[j][0]-p[0],A[j][1]-p[1])<10){drag={i:sel,j};stop(e);box.setPointerCapture(e.pointerId);return}}let f=-1;for(let i=D.length-1;i>=0;i--)if(hit(D[i],p)){f=i;break}if(f>=0){sel=f;drag={i:f,x:q.x,y:q.y,o:D[f].p.map(v=>({...v})),pts:D[f].p.map(xy)};stop(e);box.setPointerCapture(e.pointerId);rd();return}if(sel>=0){sel=-1;rd()}return}
stop(e);box.setPointerCapture(e.pointerId);const P0={t:q.t,p:q.p};
if(tool=='ms'){ms={a:P0,b:P0,on:1};rd();return}
if(tool=='br'){tmp={k:'br',p:[P0],lx:q.x,ly:q.y,dn:1};rd();return}
if(['hl','hr','vl','cr','lb','au','ad'].includes(tool)){add({k:tool,p:[P0]});return}
if(tool=='txt'||tool=='cm'){const s=prompt(tool=='cm'?'Nội dung ô ghi chú:':'Nội dung chữ:');if(s&&s.trim())add({k:tool,p:[P0],s:s.trim().slice(0,80)});else done();return}
if(tool=='pl'){if(!tmp){tmp={k:'pl',p:[P0,{...P0}]}}else{const nn=tmp.p.length,lp=xy(tmp.p[nn-2]);if(lp[0]!=null&&Math.hypot(lp[0]-q.x,lp[1]-q.y)<12){const k0=tool;setT(keep?k0:'cur');return}tmp.p[nn-1]=P0;tmp.p.push({...P0})}rd();return}
const N=NP[tool];if(N){if(!tmp){tmp={k:tool,p:[P0,{...P0}],x:q.x,y:q.y,dn:1}}else{tmp.p[tmp.p.length-1]=P0;if(tmp.p.length>=N){add({k:tmp.k,p:tmp.p});return}tmp.p.push({...P0})}rd()}},true);
box.addEventListener('pointermove',e=>{if(drag){const q=pt(e);if(!q)return;stop(e);const d=D[drag.i];if(drag.j!=null)d.p[drag.j]={t:q.t,p:q.p};else{const dx=q.x-drag.x,dy=q.y-drag.y;d.p=drag.pts.map(([x,y],j)=>{const t=x2t(x+dx),p=P(y+dy);return t==null||p==null?drag.o[j]:{t,p}})}rd();return}
if(ms&&ms.on){const q=pt(e);if(q){ms.b={t:q.t,p:q.p};stop(e)}rd();return}
if(tmp&&tmp.k=='br'){if(tmp.dn){const q=pt(e);if(q&&Math.hypot(q.x-tmp.lx,q.y-tmp.ly)>3){tmp.p.push({t:q.t,p:q.p});tmp.lx=q.x;tmp.ly=q.y}stop(e)}rd();return}
if(tmp){const q=pt(e);if(q){tmp.p[tmp.p.length-1]={t:q.t,p:q.p};stop(e)}rd();return}
rd()},true);
box.addEventListener('pointerup',e=>{if(drag){drag=null;sv();stop(e);rd();return}if(ms&&ms.on){ms.on=0;stop(e);rd();return}
if(tmp&&tmp.k=='br'){if(tmp.p.length>1)add({k:'br',p:tmp.p});else{tmp=null;rd()}stop(e);return}
if(tmp&&tmp.dn){tmp.dn=0;const r=box.getBoundingClientRect();if(NP[tmp.k]==2&&Math.hypot(e.clientX-r.left-tmp.x,e.clientY-r.top-tmp.y)>8){add({k:tmp.k,p:tmp.p})}else if(NP[tmp.k]>2&&Math.hypot(e.clientX-r.left-tmp.x,e.clientY-r.top-tmp.y)>8){tmp.p.push({...tmp.p[tmp.p.length-1]});rd()}stop(e)}},true);
box.addEventListener('wheel',rd,{passive:true});
const openFly=(b,g)=>{const r=b.getBoundingClientRect(),R=box.getBoundingClientRect();fly.innerHTML=GR[g].map(k=>'<button type="button" data-t="'+k+'" class="'+(k==tool?'on':'')+'">'+svg(k)+'<span>'+NM[k]+'</span></button>').join('');fly.style.left=(r.right-R.left+6)+'px';fly.style.top=Math.max(4,Math.min(r.top-R.top,box.clientHeight-GR[g].length*36-12))+'px';fly.hidden=false};
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.g!=null){const g=+b.dataset.g;if(GR[g].length==1){fly.hidden=true;setT('cur');return}if(!fly.hidden&&fly.dataset.g==g){fly.hidden=true;return}fly.dataset.g=g;openFly(b,g);return}
fly.hidden=true;const k=b.dataset.t;if(k=='mag'){mag=!mag;setT(tool);return}if(k=='keep'){keep=!keep;setT(tool);return}if(k=='lk'){lock=!lock;if(lock)sel=-1;setT('cur');return}if(k=='hd'){hide=!hide;if(hide)sel=-1;setT('cur');return}
if(k=='und'){if(tmp){tmp=null;rd();return}if(D.length){D.pop();sel=-1;sv()}rd();return}
if(k=='del'){if(sel>=0){D.splice(sel,1);sel=-1;sv()}else if(D.length&&confirm('Xoá hết hình vẽ trên '+(ten||sym)+'?')){D=[];sv()}rd();return}});
dsb.addEventListener('click',e=>{e.stopPropagation();dset.hidden=true;if(sel>=0){D.splice(sel,1);sel=-1;sv();rd()}});
const NOT={hl:1,hr:0,vl:2,lb:1,au:1,ad:1};
const tIn=t=>{const d=new Date(t*1000),z=n=>(''+n).padStart(2,'0'),s=d.getUTCFullYear()+'-'+z(d.getUTCMonth()+1)+'-'+z(d.getUTCDate());return bt()<86400?s+'T'+z(d.getUTCHours())+':'+z(d.getUTCMinutes()):s};
const tOut=v=>{const m=/^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/.exec(v);return m?Date.UTC(+m[1],m[2]-1,+m[3],+(m[4]||0),+(m[5]||0))/1000:null};
let snap=null,tab='k';
const openSet=t=>{if(sel<0||!D[sel])return;if(t)tab=t;const d=D[sel],k=d.k,c=d.c||CO[k]||'#2962ff',onlyP=NOT[k]===1,onlyT=NOT[k]===2,PN=k=='pos'?['Điểm vào','Mốc giữ']:k=='xabcd'?['X','A','B','C','D']:null,hasLb=['hl','hr','vl','cr'].includes(k),hasTx=k=='txt'||k=='cm';
 if(!snap)snap=JSON.stringify(d);if(tab=='c'&&!hasTx)tab='k';if(tab=='t'&&k=='br')tab='k';
 let s='<h4>'+(NM[k]||'Hình vẽ').split(' (')[0]+'<button type="button" data-x="0" title="Đóng">✕</button></h4><div class="tbs">'+[['k','Kiểu'],hasTx?['c','Chữ']:null,k!='br'?['t','Toạ độ']:null].filter(Boolean).map(([v,n])=>'<button type="button" data-tab="'+v+'" class="'+(tab==v?'on':'')+'">'+n+'</button>').join('')+'</div><div class="bd">';
 if(tab=='k'){s+='<div class="rw"><b>Đường</b><input type="color" data-c value="'+(/^#[0-9a-f]{6}$/i.test(c)?c:'#2962ff')+'"><select data-w title="Độ dày">'+[1,1.6,2.5,3.5].map((w,i)=>'<option value="'+w+'"'+((d.w||1.6)==w?' selected':'')+'>'+['1 px','1,5 px','2,5 px','3,5 px'][i]+'</option>').join('')+'</select><select data-ds><option value="">━━</option><option value="dash"'+(d.ds=='dash'?' selected':'')+'>– – –</option><option value="dot"'+(d.ds=='dot'?' selected':'')+'>·····</option></select></div>';if(hasLb)s+='<label class="rw ck"><input type="checkbox" data-nl'+(d.nl?'':' checked')+'> Nhãn giá</label>'}
 else if(tab=='c')s+='<div class="rw"><b>Chữ</b><input type="text" data-s maxlength="80" value="'+esc(d.s||'').replace(/"/g,'&quot;')+'" style="flex:1"></div>';
 else d.p.forEach((q,j)=>{s+='<div class="pt">'+(PN?PN[j]:d.p.length>1?'Điểm '+(j+1):'Điểm')+'</div>';if(!onlyT)s+='<div class="rw"><b>Giá</b><input type="number" step="any" data-p="'+j+'" value="'+(+q.p.toFixed(Math.abs(q.p)>=100?2:3))+'"></div>';if(!onlyP)s+='<div class="rw"><b>'+(bt()<86400?'Thời gian':'Ngày')+'</b><input type="'+(bt()<86400?'datetime-local':'date')+'" data-t="'+j+'" value="'+tIn(q.t)+'"></div>'});
 s+='</div><div class="ft"><button type="button" class="ok" data-x="1">Đồng ý</button><button type="button" class="cn" data-x="0">Huỷ</button></div>';
 dset.innerHTML=s;dset.hidden=false;dset.style.left=Math.max(50,(box.clientWidth-80-dset.offsetWidth)/2)+'px';dset.style.top=Math.max(6,(box.clientHeight-dset.offsetHeight)/2-20)+'px';rd()};
const closeSet=ok=>{if(!ok&&snap&&sel>=0&&D[sel]){D[sel]=JSON.parse(snap);sv()}snap=null;tab='k';dset.hidden=true;rd()};
const onIn=e=>{const el=e.target,d=D[sel];if(!d)return;const ds=el.dataset;
 if(ds.p!=null){const v=parseFloat(el.value);if(isFinite(v))d.p[+ds.p].p=v}else if(ds.t!=null){const v=tOut(el.value);if(v!=null)d.p[+ds.t].t=v}else if(ds.s!=null)d.s=el.value.slice(0,80);else if(ds.c!=null)d.c=el.value;else if(ds.w!=null)d.w=+el.value;else if(ds.ds!=null){if(el.value)d.ds=el.value;else delete d.ds}else if(ds.nl!=null){if(el.checked)delete d.nl;else d.nl=1}
 sv();rd()};dset.addEventListener('input',onIn);dset.addEventListener('change',onIn);
dset.addEventListener('click',e=>{const tb=e.target.closest('[data-tab]');if(tb){openSet(tb.dataset.tab);return}const x=e.target.closest('[data-x]');if(x)closeSet(x.dataset.x=='1')});
dsE.addEventListener('click',e=>{e.stopPropagation();openSet()});
box.addEventListener('dblclick',e=>{if(e.target.closest&&e.target.closest('.dset,.dtb,.dfly,.dsel'))return;if(tool!='cur'||lock||hide)return;const q=pt(e);if(!q)return;for(let i=D.length-1;i>=0;i--)if(hit(D[i],[q.x,q.y])){sel=i;rd();requestAnimationFrame(()=>requestAnimationFrame(()=>openSet()));e.preventDefault();return}});
fly.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fly.hidden=true;setT(b.dataset.t)});
document.addEventListener('keydown',e=>{if(!dset.hidden&&e.key=='Escape'){closeSet(false);return}if(/INPUT|TEXTAREA/.test((e.target.tagName||'')))return;if(e.key=='Escape'||(e.key=='Enter'&&tmp&&tmp.k=='pl')){fly.hidden=true;setT(e.key=='Enter'&&keep?tool:'cur');return}if((e.key=='Delete'||e.key=='Backspace')&&sel>=0){D.splice(sel,1);sel=-1;sv();rd();e.preventDefault()}});
ch.timeScale().subscribeVisibleLogicalRangeChange(rd);ch.subscribeCrosshairMove(rd);new ResizeObserver(rd).observe(box);setT('cur');
if(innerWidth<=700||localStorage.getItem('nsmc_ve_an')==='1')bar.nextSibling&&box.querySelector('.dtog').click();
document.addEventListener('pointerdown',e=>{if(sel>=0&&!box.contains(e.target)){if(!dset.hidden)closeSet(true);sel=-1;rd()}},true);
return rd};
