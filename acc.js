/* Nghĩa SMC Invest - tài khoản khách (Firebase Auth + Firestore). Dùng chung cho index.html, chart.html, admin.html */
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getAuth,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,sendEmailVerification,updateProfile,signOut} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,updateDoc,deleteDoc,collection,getDocs,query,orderBy,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

/* ==== CẤU HÌNH ==== */
const FB={apiKey:'AIzaSyBLCuu0FqLqkjQWdapBYQXJyR9WsUDP7ss',authDomain:'nghiasmc.firebaseapp.com',projectId:'nghiasmc',appId:'1:808962888380:web:11ddacb65e948ff573f6b9'};
/* Email quản trị chỉ lưu dạng mã băm SHA-256 (không lộ email). Quyền thật nằm ở luật Firestore. */
export const ADMIN_UID='oSLAFersw7eh2buQT6PVaZSkegw2';
export const ADMIN_H='77c083c68ffd8cff77b77d136200c72d743431cb88dd95334c645b1a152469b8';
/* Công tắc: FREE_FULL=true = ai cũng xem full. NEED_APPROVAL=true = khách phải được DUYỆT mới xem full (false = chỉ cần có tài khoản). */
export const FREE_FULL=false;
export const NEED_APPROVAL=true;
const ADMIN_PAGE=false;
/* Dùng thử: 1 tháng kể từ ngày mở tài khoản. Quản trị đặt hạn bằng trường exp (Chuyển đổi: gia hạn N tháng; Khách hàng: không giới hạn). */
export const TRIAL_DAYS=30;
export const CONTACT={name:'Nghĩa SMC Invest',zalo:'0385463679',zaloTxt:'0385 463 679'};
const ms=t=>t&&t.toMillis?t.toMillis():(t instanceof Date?t.getTime():(typeof t==='number'?t:0));
export const expOf=p=>{if(!p)return 0;if(p.exp)return ms(p.exp);const b=ms(p.createdAt);return b?b+TRIAL_DAYS*864e5:0};
const expired=p=>{const e=expOf(p);return !!e&&Date.now()>e};
/* Khách hàng (exp > 10 năm) mới xem được Danh mục khuyến nghị; quyền thật nằm ở luật Firestore pub/dm */
export const isKh=p=>!!p&&expOf(p)-Date.now()>3650*864e5;
/* Nhân viên (users.nv=true, chỉ quản trị đặt): xem full mọi tính năng, KHÔNG xem Danh mục theo dõi */
export const isNv=p=>!!p&&p.nv===true;
/* Đã duyệt: quản trị bấm Duyệt, hoặc đã phân loại/gia hạn (exp chỉ quản trị ghi được) */
export const isOk=p=>!!p&&(p.approved===true||!!p.exp);
const navDM=(on,dg)=>{const m=document.querySelector('nav .menu');if(!m)return;let a=m.querySelector('.dmk');if(on&&!a){a=document.createElement('a');a.href='danh-muc.html';a.className='dmk';a.textContent='⭐ Danh mục';a.style.cssText='color:#15803d;font-weight:800';m.prepend(a)}else if(!on&&a)a.remove();let g=m.querySelector('.dgk');if(dg&&!g){g=document.createElement('a');g.href='dinh-gia.html';g.className='dgk dmk';g.textContent='📊 Định giá';g.style.cssText='color:#15803d;font-weight:800';if(a)a.after(g);else m.prepend(g)}else if(!dg&&g)g.remove()};
const ddmm=x=>x?new Date(x).toLocaleDateString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}):'';
const CT='Liên hệ quản lý hệ thống: <b>'+CONTACT.name+'</b> · Zalo <a href="https://zalo.me/'+CONTACT.zalo+'" target="_blank" rel="noopener">'+CONTACT.zaloTxt+'</a>'; /* bỏ đăng nhập Google theo yêu cầu */

const app=initializeApp(FB),auth=getAuth(app),db=getFirestore(app);
export {auth,db};
const st={user:null,prof:null,adm:false};
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const isAdmin=u=>!!u&&u===st.user&&st.adm;
const fire=()=>{const nv=!!(st.user&&isNv(st.prof)),full=FREE_FULL||isAdmin(st.user)||nv||isKh(st.prof)&&!!st.user||!!(st.user&&st.prof&&(!NEED_APPROVAL||isOk(st.prof))&&!expired(st.prof));const kh=isAdmin(st.user)||!!(st.user&&isKh(st.prof));const pending=!!(NEED_APPROVAL&&st.user&&!isAdmin(st.user)&&!nv&&!kh&&!isOk(st.prof));navDM(kh,kh||nv);window.nsmcAccess={user:st.user,prof:st.prof,admin:isAdmin(st.user),full,kh,nv,pending,expired:!!(st.user&&!isAdmin(st.user)&&!nv&&expired(st.prof))};document.dispatchEvent(new CustomEvent('nsmc-access',{detail:window.nsmcAccess}))};

