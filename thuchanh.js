renderNav('Thực hành');
const $=s=>document.querySelector(s),GV_PASS='gv123',PTS=2;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const LV=['Dễ','Trung bình','Khó'];
const SEED=[
 {id:1,title:'Tổng hai số',level:0,method:'tong',desc:'Viết phương thức static int tong(int a, int b) trả về tổng hai số.',tests:[['1, 2','3'],['10, 20','30'],['-5, 5','0'],['100, 250','350'],['0, 0','0']]},
 {id:2,title:'Số nguyên tố',level:1,method:'laSoNguyenTo',desc:'Viết static boolean laSoNguyenTo(int n) trả về true nếu n là số nguyên tố.',tests:[['2','true'],['15','false'],['17','true'],['1','false'],['97','true']]},
 {id:3,title:'Phần tử lớn nhất',level:1,method:'max',desc:'Viết static int max(int[] a) trả về phần tử lớn nhất của mảng.',tests:[['[3,9,2]','9'],['[5]','5'],['[-1,-7,-3]','-1'],['[10,10,4]','10'],['[1,2,3,4,5]','5']]},
 {id:4,title:'Đếm nguyên âm',level:2,method:'demNguyenAm',desc:'Viết static int demNguyenAm(String s) đếm số nguyên âm (a, e, i, o, u, không phân biệt hoa thường).',tests:[['"hello"','2'],['"xyz"','0'],['"Java Programming"','5'],['"AEIOU"','5'],['""','0']]}
];
let problems=load('j27_problems',null);if(!problems){problems=SEED;save('j27_problems',problems)}
const exams=()=>load('j27_exams',{kiemtra:[],thi:[]});
const byId=id=>problems.find(p=>p.id===id);

// ---------- Chấm bài (chạy trong Web Worker, giới hạn thời gian) ----------
const WSRC=`onmessage=e=>{const{js,fn,tests}=e.data,o=[];let f;
try{f=new Function('__out',js+';return typeof '+fn+"==='function'?"+fn+':null;')(x=>o.push(String(x)))}catch(err){postMessage({err:'Lỗi biên dịch: '+err.message});return}
if(!f){postMessage({err:'Không tìm thấy phương thức '+fn});return}
tests.forEach((t,i)=>{o.length=0;try{const r=f(...JSON.parse('['+t[0]+']'));postMessage({i,got:r===undefined?o.join('\\n'):String(r)})}catch(err){postMessage({i,got:'Lỗi: '+err.message})}});
postMessage({done:1})}`;
function runTests(p,code){return new Promise(res=>{
 let js;try{js=j2js(code)}catch(e){return res({err:'Không dịch được mã',got:[]})}
 const w=new Worker(URL.createObjectURL(new Blob([WSRC],{type:'text/javascript'})));const got=[];
 const end=r=>{clearTimeout(to);w.terminate();res(r)};
 const to=setTimeout(()=>end({err:'Quá thời gian (có thể lặp vô hạn)',got}),3000);
 w.onmessage=e=>{const d=e.data;if(d.err)end({err:d.err,got});else if(d.done)end({got});else got[d.i]=d.got};
 w.onerror=e=>end({err:'Lỗi: '+e.message,got});
 w.postMessage({js,fn:p.method,tests:p.tests})})}
async function grade(p,code){
 const r=await runTests(p,code);
 const rows=p.tests.map((t,i)=>({ok:r.got[i]!==undefined&&String(r.got[i]).trim()===String(t[1]).trim(),exp:t[1],got:r.got[i]}));
 return{rows,score:rows.filter(x=>x.ok).length*PTS,err:r.err};
}

// ---------- Đăng nhập / phân quyền ----------
$('#role').onchange=e=>$('#pwBox').classList.toggle('hide',e.target.value!=='gv');
$('#loginBtn').onclick=()=>{
 const r=$('#role').value;
 if(r==='gv'&&$('#pw').value!==GV_PASS){$('#lerr').textContent='Sai mật khẩu.';return}
 sessionStorage.setItem('j27_role',r);enter();
};
$('#logout').onclick=()=>{sessionStorage.removeItem('j27_role');location.reload()};
function enter(){
 const r=sessionStorage.getItem('j27_role');if(!r)return;
 $('#login').classList.add('hide');$('#app').classList.remove('hide');
 $('#who').innerHTML='Đang đăng nhập: <b>'+(r==='gv'?'Giáo viên':'Sinh viên')+'</b>';
 r==='gv'?gvHome():svHome();
}
enter();

