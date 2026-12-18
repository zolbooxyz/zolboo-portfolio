/* RISK LAB дасгалууд. Гадны сангүй. Хариулт тухайн төхөөрөмж дээр л хадгалагдана. */
(function(){
const mem={};
const store={get(k,d){try{const v=localStorage.getItem('risklab:'+k);return v?JSON.parse(v):(k in mem?mem[k]:d)}catch(e){return k in mem?mem[k]:d}},
 set(k,v){mem[k]=v;try{localStorage.setItem('risklab:'+k,JSON.stringify(v))}catch(e){}},
 clear(p){for(const k in mem)if(k.startsWith(p))delete mem[k];try{Object.keys(localStorage).filter(k=>k.startsWith('risklab:'+p)).forEach(k=>localStorage.removeItem(k))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pScore=x=>x<=10?1:x<=30?2:x<=50?3:x<=70?4:5;
const iScore=d=>d<=1?1:d<=2?2:d<=4?3:d<=7?4:5;
const band=s=>s>=15?['hi','Өндөр','яаралтай төлөвлөж, шатлан мэдээлнэ']:s>=8?['mid','Дунд','арга хэмжээ төлөвлөнө']:['lo','Бага','хянана'];
const num=x=>String(Math.round(x*100)/100);
const $=(el,s)=>el.querySelector(s), $$=(el,s)=>[...el.querySelectorAll(s)];

function matrixHTML(sel,marks){let h='<div class="mx">';
 for(let p=5;p>0;p--){h+=`<span class="ax">${p}</span>`;for(let i=1;i<6;i++){const m=(marks||[]).filter(x=>x.p===p&&x.i===i).map(x=>x.t).join(' ');
  h+=`<button type="button" class="c ${band(p*i)[0]}${sel&&sel[0]===p&&sel[1]===i?' on':''}" data-p="${p}" data-i="${i}" aria-label="P ${p}, I ${i}, оноо ${p*i}">${p*i}${m?`<i>${esc(m)}</i>`:''}</button>`}}
 h+='<span></span>';for(let i=1;i<6;i++)h+=`<span class="ax">${i}</span>`;return h+'</div>'}

const W={};
/* 1. Эхний шийдвэр */
const VOTE=[['A','Хүлээнэ','Хоцролт батлагдсаны дараа шийднэ.','Зардал гарахгүй. Харин хоцорвол хариу арга хэмжээ авах хугацаа үлдэхгүй.'],
 ['B','Нөөц хувилбар','Өнөөдөр нэмэлт зардал гаргаж бэлтгэнэ.','Хоцролтын нөлөө багасна. Харин хоцрохгүй бол зардал хэрэггүй болж магадгүй.'],
 ['C','Хуваарь өөрчилнө','Өөр ажлыг түрүүлж гүйцэтгэнэ.','Хугацаа хожиж болно. Харин түрүүлэх боломжтой, хамааралгүй ажил байх ёстой.']];
W.vote=(el,ns)=>{const k=ns+'vote';const draw=()=>{const s=store.get(k,{});
 el.innerHTML=`<p>Угсралт 5 хоногийн дараа эхэлнэ. Нарны хавтан нийлүүлэгч хоцорч магадгүй. Та төслийн менежер бол яах вэ?</p>`+
 VOTE.map(v=>`<button type="button" class="opt" data-v="${v[0]}" aria-pressed="${s.v===v[0]}"><b>${v[0]}</b><span><strong>${v[1]}</strong><small>${v[2]}</small></span></button>`).join('')+
 `<label class="fld"><span>Шалтгаанаа нэг өгүүлбэрээр</span><input type="text" maxlength="200" value="${esc(s.r)}"></label>`+
 (s.v?`<div class="fb">${VOTE.find(v=>v[0]===s.v)[3]} Ганц зөв хариулт байхгүй: магадлал, нөлөөлөл, зардал, нөөц хугацаагаа мэдэж байж шийднэ.</div>`:'');
 $$(el,'.opt').forEach(b=>b.onclick=()=>{store.set(k,{...store.get(k,{}),v:b.dataset.v});draw()});
 $(el,'input').oninput=e=>store.set(k,{...store.get(k,{}),r:e.target.value})};draw()};

/* Үнэн/худал төрлийн асуултууд */
function quiz(el,k,qs,labels){const draw=()=>{const a=store.get(k,{});const n=Object.keys(a).length;const ok=qs.filter((q,i)=>a[i]===q[1]).length;
 el.innerHTML=qs.map((q,i)=>{const d=i in a;return `<div class="q"><span>${q[0]}</span><span class="yn">${labels.map((l,j)=>`<button type="button" data-q="${i}" data-a="${j}" ${d?'disabled':''} aria-pressed="${d&&a[i]===j}">${l}</button>`).join('')}</span>${d?`<span class="ex fb ${a[i]===q[1]?'ok':'no'}" style="margin:0"><b>${a[i]===q[1]?'Зөв.':'Буруу. Хариу: '+labels[q[1]]+'.'}</b> ${q[2]}</span>`:''}</div>`}).join('')+
 (n?`<div class="end" style="display:flex;gap:1em;align-items:center">${n===qs.length?`<b>${ok} / ${qs.length} зөв</b>`:''}<button type="button" class="btn alt" data-r>Дахин хийх</button></div>`:'');
 $$(el,'[data-q]').forEach(b=>b.onclick=()=>{store.set(k,{...store.get(k,{}),[b.dataset.q]:+b.dataset.a});draw()});
 const r=$(el,'[data-r]');if(r)r.onclick=()=>{store.set(k,{});draw()}};draw()}
W.sort=(el,ns)=>quiz(el,ns+'sort',[
 ['Валютын ханш өсөж магадгүй.',0,'Хараахан болоогүй, болзошгүй үйл явдал.'],
 ['Нарны хавтангийн тээвэр 10 хоногоор хоцрох нь батлагдсан.',1,'Аль хэдийн бий болсон тул шийдвэрлэж, хуваариа шинэчилнэ.'],
 ['Нийлүүлэгч инвертерийг эрт нийлүүлэх боломжтой.',0,'Эерэг эрсдэл буюу боломж. Магадлал, үр ашгийг нь нэмэгдүүлнэ.']],['Эрсдэл','Асуудал']);
W.quiz=(el,ns)=>quiz(el,ns+'quiz',[
 ['Эрсдэл нь зөвхөн сөрөг үйл явдал байдаг.',1,'Эерэг эрсдэл буюу боломж бас бий.'],
 ['P = 4, I = 5 бол эрсдэлийн оноо 20.',0,'4 × 5 = 20, өндөр түвшин.'],
 ['Эрсдэл бодитоор тохиолдсон ч зөвхөн эрсдэлийн бүртгэлд үлдээнэ.',1,'Асуудлын бүртгэлд шилжүүлж арга хэмжээ авна. Холбогдох эрсдэлийг үргэлжлүүлэн хянана.'],
 ['Хариу арга хэмжээ хэрэгжүүлсний дараа эрсдэлийг дахин үнэлнэ.',0,'Үлдэгдэл болон хоёрдогч эрсдэлийг үнэлнэ.']],['Үнэн','Худал']);

/* 3. Матриц */
W.matrix=(el,ns,o={})=>{let pc=60,d=6,sel=[4,4],byCell=false;
 el.innerHTML=`<div class="two"><div><div class="axl">Магадлал P ↑</div><div data-m></div><div class="axl" style="padding-left:1.8em">Нөлөөлөл I →</div></div>
 <div><label class="fld"><span>Магадлал <output data-po></output></span><input type="range" min="0" max="100" step="5" value="60" data-p></label>
 <label class="fld"><span>Хугацааны нөлөө <output data-do></output></span><input type="range" min="0" max="15" value="6" data-d></label>
 <div data-out aria-live="polite"></div></div></div>`;
 const draw=()=>{const s=sel[0]*sel[1],b=band(s);$(el,'[data-m]').innerHTML=matrixHTML(sel);
  $(el,'[data-po]').textContent=byCell?'P = '+sel[0]:pc+'% → P = '+sel[0];$(el,'[data-do]').textContent=byCell?'I = '+sel[1]:d+' хоног → I = '+sel[1];
  $(el,'[data-out]').innerHTML=`<div class="big">${sel[0]} × ${sel[1]} = ${s}</div><p style="margin-top:.4em"><span class="tag ${b[0]}">${b[1]}</span> ${b[2]}</p>`;
  $$(el,'.c').forEach(c=>c.onclick=()=>{sel=[+c.dataset.p,+c.dataset.i];byCell=true;draw()})};
 const ch=()=>{pc=+$(el,'[data-p]').value;d=+$(el,'[data-d]').value;sel=[pScore(pc),iScore(d)];byCell=false;draw()};
 $(el,'[data-p]').oninput=ch;$(el,'[data-d]').oninput=ch;draw()};

/* 4. EMV */
W.emv=(el,ns)=>{const v={p:20,x:40,c:3,y:10};let open=false;
 const F=[['p','Даац хүрэлцэхгүй байх магадлал','%',0,100,5],['x','Угсралтын үед мэдвэл алдах','сая ₮',0,80,5],['c','Урьдчилсан шалгалтын зардал','сая ₮',0,10,.5],['y','Эрт мэдвэл алдах','сая ₮',0,40,5]];
 el.innerHTML=`<div class="two"><div>${F.map(f=>`<label class="fld"><span>${f[1]} <output data-o="${f[0]}"></output></span><input type="range" data-k="${f[0]}" min="${f[3]}" max="${f[4]}" step="${f[5]}" value="${v[f[0]]}" disabled></label>`).join('')}</div>
 <div><div class="ab"><div><b>A. Шалгуулахгүй</b><div class="big" data-a></div><small data-af></small></div><div><b>B. Шалгуулна</b><div class="big" data-b></div><small data-bf></small></div></div>
 <div data-g></div><div class="fb" data-v aria-live="polite" hidden></div></div></div>`;
 const g=$(el,'[data-g]');
 g.innerHTML=`<div style="display:flex;gap:.6em;align-items:end;flex-wrap:wrap"><label style="flex:1 1 5em">A, сая ₮<input type="number" step="any" data-ga></label><label style="flex:1 1 5em">B, сая ₮<input type="number" step="any" data-gb></label><button type="button" class="btn" data-chk>Хариу үзэх</button></div>`;
 const draw=()=>{F.forEach(f=>{$(el,`[data-o=${f[0]}]`).textContent=num(v[f[0]])+(f[2]==='%'?'%':' '+f[2])});
  if(!open){$(el,'[data-a]').textContent='?';$(el,'[data-b]').textContent='?';$(el,'[data-af]').textContent='магадлал × алдагдал';$(el,'[data-bf]').textContent='зардал + магадлал × алдагдал';return}
  const a=v.p*v.x/100,b=v.c+v.p*v.y/100,d=a-b;
  $(el,'[data-a]').textContent=num(a)+' сая ₮';$(el,'[data-b]').textContent=num(b)+' сая ₮';
  $(el,'[data-af]').textContent=`${v.p}% × ${num(v.x)} сая`;$(el,'[data-bf]').textContent=`${num(v.c)} + ${v.p}% × ${num(v.y)} сая`;
  const t=$(el,'[data-v]');t.hidden=false;t.innerHTML=(W._g||'')+(Math.abs(d)<1e-9?'Хоёр хувилбар тэнцүү.':`<b>${d>0?'B':'A'} хувилбар ${num(Math.abs(d))} сая ₮-өөр бага.</b>`)+' Энэ бол дундаж хүлээлт, баталгаатай хэмнэлт биш.'};
 $(el,'[data-chk]').onclick=()=>{const ga=$(el,'[data-ga]').value,gb=$(el,'[data-gb]').value;
  W._g=ga!==''&&gb!==''?(+ga===8&&+gb===5?'Таны тооцоо зөв. ':'Таны тооцоо зөрсөн, томьёог дээрээс харна уу. '):'';
  open=true;g.innerHTML='<p>Одоо гулсуураар тоог өөрчилж, шийдвэр хэзээ эргэхийг хараарай.</p>';$$(el,'input[type=range]').forEach(i=>i.disabled=false);draw();W._g=''};
 $$(el,'input[type=range]').forEach(i=>i.oninput=()=>{v[i.dataset.k]=+i.value;draw()});draw()};

/* 5. Эрсдэлийн бүртгэл */
const TEAMS={A:['Нийлүүлэлт',[{e:'Хавтан, инвертер гааль дээр саатах',p:60,d:6,g:1},{e:'Валютын ханш өсөх'},{e:''}]],
 B:['Техник ба чанар',[{e:'Инвертерийн туршилт амжилтгүй болох',p:40,d:8,g:1},{e:'Дээврийн даац хүрэлцэхгүй байх'},{e:''}]],
 C:['Хүний нөөц ба боломж',[{e:'Цахилгааны инженер эзгүйрэх',p:20,d:4,g:1},{e:'Тоног төхөөрөмж эрт нийлүүлэгдэх',p:40,d:3,o:1,g:1},{e:''}]]};
const ST={t:['Зайлсхийх','Бууруулах','Шилжүүлэх','Хүлээн зөвшөөрөх','Шатлан мэдээлэх'],o:['Ашиглах','Нэмэгдүүлэх','Хуваалцах','Хүлээн зөвшөөрөх','Шатлан мэдээлэх']};
const PO=[['1','≤10%'],['2','>10–30%'],['3','>30–50%'],['4','>50–70%'],['5','>70%']],IO=[['1','0–1 хоног'],['2','2 хоног'],['3','3–4 хоног'],['4','5–7 хоног'],['5','8+ хоног / аюулгүй байдал']];
const sel=(k,opts,v,ph)=>`<select data-f="${k}"><option value="">${ph}</option>${opts.map(o=>{const [a,b]=Array.isArray(o)?[o[0],o[0]+': '+o[1]]:[o,o];return `<option value="${a}"${String(v)===a?' selected':''}>${b}</option>`}).join('')}</select>`;
const fresh=t=>TEAMS[t][1].map(r=>({e:r.e,o:r.o||0}));
W.sprint=(el,ns,o={})=>{const tk=ns+'team';const draw=()=>{const t=store.get(tk,'');
 el.innerHTML=`<p>Багаа сонгоно уу. Чиглэлийнхээ 3 эрсдэлийг үнэлж, хамгийн чухлыг нь сонгоно.</p><div class="two" style="gap:.5em;margin-bottom:.9em">${Object.keys(TEAMS).map(x=>`<button type="button" class="opt" style="margin:0" data-t="${x}" aria-pressed="${t===x}"><b>${x}</b><span><strong>${TEAMS[x][0]}</strong></span></button>`).join('')}</div><div data-b></div>`;
 $$(el,'[data-t]').forEach(b=>b.onclick=()=>{store.set(tk,b.dataset.t);draw()});if(t)body(t)};
 const body=t=>{const k=ns+'reg'+t,s=store.get(k,{rows:fresh(t),top:-1});const save=()=>{store.set(k,s);out()};const b=$(el,'[data-b]');
  b.innerHTML=s.rows.map((r,n)=>{const G=TEAMS[t][1][n];return `<div class="risk" data-n="${n}"><h3><span>Эрсдэл ${n+1}${r.o?' (боломж)':''}</span><span class="tag" data-s></span></h3>
   ${G.g?`<p>Өгөгдөл: магадлал <b>${G.p}%</b>, нөлөө <b>${G.d} хоног</b></p>`:''}
   <label class="fld"><span>Шалтгаан</span><input type="text" maxlength="160" data-f="c" value="${esc(r.c)}"></label>
   <label class="fld"><span>Үйл явдал</span><input type="text" maxlength="160" data-f="e" value="${esc(r.e)}"></label>
   <label class="fld"><span>Үр дагавар</span><input type="text" maxlength="160" data-f="u" value="${esc(r.u)}"></label>
   <div class="g"><label class="fld"><span>Магадлал P</span>${sel('p',PO,r.p,'Сонгох')}</label><label class="fld"><span>Нөлөөлөл I</span>${sel('i',IO,r.i,'Сонгох')}</label></div>
   ${G.g?'<div data-c aria-live="polite"></div>':''}
   ${G.g?'':`<label class="fld" style="font-weight:500"><input type="checkbox" data-op ${r.o?'checked':''}> Энэ нь боломж (эерэг эрсдэл)</label>`}</div>`}).join('')+
  `<div class="axl">Магадлал P ↑</div><div data-m></div><div class="axl" style="padding-left:1.8em">Нөлөөлөл I →</div>
   <div class="risk" style="margin-top:1em"><h3>Тэргүүлэх эрсдэл ба шийдвэр</h3><label class="fld"><span>Аль эрсдэл вэ?</span><select data-top></select></label>
   <label class="fld"><span>Стратеги</span><select data-st></select></label>
   <label class="fld"><span>Тодорхой арга хэмжээ</span><textarea data-x="act" maxlength="300">${esc(s.act)}</textarea></label>
   <div class="g"><label class="fld"><span>Эзэн</span><input type="text" maxlength="80" data-x="own" value="${esc(s.own)}"></label><label class="fld"><span>Эхлэх дохио</span><input type="text" maxlength="120" data-x="sig" value="${esc(s.sig)}"></label></div></div>`;
  const strat=()=>{const l=ST[s.rows[s.top]&&s.rows[s.top].o?'o':'t'];if(s.st&&!l.includes(s.st))s.st='';$(b,'[data-st]').innerHTML='<option value="">Сонгох</option>'+l.map(x=>`<option${x===s.st?' selected':''}>${x}</option>`).join('')};
  const out=()=>{const marks=[];s.rows.forEach((r,n)=>{const c=$(b,`[data-n="${n}"]`),q=$(c,'[data-s]');const v=r.p&&r.i?r.p*r.i:0;q.className='tag '+(v?band(v)[0]:'');q.textContent=v?`${v} ${band(v)[1]}`:'P × I';if(v)marks.push({p:+r.p,i:+r.i,t:'R'+(n+1)});
    const f=$(c,'[data-c]');if(f){const G=TEAMS[t][1][n];if(v){const P=pScore(G.p),I=iScore(G.d),ok=+r.p===P&&+r.i===I;f.innerHTML=`<div class="fb ${ok?'ok':'no'}" style="margin-top:0">${ok?`Зөв: ${G.p}% нь P ${P}, ${G.d} хоног нь I ${I}.`:'Өгөгдлөө шалгуурын хязгаартай дахин тулгаарай.'}</div>`}else f.innerHTML=''}});
   $(b,'[data-m]').innerHTML=matrixHTML(null,marks);$$(b,'.mx .c').forEach(c=>{c.tabIndex=-1;c.style.cursor='default'});
   $(b,'[data-top]').innerHTML='<option value="-1">Сонгох</option>'+s.rows.map((r,n)=>`<option value="${n}"${s.top===n?' selected':''}>R${n+1}: ${esc(r.e||'нэргүй')}${r.p&&r.i?' ('+r.p*r.i+')':''}</option>`).join('')};
  $$(b,'[data-n]').forEach(c=>{const r=s.rows[+c.dataset.n];$$(c,'[data-f]').forEach(i=>i.oninput=()=>{r[i.dataset.f]=i.value;save()});const op=$(c,'[data-op]');if(op)op.onchange=()=>{r.o=op.checked?1:0;strat();save()}});
  $(b,'[data-top]').onchange=e=>{s.top=+e.target.value;strat();save()};$(b,'[data-st]').onchange=e=>{s.st=e.target.value;save()};
  $$(b,'[data-x]').forEach(i=>i.oninput=()=>{s[i.dataset.x]=i.value;store.set(k,s)});strat();out()};draw()};

/* 6. Шинэ мэдээ */
const MONEY=15,DAYS=5,NEWS=[['A','Нөөц нийлүүлэгч',6,4],['B','Хүлээх',0,10],['C','Ажлын дараалал өөрчлөх',2,7]];
W.news=(el,ns,o={})=>{const k=ns+'news';let live='';const draw=()=>{const s=o.stage?{v:live}:store.get(k,{});const n=NEWS.find(x=>x[0]===s.v);
 const res=n?(()=>{const m=MONEY-n[2],d=DAYS-n[3];return `<div class="fb ${d<0?'no':'ok'}"><b>Үлдэх нөөц: ${MONEY} − ${n[2]} = ${m} сая ₮; ${DAYS} − ${n[3]} = ${d<0?'−'+(-d):d} хоног.</b> ${d<0?`Хугацааны нөөцөөс ${-d} хоног хэтэрлээ.`:'Хоёр хязгаарт хоёуланд нь багтлаа. Тоног төхөөрөмжийн нийцэл, баталгааг шалгах шаардлагатай.'}</div>`})():'';
 el.innerHTML=(o.stage?'':`<p><b>Нарны хавтангийн нийлүүлэлт 10 хоногоор хоцрох нь батлагдлаа.</b> Эрсдэлийн нөөц ${MONEY} сая ₮, нөөц хугацаа ${DAYS} хоног. Хэтрэхгүй шийдвэр сонгоно уу.</p>`)+
 NEWS.map(x=>`<button type="button" class="opt" data-v="${x[0]}" aria-pressed="${s.v===x[0]}"><b>${x[0]}</b><span><strong>${x[1]}</strong><small>${x[2]} сая ₮ нэмэлт, ${x[3]} хоногийн нийт саатал</small></span></button>`).join('')+res+
 (o.stage?'':`<label class="fld" style="margin-top:1em"><span>Үндэслэл</span><textarea data-x="why" maxlength="300">${esc(s.why)}</textarea></label><label class="fld"><span>Шийдвэрээс үүсэх хоёрдогч эрсдэл</span><textarea data-x="sec" maxlength="300">${esc(s.sec)}</textarea></label>`);
 $$(el,'.opt').forEach(b=>b.onclick=()=>{if(o.stage)live=b.dataset.v;else store.set(k,{...store.get(k,{}),v:b.dataset.v});draw()});
 $$(el,'[data-x]').forEach(i=>i.oninput=()=>store.set(k,{...store.get(k,{}),[i.dataset.x]:i.value}))};draw()};

/* 7. Илтгэх хуудас */
function summary(ns){const t=store.get(ns+'team','');if(!t)return null;const s=store.get(ns+'reg'+t,null),n=store.get(ns+'news',{});const L=[`Баг ${t}: ${TEAMS[t][0]}`];
 if(s){s.rows.forEach((r,i)=>{if(r.e)L.push(`R${i+1}. ${[r.c,r.e,r.u].filter(Boolean).join(' → ')}${r.p&&r.i?` | ${r.p} × ${r.i} = ${r.p*r.i}`:''}`)});
  const r=s.rows[s.top];L.push(`Тэргүүлэх эрсдэл: ${r?r.e+(r.p&&r.i?` (${r.p*r.i} оноо)`:''):'сонгоогүй'}`,`Стратеги: ${s.st||'сонгоогүй'}`,`Арга хэмжээ: ${s.act||'бичээгүй'}`,`Эзэн: ${s.own||'бичээгүй'}`,`Дохио: ${s.sig||'бичээгүй'}`)}
 const x=NEWS.find(y=>y[0]===n.v);L.push(`10 хоногийн саатал дээр: ${x?x[0]+', '+x[1]:'сонгоогүй'}${n.why?'. '+n.why:''}`,`Хоёрдогч эрсдэл: ${n.sec||'бичээгүй'}`);return L}
W.pitch=(el,ns)=>{const L=summary(ns);el.innerHTML=L?`<p>45 секундэд энэ дарааллаар хэлнэ: тэргүүлэх эрсдэл, шийдвэр ба үндэслэл, эзэн ба дохио.</p><div class="risk">${L.map((l,i)=>`<p style="${i?'':'font-weight:750'}">${esc(l)}</p>`).join('')}</div><button type="button" class="btn" data-c>Хуулах</button> <span data-m role="status"></span>
 <p style="margin-top:1.2em"><b>Үнэлгээ, 10 оноо.</b> Томьёолол ба үнэлгээ 3, шийдвэрийн үндэслэл 3, эзэн ба дохио 2, үлдэгдэл ба хоёрдогч эрсдэл 2.</p>`:'<p>Эхлээд «Эрсдэлийн бүртгэл» дасгалд багаа сонгоно уу.</p>';
 const c=$(el,'[data-c]');if(c)c.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(L.join('\n'));ok=true}catch(e){const a=document.createElement('textarea');a.value=L.join('\n');document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(x){}a.remove()}$(el,'[data-m]').textContent=ok?'Хуулагдлаа.':'Хуулж чадсангүй. Текстийг гараар сонгоно уу.'}};

/* 9. Exit ticket */
W.exit=(el,ns)=>{const k=ns+'exit',s=store.get(k,{});el.innerHTML=`<p>Маргааш өөрийн төсөлд ямар нэг эрсдэлийг хэрхэн удирдах вэ?</p><label class="fld"><span>Эрсдэл</span><textarea data-x="r" maxlength="300">${esc(s.r)}</textarea></label><label class="fld"><span>Арга хэмжээ</span><textarea data-x="a" maxlength="300">${esc(s.a)}</textarea></label><p>Бичсэнээ дэлгэцээсээ уншиж, ангидаа хуваалцаарай.</p>`;
 $$(el,'[data-x]').forEach(i=>i.oninput=()=>{s[i.dataset.x]=i.value;store.set(k,s)})};

/* Хөтлөгчийн оноолт */
W.score=(el,ns)=>{const k=ns+'score',C=[['Томьёолол ба үнэлгээ',3],['Шийдвэрийн үндэслэл',3],['Эзэн ба эхлэх дохио',2],['Үлдэгдэл / хоёрдогч эрсдэл',2]],T=['A','B','C'];
 const draw=()=>{const s=store.get(k,{}),g=(t,i)=>s[t+i]||0,tot=T.map(t=>C.reduce((a,_,i)=>a+g(t,i),0)),mx=Math.max(...tot),lead=T.filter((_,j)=>tot[j]===mx);const best=lead.filter(t=>g(t,1)===Math.max(...lead.map(x=>g(x,1))));
 el.innerHTML=`<table class="sc"><tr><th>Шалгуур</th>${T.map(t=>`<th>Баг ${t}</th>`).join('')}</tr>${C.map((c,i)=>`<tr><td>${c[0]} <b>/${c[1]}</b></td>${T.map(t=>`<td><button type="button" data-c="${t}${i}" data-x="${c[1]}" aria-label="Баг ${t}, ${c[0]}: ${g(t,i)}, дарж нэмэх">${g(t,i)}</button></td>`).join('')}</tr>`).join('')}<tr><td><b>Нийт /10</b></td>${T.map((t,j)=>`<td><span class="big" style="font-size:1.7em;${mx&&best.includes(t)?'color:var(--teal)':''}">${tot[j]}</span></td>`).join('')}</tr></table>`;
 $$(el,'[data-c]').forEach(b=>b.onclick=()=>{const v=store.get(k,{}),q=b.dataset.c;v[q]=((v[q]||0)+1)%(+b.dataset.x+1);store.set(k,v);draw();$(el,`[data-c=${q}]`).focus()})};draw()};

window.RL={W,store,esc,pScore,iScore,band,matrixHTML,summary};
})();