/* ==== GIAO DIỆN ==== */
const css=`.accb{flex:none;display:inline-flex;align-items:center;gap:6px;border:1px solid #d1d5db;border-radius:999px;background:#fff;color:#131722;font:600 14px "Be Vietnam Pro",system-ui,sans-serif;padding:7px 12px;cursor:pointer;white-space:nowrap}.accb:hover{border-color:#16a34a;color:#16a34a}.accb i{font-style:normal;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#16a34a;color:#fff;font-size:12px}
.accm{position:fixed;inset:0;z-index:60;background:#0008;display:grid;place-items:center;padding:14px}.accm[hidden]{display:none}.accm>div{background:#fff;color:#131722;border-radius:16px;width:100%;max-width:400px;max-height:calc(100vh - 28px);overflow:auto;padding:20px;font:15px/1.5 "Be Vietnam Pro",system-ui,sans-serif;box-shadow:0 10px 40px #0004;position:relative}
.accm h3{margin:0 0 4px;font-size:20px}.accm p.s{margin:0 0 14px;color:#5d606b;font-size:14px}.accx{position:absolute;right:10px;top:8px;border:0;background:none;font-size:22px;cursor:pointer;color:#5d606b}
.acct{display:flex;gap:4px;background:#f0f3fa;border-radius:10px;padding:4px;margin:0 0 14px}.acct button{flex:1;border:0;border-radius:8px;background:none;padding:8px;font:600 14px inherit;font-family:inherit;cursor:pointer;color:#5d606b}.acct button.on{background:#fff;color:#16a34a;box-shadow:0 1px 3px #0001}
.accf label{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}.accf input{width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:10px;padding:10px 12px;font:15px inherit;font-family:inherit}.accf input:focus{outline:2px solid #16a34a33;border-color:#16a34a}
.accp{width:100%;border:0;border-radius:10px;background:#16a34a;color:#fff;font:700 15px inherit;font-family:inherit;padding:11px;cursor:pointer;margin-top:14px}.accp:disabled{opacity:.6}.accg{width:100%;border:1px solid #d1d5db;border-radius:10px;background:#fff;font:600 15px inherit;font-family:inherit;padding:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}.accg:hover{background:#f8fafc}
.accor{display:flex;align-items:center;gap:10px;color:#9ca3af;font-size:13px;margin:14px 0 2px}.accor:before,.accor:after{content:"";flex:1;border-top:1px solid #e5e7eb}
.acce{color:#dc2626;font-size:14px;margin-top:10px;min-height:1em}.accl{background:none;border:0;color:#2563eb;font:14px inherit;font-family:inherit;cursor:pointer;padding:0;margin-top:10px}
.accst{display:inline-block;border-radius:999px;padding:3px 10px;font-size:13px;font-weight:700}.accst.ok{background:#dcfce7;color:#15803d}.accst.wait{background:#fef9c3;color:#a16207}
.acctr{background:#ecfdf5;border:1px solid #bbf7d0;border-radius:10px;padding:9px 12px;font-size:14px;margin:0 0 12px;color:#14532d}.acctr a,.accm p.s a{color:#2563eb}
.accmenu a,.accmenu button.l{display:block;width:100%;text-align:left;border:0;background:none;padding:10px 0;border-top:1px solid #eef0f3;font:600 15px inherit;font-family:inherit;color:#131722;text-decoration:none;cursor:pointer}`;
const G='<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const msg=e=>{const c=(e&&e.code)||'';return({'auth/email-already-in-use':'Email này đã có tài khoản, anh/chị chọn Đăng nhập.','auth/invalid-email':'Email không đúng.','auth/weak-password':'Mật khẩu cần ít nhất 6 ký tự.','auth/invalid-credential':'Sai email hoặc mật khẩu.','auth/wrong-password':'Sai email hoặc mật khẩu.','auth/user-not-found':'Chưa có tài khoản với email này.','auth/too-many-requests':'Thử sai nhiều lần, vui lòng đợi ít phút.','auth/popup-closed-by-user':'Đã đóng cửa sổ Google.','auth/popup-blocked':'Trình duyệt chặn cửa sổ Google, vui lòng thử lại.','auth/network-request-failed':'Lỗi mạng, vui lòng thử lại.','permission-denied':'Không có quyền.'}[c])||('Có lỗi: '+(c||e.message||e))};
let M,btn;
const ui=()=>{const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
btn=document.createElement('button');btn.type='button';btn.className='accb';btn.textContent='👤 Đăng nhập';btn.onclick=()=>st.user?show('me'):show('in');
const nw=document.querySelector('nav .w');const ib=document.getElementById('instb');if(nw){if(ib&&ib.parentElement===nw){nw.insertBefore(btn,ib);btn.style.marginLeft='auto';ib.style.marginLeft='8px'}else{btn.style.marginLeft='auto';nw.appendChild(btn)}}
if(nw){const tb=document.createElement('button');tb.type='button';tb.className='thb';const L=()=>{const d=document.documentElement.classList.contains('dark');tb.innerHTML=d?'☀<span> Nền sáng</span>':'🌙<span> Nền tối</span>';tb.title=d?'Chuyển sang nền sáng':'Chuyển sang nền tối'};L();tb.onclick=()=>{const d=document.documentElement.classList.toggle('dark');try{localStorage.setItem('nsmc_dark',d?'1':'0')}catch(e){}L()};nw.insertBefore(tb,btn);tb.style.marginLeft='auto';btn.style.marginLeft='8px'}
M=document.createElement('div');M.className='accm';M.hidden=true;M.innerHTML='<div><button type="button" class="accx" aria-label="Đóng">×</button><div class="accb2"></div></div>';document.body.appendChild(M);
M.querySelector('.accx').onclick=()=>M.hidden=true;M.onclick=e=>{if(e.target===M)M.hidden=true}};
const body=h=>{M.querySelector('.accb2').innerHTML=h;M.hidden=false};
const show=v=>{if(v=='me')return me();const up=v=='up';
body('<h3>'+(up?'Tạo tài khoản':'Đăng nhập')+'</h3><p class="s">Tạo tài khoản miễn phí để xem chart kỹ thuật đầy đủ: chỉ báo động lượng và dữ liệu mới nhất.</p>'+(up?'<p class="acctr">🎁 Tài khoản mới được <b>trải nghiệm miễn phí 1 tháng</b> toàn bộ hệ thống. Sau đó vui lòng liên hệ quản lý hệ thống để tiếp tục sử dụng.</p>':'')+'<div class="acct"><button type="button" data-v="in" class="'+(up?'':'on')+'">Đăng nhập</button><button type="button" data-v="up" class="'+(up?'on':'')+'">Tạo tài khoản</button></div>'+(ADMIN_PAGE?'<button type="button" class="accg">'+G+'Tiếp tục với Google</button><div class="accor">hoặc dùng email</div>':'')+'<form class="accf">'+(up?'<label>Họ và tên</label><input name="name" maxlength="80" required autocomplete="name"><label>Số điện thoại / Zalo</label><input name="phone" maxlength="20" required inputmode="tel" autocomplete="tel">':'')+'<label>Email</label><input name="email" type="email" required autocomplete="email"><label>Mật khẩu</label><input name="pw" type="password" required minlength="6" autocomplete="'+(up?'new-password':'current-password')+'"><button class="accp" type="submit">'+(up?'Tạo tài khoản':'Đăng nhập')+'</button><div class="acce"></div></form>'+(up?'':'<button type="button" class="accl" data-fp>Quên mật khẩu?</button>'));
const B=M.querySelector('.accb2'),er=B.querySelector('.acce');
B.querySelectorAll('.acct button').forEach(b=>b.onclick=()=>show(b.dataset.v));
const gb=B.querySelector('.accg');if(gb)gb.onclick=async()=>{er.textContent='';try{const r=await signInWithPopup(auth,new GoogleAuthProvider());const p=await loadProf(r.user);if(!p||!p.phone)return form2(r.user);M.hidden=true}catch(e){er.textContent=msg(e)}};
const fp=B.querySelector('[data-fp]');if(fp)fp.onclick=async()=>{const em=B.querySelector('[name=email]').value.trim();if(!em){er.textContent='Nhập email rồi bấm Quên mật khẩu.';return}try{await sendPasswordResetEmail(auth,em);er.style.color='#15803d';er.textContent='Đã gửi email đặt lại mật khẩu, vui lòng kiểm tra hộp thư.'}catch(e){er.textContent=msg(e)}};
B.querySelector('form').onsubmit=async e=>{e.preventDefault();er.textContent='';const f=e.target,sb=f.querySelector('.accp');sb.disabled=true;try{const em=f.email.value.trim(),pw=f.pw.value;if(up){const nm=f.name.value.trim(),ph=f.phone.value.trim();const r=await createUserWithEmailAndPassword(auth,em,pw);await updateProfile(r.user,{displayName:nm});sendEmailVerification(r.user).catch(()=>{});await saveProf(r.user,nm,ph);done()}else{await signInWithEmailAndPassword(auth,em,pw);M.hidden=true}}catch(x){er.textContent=msg(x)}sb.disabled=false}};
const form2=u=>{body('<h3>Hoàn tất tài khoản</h3><p class="s">Anh/chị điền thêm tên và số Zalo để Nghĩa SMC Invest liên hệ.</p><form class="accf"><label>Họ và tên</label><input name="name" maxlength="80" required value="'+esc(u.displayName||'')+'"><label>Số điện thoại / Zalo</label><input name="phone" maxlength="20" required inputmode="tel"><button class="accp" type="submit">Lưu</button><div class="acce"></div></form>');
const f=M.querySelector('form');f.onsubmit=async e=>{e.preventDefault();try{await saveProf(u,f.name.value.trim(),f.phone.value.trim());done()}catch(x){f.querySelector('.acce').textContent=msg(x)}}};
const done=()=>body('<h3>Đã tạo tài khoản ✓</h3><p class="s">Cảm ơn anh/chị đã đăng ký. '+(NEED_APPROVAL?'Tài khoản đang <b>chờ duyệt</b>. Sau khi được duyệt, anh/chị xem được chart kỹ thuật đầy đủ: chỉ báo động lượng và dữ liệu mới nhất.':'Giờ anh/chị xem được chart kỹ thuật đầy đủ: chỉ báo động lượng và dữ liệu mới nhất.')+'</p><p class="acctr">🎁 Anh/chị được <b>trải nghiệm miễn phí 1 tháng</b> toàn bộ hệ thống. Hết thời gian trải nghiệm, vui lòng liên hệ quản lý hệ thống.<br>'+CT+'</p><button class="accp" type="button" onclick="this.closest(\'.accm\').hidden=true">Xem chart</button>');
const me=()=>{const u=st.user,p=st.prof||{};body('<h3>'+esc(p.name||u.displayName||'Tài khoản')+'</h3><p class="s">'+esc(u.email||'')+(p.phone?' · '+esc(p.phone):'')+'</p><p>Trạng thái: '+(isAdmin(u)?'<span class="accst ok">Quản trị</span>':isNv(p)?'<span class="accst ok">Nhân viên</span>':p.approved?'<span class="accst ok">Đã duyệt</span>':'<span class="accst wait">Chờ duyệt</span>')+'</p>'+(NEED_APPROVAL&&!isAdmin(u)&&!isNv(p)&&!isKh(p)&&!isOk(p)?'<p class="acctr" style="background:#fefce8;border-color:#fde68a;color:#854d0e">⏳ Tài khoản đang chờ duyệt. Sau khi được duyệt anh/chị sẽ xem được chart đầy đủ. '+CT+'</p>':'')+(isAdmin(u)||isNv(p)||!expOf(p)||expOf(p)-Date.now()>3650*864e5?'':(expired(p)?'<p class="acctr" style="background:#fef2f2;border-color:#fecaca;color:#991b1b">⛔ Đã hết hạn trải nghiệm ('+ddmm(expOf(p))+'). '+CT+'</p>':'<p class="s">🎁 Trải nghiệm miễn phí đến hết ngày <b>'+ddmm(expOf(p))+'</b>. '+CT+'</p>'))+(u.emailVerified||isAdmin(u)?'':'<p class="s">Email chưa xác minh. <button type="button" class="accl" data-vr style="margin:0">Gửi lại email xác minh</button></p>')+'<div class="accmenu">'+(isAdmin(u)||isKh(p)?'<a href="danh-muc.html">⭐ Danh mục theo dõi</a>':'')+(isAdmin(u)||isKh(p)||isNv(p)?'<a href="dinh-gia.html">📊 Định giá</a>':'')+(isAdmin(u)?'<a href="admin.html">⚙️ Quản lý khách</a><a href="ps.html">⚡ PS vùng OB</a>':'')+'<a href="chart.html">📈 Xem chart</a><button type="button" class="l" data-out>↩ Đăng xuất</button></div>');const vr=M.querySelector('[data-vr]');if(vr)vr.onclick=async()=>{try{await sendEmailVerification(u);vr.outerHTML='<b style="color:#15803d">Đã gửi, kiểm tra cả mục Spam.</b>'}catch(e){vr.textContent=msg(e)}};M.querySelector('[data-out]').onclick=async()=>{await signOut(auth);M.hidden=true}};