// ---------- GIÁO VIÊN ----------
function gvHome(tab){
 const tabs=[['Tạo bài tập',gvCreate],['Tạo đề (Kiểm tra / Thi)',gvExam],['Bảng điểm',gvScores]];
 $('#body').innerHTML='<div class="tabs">'+tabs.map((t,i)=>'<button class="btn'+(i===(tab||0)?' on':'')+'" data-i="'+i+'">'+t[0]+'</button>').join('')+'</div><div id="tab"></div>';
 document.querySelectorAll('.tabs .btn').forEach(b=>b.onclick=()=>gvHome(+b.dataset.i));
 tabs[tab||0][1]();
}
function gvCreate(){
 let t='<div class="sec"><h3>Thêm bài tập mới</h3><label>Tên bài</label><input id="pt">'
 +'<div class="row"><div><label>Mức độ</label><select id="pl">'+LV.map((l,i)=>'<option value="'+i+'">'+l+'</option>').join('')+'</select></div><div><label>Tên phương thức cần viết</label><input id="pm" placeholder="vd: tong"></div></div>'
 +'<label>Đề bài</label><textarea id="pd" rows="3"></textarea><label>Bộ test (tham số cách nhau dấu phẩy, ví dụ: 3, 4 hoặc [1,2,3] hoặc "abc") - mỗi test đúng được '+PTS+' điểm</label>';
 for(let i=0;i<5;i++)t+='<div class="row" style="margin:4px 0"><input class="ti" placeholder="Đầu vào test '+(i+1)+'"><input class="to" placeholder="Đầu ra mong đợi"></div>';
 t+='<p><button class="btn" id="padd">Lưu bài tập</button> <span id="pmsg"></span></p></div><h3>Danh sách bài tập</h3>'
 +'<table><tr><th>Mức</th><th>Tên bài</th><th>Phương thức</th><th>Số test</th><th></th></tr>'
 +problems.map(p=>'<tr><td>'+LV[p.level]+'</td><td>'+esc(p.title)+'</td><td>'+esc(p.method)+'</td><td>'+p.tests.length+'</td><td><button class="btn sm red" data-d="'+p.id+'">Xóa</button></td></tr>').join('')+'</table>';
 $('#tab').innerHTML=t;
 $('#padd').onclick=()=>{
  const ti=[...document.querySelectorAll('.ti')],to=[...document.querySelectorAll('.to')];
  const tests=ti.map((x,i)=>[x.value.trim(),to[i].value.trim()]).filter(x=>x[0]!==''||x[1]!=='');
  if(!$('#pt').value.trim()||!$('#pm').value.trim()||!tests.length){$('#pmsg').innerHTML='<span class="bad">Cần nhập tên bài, tên phương thức và ít nhất 1 test.</span>';return}
  problems.push({id:Date.now(),title:$('#pt').value.trim(),level:+$('#pl').value,method:$('#pm').value.trim(),desc:$('#pd').value.trim(),tests});
  save('j27_problems',problems);gvCreate();
 };
 document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(confirm('Xóa bài tập này?')){problems=problems.filter(p=>p.id!==+b.dataset.d);save('j27_problems',problems);gvCreate()}});
}
function gvExam(){
 const ex=exams(),box=(k,id)=>'<label class="pick"><input type="checkbox" name="'+k+'" value="'+id+'"'+(ex[k].includes(id)?' checked':'')+'><span>';
 const list=k=>problems.map(p=>box(k,p.id)+'<b>['+LV[p.level]+']</b> '+esc(p.title)+'</span></label>').join('');
 $('#tab').innerHTML='<div class="row"><div class="sec"><h3>Đề Kiểm tra</h3><p>Sinh viên chọn 1 bài trong danh sách này.</p>'+list('kiemtra')+'</div>'
 +'<div class="sec"><h3>Đề Thi</h3><p>Chọn ít nhất 2 bài. Sinh viên chọn 2 đến 3 bài.</p>'+list('thi')+'</div></div>'
 +'<p><button class="btn acc" id="giao">Giao đề cho sinh viên</button> <span id="gmsg"></span></p>';
 $('#giao').onclick=()=>{
  const get=k=>[...document.querySelectorAll('[name='+k+']:checked')].map(x=>+x.value);
  const e={kiemtra:get('kiemtra'),thi:get('thi')};
  if(!e.kiemtra.length||e.thi.length<2){$('#gmsg').innerHTML='<span class="bad">Kiểm tra cần ít nhất 1 bài, Thi cần ít nhất 2 bài.</span>';return}
  save('j27_exams',e);$('#gmsg').innerHTML='<span class="ok">Đã giao đề.</span>';
 };
}
function gvScores(){
 const r=load('j27_results',[]);
 $('#tab').innerHTML='<table><tr><th>Thời gian</th><th>Họ tên</th><th>MSSV</th><th>Phần</th><th>Bài làm</th><th>Điểm (thang 10)</th></tr>'
 +(r.length?r.map(x=>'<tr><td>'+esc(x.time)+'</td><td>'+esc(x.name)+'</td><td>'+esc(x.mssv)+'</td><td>'+esc(x.part)+'</td><td>'+esc(x.items)+'</td><td><b>'+x.total+'</b></td></tr>').join(''):'<tr><td colspan="6">Chưa có bài nộp.</td></tr>')
 +'</table><p><button class="btn red" id="clr">Xóa bảng điểm</button></p>';
 $('#clr').onclick=()=>{if(confirm('Xóa toàn bộ bảng điểm?')){save('j27_results',[]);gvScores()}};
}