const expNote=()=>body('<h3>Hết thời gian trải nghiệm</h3><p class="s">Tài khoản của anh/chị đã hết 1 tháng trải nghiệm miễn phí (đến ngày '+ddmm(expOf(st.prof))+'). Chart vẫn xem được, nhưng chỉ báo động lượng ở các nến mới nhất được ẩn.</p><p class="acctr">Để tiếp tục dùng đầy đủ hệ thống, vui lòng liên hệ quản lý hệ thống.<br>'+CT+'</p><button class="accp" type="button" onclick="this.closest(\'.accm\').hidden=true">Đã hiểu</button>');
/* ==== DỮ LIỆU ==== */
const loadProf=async u=>{try{const s=await getDoc(doc(db,'users',u.uid));st.prof=s.exists()?s.data():null}catch(e){st.prof=null}return st.prof};
const saveProf=async(u,name,phone)=>{const ref=doc(db,'users',u.uid),s=await getDoc(ref);if(s.exists())await updateDoc(ref,{name,phone});else await setDoc(ref,{name,phone,email:u.email||'',provider:(u.providerData[0]||{}).providerId||'password',approved:false,createdAt:serverTimestamp()});await loadProf(u);paint();fire()};
const paint=()=>{if(!btn)return;if(st.user){const n=(st.prof&&st.prof.name)||st.user.displayName||st.user.email||'?';btn.innerHTML='<i>'+esc(n.trim()[0].toUpperCase())+'</i>'+esc(n.split(' ').slice(-1)[0])}else btn.textContent='👤 Đăng nhập'};
export const listUsers=async()=>(await getDocs(query(collection(db,'users'),orderBy('createdAt','desc')))).docs.map(d=>({id:d.id,...d.data()}));
export const setApproved=(id,v)=>updateDoc(doc(db,'users',id),v?{approved:true,approvedAt:serverTimestamp()}:{approved:false});
export const setExp=(id,d)=>updateDoc(doc(db,'users',id),{exp:d});
export const setNv=(id,v)=>updateDoc(doc(db,'users',id),v?{nv:true,approved:true,approvedAt:serverTimestamp()}:{nv:false});
export const removeUser=id=>deleteDoc(doc(db,'users',id));
/* Ghi chú chăm sóc khách: collection crm chỉ quản trị đọc/ghi (khách không xem được) */
export const listCrm=async()=>Object.fromEntries((await getDocs(collection(db,'crm'))).docs.map(d=>[d.id,d.data()]));
export const updCrm=(id,d)=>setDoc(doc(db,'crm',id),d,{merge:true});
export const openLogin=()=>show('in');
window.nsmcLogin=()=>show('up');
export const getDM=async()=>{const s=await getDoc(doc(db,'pub','dm'));return s.exists()?s.data():null};
export const setDM=d=>setDoc(doc(db,'pub','dm'),d);
window.nsmcPub={get:async()=>{const s=await getDoc(doc(db,'pub','wl'));return s.exists()?s.data():null},set:d=>setDoc(doc(db,'pub','wl'),d)};document.dispatchEvent(new Event('nsmc-pub'));

ui();
let pT=0;const ping=()=>{const u=st.user;if(!u||!st.prof||document.visibilityState!=='visible'||Date.now()-pT<110000)return;pT=Date.now();updateDoc(doc(db,'users',u.uid),{lastSeen:serverTimestamp()}).catch(()=>{})};
setInterval(ping,120000);document.addEventListener('visibilitychange',ping);
onAuthStateChanged(auth,async u=>{if(u&&!u.emailVerified){try{await u.reload();if(u.emailVerified)await u.getIdToken(true)}catch(e){}}st.user=u;st.prof=null;st.adm=!!(u&&u.uid===ADMIN_UID);if(u)await loadProf(u);pT=0;paint();fire();ping();if(u&&!st.adm&&st.prof&&!isNv(st.prof)&&expired(st.prof)&&!sessionStorage.getItem('nsmc_exn')){sessionStorage.setItem('nsmc_exn','1');expNote()}});