// ---------- SINH VIÊN ----------
function svHome(){
 $('#body').innerHTML='<div class="sec"><h3>Thông tin sinh viên</h3><div class="row"><div><label>Họ tên</label><input id="sn"></div><div><label>Mã sinh viên</label><input id="sm"></div></div>'
 +'<label>Chọn phần</label><select id="sp"><option value="kiemtra">Kiểm tra (chọn 1 bài)</option><option value="thi">Thi (chọn 2 đến 3 bài)</option></select>'
 +'<p><button class="btn" id="sgo">Xem danh sách bài</button> <span id="smsg" class="bad"></span></p></div><div id="sbody"></div>';
 $('#sgo').onclick=()=>{
  const name=$('#sn').value.trim(),mssv=$('#sm').value.trim(),part=$('#sp').value;
  if(!name||!mssv){$('#smsg').textContent='Hãy nhập họ tên và mã sinh viên.';return}
  $('#smsg').textContent='';svList(name,mssv,part);
 };
}
function svList(name,mssv,part){
 const ids=exams()[part].filter(byId);
 if(!ids.length){$('#sbody').innerHTML='<div class="note">Giáo viên chưa giao đề cho phần này.</div>';return}
 const one=part==='kiemtra';
 $('#sbody').innerHTML='<div class="sec"><h3>Danh sách bài '+(one?'Kiểm tra: chọn 1 bài':'Thi: chọn 2 đến 3 bài')+'</h3>'
 +ids.map(id=>{const p=byId(id);return'<label class="pick"><input type="'+(one?'radio':'checkbox')+'" name="sel" value="'+id+'"><span><b>['+LV[p.level]+'] '+esc(p.title)+'</b><br>'+esc(p.desc)+'</span></label>'}).join('')
 +'<p><button class="btn acc" id="bd">Bắt đầu làm bài</button> <span id="bmsg" class="bad"></span></p></div><div id="work"></div>';
 $('#bd').onclick=()=>{
  const sel=[...document.querySelectorAll('[name=sel]:checked')].map(x=>+x.value);
  if(one?sel.length!==1:(sel.length<2||sel.length>3)){$('#bmsg').textContent=one?'Hãy chọn đúng 1 bài.':'Hãy chọn 2 đến 3 bài.';return}
  $('#bmsg').textContent='';svWork(name,mssv,part,sel);
 };
}
function svWork(name,mssv,part,sel){
 $('#work').innerHTML='<div class="note">Chỉ viết phương thức (và các phương thức phụ) bằng Java. Hệ thống dịch và chạy trên trình duyệt. Khi chia số nguyên nên viết (int)(a / b).</div>'
 +sel.map(id=>{const p=byId(id);return'<div class="sec"><h3>'+esc(p.title)+' ['+LV[p.level]+']</h3><p>'+esc(p.desc)+'</p><textarea rows="10" data-id="'+id+'" placeholder="static ... '+esc(p.method)+'(...) {\n}"></textarea><div id="r'+id+'"></div></div>'}).join('')
 +'<p><button class="btn" id="nop">Nộp bài</button> <span id="nmsg"></span></p><div id="tot"></div>';
 $('#nop').onclick=async()=>{
  $('#nop').disabled=true;$('#nmsg').textContent='Đang chấm...';
  let sum=0,items=[];
  for(const id of sel){
   const p=byId(id),code=document.querySelector('textarea[data-id="'+id+'"]').value;
   const g=await grade(p,code);sum+=g.score;items.push(p.title+': '+g.score);
   $('#r'+id).innerHTML=(g.err?'<p class="bad">'+esc(g.err)+'</p>':'')
    +'<table><tr><th>Test</th><th>Mong đợi</th><th>Kết quả</th><th>Điểm</th></tr>'
    +g.rows.map((x,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(x.exp)+'</td><td>'+esc(x.got===undefined?'-':x.got)+'</td><td class="'+(x.ok?'ok':'bad')+'">'+(x.ok?'+'+PTS:'0')+'</td></tr>').join('')+'</table><p><b>Điểm bài: '+g.score+'/'+g.rows.length*PTS+'</b></p>';
  }
  const total=Math.round(sum/sel.length*10)/10;
  const res=load('j27_results',[]);
  res.push({time:new Date().toLocaleString('vi-VN'),name,mssv,part:part==='thi'?'Thi':'Kiểm tra',items:items.join('; '),total});
  save('j27_results',res);
  $('#nmsg').textContent='';
  $('#tot').innerHTML='<div class="hero"><h2 style="margin:0">Điểm '+(part==='thi'?'thi (trung bình các bài)':'kiểm tra')+': '+total+'/10</h2>'+esc(name)+' - '+esc(mssv)+'</div>';
 };
}
