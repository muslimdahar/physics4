/* بحر الفيزياء — interactive labs (full screen) */
{
const NS='http://www.w3.org/2000/svg';
const $=(t,a={},h='')=>{const e=document.createElement(t);for(const k in a)e.setAttribute(k,a[k]);if(h)e.innerHTML=h;return e};
const S=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const fx=(v,d=2)=>(+v).toFixed(d);
const FT='font-family="Crimson Text,serif" font-style="italic"';

/* modal shell */
const lab=$('div',{class:'lab',role:'dialog','aria-modal':'true'});
lab.innerHTML='<header><span class="ic">🔬</span><div><b></b><small></small></div><button class="x" aria-label="إغلاق">✕</button></header><div class="lb"><div class="stage"></div><div class="panel"></div></div>';
document.body.append(lab);
const stage=lab.querySelector('.stage'),panel=lab.querySelector('.panel');
let stop=null;
function close(){lab.classList.remove('open');if(stop)stop();stop=null;stage.innerHTML='';panel.innerHTML='';if(document.body.classList.contains('labonly'))location.replace(location.pathname)}
lab.querySelector('.x').onclick=close;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lab.classList.contains('open'))close()});
function open(key){const L=LABS[key];if(!L)return;
  lab.querySelector('header b').textContent=L.t;lab.querySelector('header small').textContent=L.s;
  stage.innerHTML='';panel.innerHTML='';lab.classList.add('open');stop=L.init()||null}
document.addEventListener('click',e=>{const b=e.target.closest('.labbtn');if(b&&!b.closest('.th'))open(b.dataset.lab)});
/* deep link: index.html#lab=KEY opens that lab (used by the printed QR codes) */
const deep=()=>{const m=location.hash.match(/^#lab=(\w+)/);if(m)open(m[1])};addEventListener('hashchange',deep);setTimeout(deep,400);

/* panel helpers */
const card=(title,html='',cls='')=>{const c=$('div',{class:'card '+cls},(title?'<h4>'+title+'</h4>':'')+html);panel.append(c);return c};
const slider=(c,label,min,max,step,val,unit,cb)=>{
  const l=$('label',{},label+' <span class="v"></span>');const r=$('input',{type:'range',min,max,step,value:val});l.append(r);c.append(l);
  const v=l.querySelector('.v');v.textContent=val+(unit?' '+unit:'');const f=()=>{v.textContent=r.value+(unit?' '+unit:'');cb(+r.value)};r.oninput=f;
  return{set:x=>{r.value=x;f()},get:()=>+r.value,el:r,fire:f}};
const btns=(c,list)=>{const w=$('div',{class:'btns'});list.forEach(([t,f,cls])=>{const b=$('button',{type:'button',class:cls||''},t);b.onclick=()=>f(b);w.append(b)});c.append(w);return w};
const ro=(c,items)=>{const w=$('div',{class:'ro'});const o={};items.forEach(([k,t])=>{const d=$('div',{},t+'<b>–</b>');w.append(d);o[k]=d.querySelector('b')});c.append(w);return o};
const sum=html=>card('الخلاصة',html,'sum');
const svg=(vb)=>{const s=S('svg',{viewBox:vb});stage.append(s);return s};

const LABS={

/* ---------------- 1. radian ---------------- */
radian:{t:'مختبر الزاوية نصف القطرية',s:'متى تساوي الزاوية 1 rad؟ ولماذا الدائرة = 2π rad؟',init(){
  const s=svg('0 0 400 400');let th=57.3,R=120,wrap=false;
  s.innerHTML=`<circle id="c" cx="200" cy="200" fill="#08324d" stroke="#2a6f93" stroke-width="2"/>
  <path id="sec" fill="#2ad4c9" opacity=".25"/><path id="arc" fill="none" stroke="#2ad4c9" stroke-width="7" stroke-linecap="round"/>
  <line id="r1" x1="200" y1="200" stroke="#fff" stroke-width="3"/><line id="r2" x1="200" y1="200" stroke="#fff" stroke-width="3"/>
  <g id="ticks"></g><circle cx="200" cy="200" r="5" fill="#ecc987"/>
  <text id="lr" ${FT} font-size="20" fill="#fff">r</text><text id="lt" ${FT} font-size="18" fill="#ecc987" text-anchor="middle"></text>`;
  const q=id=>s.querySelector('#'+id);
  const P=(a,r=R)=>[200+r*Math.cos(a*Math.PI/180),200-r*Math.sin(a*Math.PI/180)];
  const c1=card('التحكم');const o=ro(card('القراءات'),[['d','الزاوية بالدرجات'],['r','الزاوية بالراديان'],['L','طول القوس L'],['k','L ÷ r']]);
  const A=slider(c1,'الزاوية θ',0,360,0.1,th,'°',v=>{th=v;draw()});
  slider(c1,'نصف القطر r',60,150,1,R,'px',v=>{R=v;draw()});
  btns(c1,[['القوس = نصف القطر',()=>A.set(57.3)],['نصف دائرة',()=>A.set(180)],['دائرة كاملة',()=>A.set(360)],['لفّي نصف القطر حول الدائرة',b=>{wrap=!wrap;b.classList.toggle('on',wrap);draw()},'alt']]);
  sum(`<p>عندما يصبح طول القوس مساوياً لنصف القطر تكون الزاوية <span class="f">1 rad ≈ 57.3°</span> مهما كان حجم الدائرة.</p><p>نصف القطر يلتفّ حول الدائرة <b>6 مرات وجزءاً</b> (<span class="f">2π ≈ 6.28</span>) لذلك <span class="f">360° = 2π rad</span>.</p>`);
  function draw(){
    q('c').setAttribute('r',R);const [x,y]=P(th);const big=th>180?1:0;
    if(th>=359.9){q('arc').setAttribute('d',`M${200+R} 200 A${R} ${R} 0 1 0 ${200-R} 200 A${R} ${R} 0 1 0 ${200+R} 200`);q('sec').setAttribute('d',`M${200+R} 200 A${R} ${R} 0 1 0 ${200-R} 200 A${R} ${R} 0 1 0 ${200+R} 200Z`)}
    else{q('arc').setAttribute('d',`M${200+R} 200 A${R} ${R} 0 ${big} 0 ${x} ${y}`);q('sec').setAttribute('d',`M200 200 L${200+R} 200 A${R} ${R} 0 ${big} 0 ${x} ${y}Z`)}
    q('r1').setAttribute('x2',200+R);q('r1').setAttribute('y2',200);q('r2').setAttribute('x2',x);q('r2').setAttribute('y2',y);
    q('lr').setAttribute('x',200+R/2-5);q('lr').setAttribute('y',222);
    const rad=th*Math.PI/180;const [tx,ty]=P(th/2,R+26);q('lt').setAttribute('x',Math.max(42,Math.min(358,tx)));q('lt').setAttribute('y',ty+6);q('lt').textContent=fx(rad,2)+' rad';
    const g=q('ticks');g.innerHTML='';
    if(wrap){for(let k=1;k<=6;k++){const a=k*57.2958;const [a1,b1]=P(a,R-12),[a2,b2]=P(a,R+12),[lx,ly]=P(a,R-30);
      g.append(S('line',{x1:a1,y1:b1,x2:a2,y2:b2,stroke:'#ecc987','stroke-width':3}));const t=S('text',{x:lx,y:ly+6,fill:'#ecc987','font-size':16,'text-anchor':'middle','font-family':'Inter'});t.textContent=k;g.append(t)}}
    o.d.textContent=fx(th,1)+'°';o.r.textContent=fx(rad,3)+' rad';o.L.textContent=fx(R/30*rad,2)+' cm';o.k.textContent=fx(rad,3)}
  A.fire();}},

/* ---------------- 2. measurement errors ---------------- */
errors:{t:'مختبر أخطاء القياس',s:'المسطرة أم المايكرومتر؟ وهل يفيد تكرار القياس؟',init(){
  const TRUE=1.327;let inst='ruler',reads=[],show=false;
  const s=svg('0 0 640 360');
  const c1=card('الجهاز والقياس');
  const ib=btns(c1,[['مسطرة (<bdi>1 mm</bdi>)',b=>setI('ruler',b),'on'],['مايكرومتر (<bdi>0.01 mm</bdi>)',b=>setI('micro',b)]]);
  btns(c1,[['قيسي مرة',()=>meas(1)],['10 قياسات',()=>meas(10)],['امسحي',()=>{reads=[];draw()},'alt'],['اكشفي القيمة الحقيقية',b=>{show=!show;b.classList.toggle('on',show);draw()},'alt']]);
  const o=ro(card('القراءات'),[['last','آخر قراءة'],['n','عدد القياسات'],['m','المتوسط الحسابي'],['e','الفرق عن الحقيقية']]);
  const lc=card('القراءات المسجلة','<div class="list"></div>');const list=lc.querySelector('.list');
  sum(`<p>بالمسطرة تبقى القراءات <span class="f">1.3 cm</span> تقريباً مهما كررتِ، لأن <b>خطأ الجهاز</b> سببه قراءته الصغرى، والتكرار لا يقلله.</p><p>بالمايكرومتر تختلف القراءات قليلاً بسبب <b>الأخطاء الشخصية العشوائية</b>، و<b>المتوسط الحسابي</b> لقراءات كثيرة يقترب من القيمة الحقيقية.</p>`);
  function setI(i,b){inst=i;reads=[];[...ib.children].forEach(x=>x.classList.toggle('on',x===b));draw()}
  const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
  function meas(n){const st=inst==='ruler'?0.1:0.001;for(let i=0;i<n;i++)reads.push(Math.round((TRUE+gauss()*0.012)/st)*st);draw()}
  function draw(){
    const st=inst==='ruler'?0.1:0.001,dp=inst==='ruler'?1:3,x0=1.20,x1=1.45,X=v=>60+(v-x0)/(x1-x0)*520;
    let h=`<text x="320" y="34" fill="#9fd8e0" font-size="15" text-anchor="middle" direction="rtl">منظر مكبَّر للتدريج (الأرقام بالسنتيمتر)</text>
    <rect x="${X(x0)-40}" y="90" width="${X(TRUE)-X(x0)+40}" height="70" rx="6" fill="#8aa4b5"/><rect x="${X(x0)-40}" y="90" width="${X(TRUE)-X(x0)+40}" height="16" rx="6" fill="#b8ccd8"/>
    <rect x="40" y="170" width="560" height="${inst==='ruler'?90:110}" rx="8" fill="${inst==='ruler'?'#f3e2b3':'#d7e3ea'}"/>`;
    if(inst==='ruler'){for(let v=1.2;v<=1.4501;v+=0.01){const big=Math.abs(v*10-Math.round(v*10))<1e-6;h+=`<line x1="${X(v)}" x2="${X(v)}" y1="170" y2="${big?215:192}" stroke="#3b2a12" stroke-width="${big?2.5:1}"/>`;if(big)h+=`<text x="${X(v)}" y="240" font-size="15" text-anchor="middle" fill="#3b2a12" font-family="Inter">${v.toFixed(1)}</text>`}
      h+=`<text x="320" y="292" fill="#ecc987" font-size="14" text-anchor="middle" direction="rtl">القراءة الصغرى للمسطرة ملمتر واحد (الخطوط الرفيعة للتوضيح فقط)</text>`}
    else{for(let v=1.2;v<=1.4501;v+=0.001){const k=Math.round(v*1000);const big=k%10===0,mid=k%5===0;h+=`<line x1="${X(v)}" x2="${X(v)}" y1="170" y2="${big?225:mid?205:190}" stroke="#0b2238" stroke-width="${big?2:.7}"/>`;if(big&&k%20===0)h+=`<text x="${X(v)}" y="252" font-size="13" text-anchor="middle" fill="#0b2238" font-family="Inter">${v.toFixed(2)}</text>`}
      h+=`<text x="320" y="306" fill="#ecc987" font-size="14" text-anchor="middle" direction="rtl">القراءة الصغرى للمايكرومتر جزء من مئة من الملمتر</text>`}
    if(reads.length){const r=reads[reads.length-1];h+=`<line x1="${X(r)}" x2="${X(r)}" y1="70" y2="170" stroke="#ff6b6b" stroke-width="3"/><text x="${X(r)}" y="64" fill="#ff6b6b" font-size="16" text-anchor="middle" font-family="Inter">${r.toFixed(dp)}</text>`}
    if(show)h+=`<line x1="${X(TRUE)}" x2="${X(TRUE)}" y1="80" y2="345" stroke="#2ad4c9" stroke-width="2" stroke-dasharray="6 5"/><text x="${X(TRUE)+6}" y="340" fill="#2ad4c9" font-size="14" font-family="Inter">1.327 cm</text>`;
    s.innerHTML=h;
    const m=reads.reduce((a,b)=>a+b,0)/(reads.length||1);
    o.last.textContent=reads.length?reads[reads.length-1].toFixed(dp)+' cm':'–';o.n.textContent=reads.length;
    o.m.textContent=reads.length?m.toFixed(4)+' cm':'–';o.e.textContent=reads.length?(show?Math.abs(m-TRUE).toFixed(4)+' cm':'؟'):'–';
    list.innerHTML=reads.slice(-40).map(r=>'<span>'+r.toFixed(dp)+'</span>').join('')}
  draw();}},

/* ---------------- 3. graph & slope ---------------- */
graph:{t:'مختبر الرسم البياني والميل',s:'سيارة بانطلاق ثابت: من الجدول إلى الخط إلى الميل',init(){
  let v=80,n=0,line=false,t1=0.5,t2=1;const T=[0.25,0.5,0.75,1,1.25];
  const s=svg('0 0 560 420');const X=t=>70+t/1.4*460,Y=d=>370-d/160*330;
  const c1=card('التحكم');const tb=$('div',{style:'font:500 14px Inter;direction:ltr;margin-bottom:8px;color:#cfe9ef'});c1.append(tb);
  slider(c1,'انطلاق السيارة v',40,120,10,v,'km/h',x=>{v=x;draw()});
  btns(c1,[['عيّني النقطة التالية',()=>{n=Math.min(5,n+1);draw()}],['ارسمي الخط',b=>{n=5;line=true;draw()}],['من جديد',()=>{n=0;line=false;draw()},'alt']]);
  const c2=card('النقطتان P₁ و P₂ على الخط');
  slider(c2,'t₁',0.1,1.3,0.05,t1,'h',x=>{t1=x;draw()});slider(c2,'t₂',0.1,1.3,0.05,t2,'h',x=>{t2=x;draw()});
  const o=ro(card('حساب الميل'),[['dd','Δd = d₂ − d₁'],['dt','Δt = t₂ − t₁'],['m','الميل = Δd ÷ Δt'],['v','انطلاق السيارة']]);
  sum(`<p>النقاط تقع على <b>خط مستقيم يمر بنقطة الأصل</b>، فالمسافة تتغير طردياً مع الزمن <span class="f">d = vt</span>.</p><p><b>ميل الخط = الانطلاق</b>، وهو ثابت أينما اخترتِ النقطتين P₁ و P₂ على الخط.</p>`);
  function draw(){
    tb.innerHTML='t (h): '+T.join(' | ')+'<br>d (km): '+T.map(t=>v*t).join(' | ');
    let h='';for(let t=0;t<=1.4001;t+=0.1)h+=`<line x1="${X(t)}" x2="${X(t)}" y1="40" y2="370" stroke="#12405e" stroke-width="1"/>`;
    for(let d=0;d<=160;d+=20)h+=`<line x1="70" x2="530" y1="${Y(d)}" y2="${Y(d)}" stroke="#12405e"/><text x="62" y="${Y(d)+5}" fill="#9fd8e0" font-size="13" text-anchor="end" font-family="Inter">${d}</text>`;
    for(let t=0.2;t<=1.4001;t+=0.2)h+=`<text x="${X(t)}" y="392" fill="#9fd8e0" font-size="13" text-anchor="middle" font-family="Inter">${t.toFixed(1)}</text>`;
    h+=`<path d="M70 370H540M70 370V30" stroke="#fff" stroke-width="2.5" fill="none"/><text x="540" y="412" fill="#fff" font-size="16" text-anchor="end" ${FT}>t (h)</text><text x="76" y="26" fill="#fff" font-size="16" ${FT}>d (km)</text>`;
    if(line){const tm=Math.min(1.4,160/v);h+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(tm)}" y2="${Y(v*tm)}" stroke="#2ad4c9" stroke-width="3.5"/>`;
      const a=Math.min(t1,t2),b=Math.max(t1,t2);h+=`<path d="M${X(a)} ${Y(v*a)}H${X(b)}V${Y(v*b)}" fill="none" stroke="#ecc987" stroke-width="2.5" stroke-dasharray="7 5"/>`;
      [[t1,'P₁'],[t2,'P₂']].forEach(([t,l])=>{h+=`<circle cx="${X(t)}" cy="${Y(v*t)}" r="8" fill="#ecc987"/><text x="${X(t)-12}" y="${Y(v*t)-12}" fill="#ecc987" font-size="17" ${FT}>${l}</text>`})}
    T.slice(0,n).forEach(t=>{h+=`<circle cx="${X(t)}" cy="${Y(v*t)}" r="6" fill="#fff"/>`;if(!line)h+=`<path d="M${X(t)} 370V${Y(v*t)}H70" stroke="#ff8fa3" stroke-dasharray="4 4" fill="none"/>`});
    s.innerHTML=h;
    if(line){const dd=v*(t2-t1),dt=t2-t1;o.dd.textContent=fx(dd,1)+' km';o.dt.textContent=fx(dt,2)+' h';o.m.textContent=Math.abs(dt)<1e-9?'—':fx(dd/dt,1);o.v.textContent=v+' km/h'}
    else{o.dd.textContent=o.dt.textContent=o.m.textContent='ارسمي الخط';o.v.textContent='؟'}}
  draw();}},

/* ---------------- 4. cylinder ---------------- */
cyl:{t:'مختبر حجم الأسطوانة',s:'V ∝ r²h — ما ثابت التناسب؟',init(){
  let r=14,h=10,prev=null;const s=svg('0 0 420 420');
  const c1=card('التحكم');
  const Rs=slider(c1,'نصف القطر r',1,14,1,r,'cm',x=>{prev=V();r=x;draw()});
  const Hs=slider(c1,'الارتفاع h',1,20,1,h,'cm',x=>{prev=V();h=x;draw()});
  btns(c1,[['ضاعفي r',()=>{if(r<=7)Rs.set(r*2)}],['ضاعفي h',()=>{if(h<=10)Hs.set(h*2)}],['مثال الكتاب 1',()=>{Rs.set(14);Hs.set(10)},'alt'],['مثال الكتاب 2',()=>{Rs.set(7);Hs.set(20)},'alt']]);
  const o=ro(card('القراءات'),[['V','الحجم V'],['rh','r² × h'],['k','k = V ÷ (r²h)'],['x','تغيّر الحجم']]);
  sum(`<p>الحجم يتغير طردياً مع <span class="f">r²</span> ومع <span class="f">h</span>: مضاعفة <span class="f">r</span> تضرب الحجم في <b>4</b>، ومضاعفة <span class="f">h</span> تضربه في <b>2</b>.</p><p>والنسبة <span class="f">V/(r²h)</span> تبقى دائماً <span class="f">22/7 ≈ 3.14 = π</span>، لذلك <span class="f">V = πr²h</span>.</p>`);
  function V(){return 22/7*r*r*h}
  function draw(){const R=r*10.5,H=h*15,cx=180,by=380,ty=by-H,ry=R*0.28;
    s.innerHTML=`<defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#0e7c8c"/><stop offset=".5" stop-color="#2ad4c9"/><stop offset="1" stop-color="#0b4f74"/></linearGradient></defs>
    <ellipse cx="${cx}" cy="${by}" rx="${R}" ry="${ry}" fill="#0b4f74"/><rect x="${cx-R}" y="${ty}" width="${2*R}" height="${H}" fill="url(#cg)" opacity=".9"/>
    <ellipse cx="${cx}" cy="${by}" rx="${R}" ry="${ry}" fill="none" stroke="#bff3ee" stroke-width="1.5" stroke-dasharray="5 4"/>
    <ellipse cx="${cx}" cy="${ty}" rx="${R}" ry="${ry}" fill="#8ee9e1" stroke="#bff3ee" stroke-width="2"/>
    <line x1="${cx}" y1="${ty}" x2="${cx+R}" y2="${ty}" stroke="#031827" stroke-width="2.5"/><text x="${cx+R/2}" y="${ty-8}" fill="#031827" font-weight="700" font-size="18" text-anchor="middle" ${FT}>r = ${r}</text>
    <line x1="${cx+R+18}" y1="${ty}" x2="${cx+R+18}" y2="${by}" stroke="#ecc987" stroke-width="2"/><text x="${cx+R+24}" y="${(ty+by)/2}" fill="#ecc987" font-size="18" ${FT}>h = ${h}</text>`;
    const v=V();o.V.textContent=fx(v,1)+' cm³';o.rh.textContent=r*r*h;o.k.textContent=fx(v/(r*r*h),4);o.x.textContent=prev?'× '+fx(v/prev,2):'–'}
  draw();}},

/* ---------------- 5. gas ---------------- */
gas:{t:'مختبر الغاز في الأسطوانة',s:'قانون شارل وقانون بويل ⇐ pV = nRT',init(){
  let T=300,p=100,mode='charles',raf=0;const s=svg('0 0 660 420');
  const c0=card('اختاري التجربة');
  const mb=btns(c0,[['شارل: ثبّتي الضغط',b=>setM('charles',b),'on'],['بويل: ثبّتي الحرارة',b=>setM('boyle',b)]]);
  const c1=card('التحكم');
  const Ts=slider(c1,'درجة الحرارة المطلقة T',150,600,10,T,'K',x=>{T=x;draw()});
  const Ps=slider(c1,'الضغط p',50,300,10,p,'kPa',x=>{p=x;draw()});
  const o=ro(card('القراءات (1 mol)'),[['V','الحجم V'],['pV','p × V'],['VT','V ÷ T'],['nR','pV ÷ T = nR']]);
  sum(`<p><b>شارل:</b> بثبوت الضغط، الحجم يتغير <b>طردياً</b> مع درجة الحرارة المطلقة (خط مستقيم يمر بنقطة الأصل).</p><p><b>بويل:</b> بثبوت درجة الحرارة، الحجم يتغير <b>عكسياً</b> مع الضغط (منحنٍ)، وحاصل <span class="f">pV</span> ثابت.</p><p>وفي الحالتين <span class="f">pV/T = nR = 8.314</span> ⇐ <span class="f">pV = nRT</span>.</p>`);
  function setM(m,b){mode=m;[...mb.children].forEach(x=>x.classList.toggle('on',x===b));Ts.el.disabled=m==='boyle';Ps.el.disabled=m==='charles';draw()}
  const Vf=()=>8.314*T/p;
  const parts=[...Array(36)].map(()=>({x:Math.random(),y:Math.random(),a:Math.random()*6.283}));
  function draw(){const V=Vf(),top=380-Math.min(V,100)*2.8;
    const GX=x=>300+x*330,GY=y=>380-y/100*330;let g='';
    for(let i=0;i<=10;i++)g+=`<line x1="${GX(i/10)}" x2="${GX(i/10)}" y1="50" y2="380" stroke="#0f3a56"/><line x1="300" x2="630" y1="${380-i*33}" y2="${380-i*33}" stroke="#0f3a56"/>`;
    let curve='',pt;
    if(mode==='charles'){for(let t=0;t<=600;t+=10){const v=8.314*t/p;if(v>100)break;curve+=(curve?'L':'M')+GX(t/600)+' '+GY(v)}pt=[GX(T/600),GY(Math.min(V,100))];
      g+=`<text x="630" y="404" fill="#fff" font-size="15" text-anchor="end" ${FT}>T (K) → 600</text>`}
    else{for(let q=20;q<=300;q+=2){const v=8.314*T/q;if(v>100)continue;curve+=(curve?'L':'M')+GX(q/300)+' '+GY(v)}pt=[GX(p/300),GY(Math.min(V,100))];
      g+=`<text x="630" y="404" fill="#fff" font-size="15" text-anchor="end" ${FT}>p (kPa) → 300</text>`}
    const flame=(T-150)/450;
    s.innerHTML=`${g}<path d="M300 380H635M300 380V40" stroke="#fff" stroke-width="2" fill="none"/><text x="306" y="36" fill="#fff" font-size="15" ${FT}>V (L) ↑ 100</text>
    <path d="${curve}" fill="none" stroke="${mode==='charles'?'#2ad4c9':'#ff8fa3'}" stroke-width="3"/><circle cx="${pt[0]}" cy="${pt[1]}" r="8" fill="#ecc987"/>
    <rect x="40" y="70" width="180" height="312" rx="6" fill="none" stroke="#9fc3d6" stroke-width="4"/>
    <rect x="44" y="${top}" width="172" height="${380-top}" fill="#0e7c8c" opacity="${0.15+0.5*flame}"/>
    <g id="pp"></g>
    <rect x="44" y="${top-16}" width="172" height="16" fill="#9fc3d6"/><rect x="122" y="${top-40}" width="16" height="24" fill="#9fc3d6"/>
    <rect x="${130-p/5}" y="${top-40-p/6}" width="${p/2.5}" height="${p/6}" rx="4" fill="#ecc987"/><text x="130" y="${top-46-p/6}" fill="#ecc987" font-size="14" text-anchor="middle" font-family="Inter">${p} kPa</text>
    <path d="M${130-20-flame*30} 410 Q130 ${392-flame*40} ${130+20+flame*30} 410Z" fill="#ff8a3d" opacity="${0.3+0.7*flame}"/>`;
    o.V.textContent=fx(V,1)+' L';o.pV.textContent=fx(p*V,0)+' J';o.VT.textContent=fx(V/T,4);o.nR.textContent=fx(p*V/T,3);
    s.dataset.top=top}
  function anim(){const top=+s.dataset.top,g=s.querySelector('#pp');if(g){const sp=0.004*Math.sqrt(T/300),h=380-top;let out='';
    parts.forEach(q=>{q.x+=Math.cos(q.a)*sp;q.y+=Math.sin(q.a)*sp*180/Math.max(h,30);if(q.x<0||q.x>1){q.a=Math.PI-q.a;q.x=Math.min(1,Math.max(0,q.x))}if(q.y<0||q.y>1){q.a=-q.a;q.y=Math.min(1,Math.max(0,q.y))}
      out+=`<circle cx="${50+q.x*160}" cy="${top+6+q.y*(h-12)}" r="4.5" fill="#bff3ee"/>`});g.innerHTML=out}
    raf=requestAnimationFrame(anim)}
  setM('charles',mb.children[0]);anim();
  return()=>cancelAnimationFrame(raf)}},
/* ================= CHAPTER 2 ================= */
/* ---------------- hooke ---------------- */
hooke:{t:'مختبر قانون هوك',s:'نابض حلزوني وأثقال متساوية (0.1 N لكل ثقل)',init(){
  let k=10,n=0,perm=0,rows=[];const LIM=0.6; /* elastic limit (N) */
  const s=svg('0 0 640 470');
  const c1=card('النابض');const kb=btns(c1,[['نابض لين (k = 10 N/m)',b=>setK(10,b),'on'],['نابض قاسٍ (k = 25 N/m)',b=>setK(25,b)]]);
  const c2=card('الأثقال');btns(c2,[['علّقي ثقلاً ⬇',()=>{n++;draw()}],['أنزلي ثقلاً ⬆',()=>{if(n>0)n--;draw()}],['سجّلي القراءة',()=>{const F=+(n*0.1).toFixed(1);if(!rows.some(r=>r[0]===F))rows.push([F,stretch()]);rows.sort((a,b)=>a[0]-b[0]);draw()}],['من جديد',()=>{n=0;perm=0;rows=[];draw()},'alt']]);
  const o=ro(card('القراءات'),[['F','قوة الشد F'],['x','الاستطالة ΔL'],['k','F ÷ ΔL'],['st','الحالة']]);
  const tc=card('جدول القراءات','<div class="list"></div>');const list=tc.querySelector('.list');
  sum(`<p>ضمن حدود المرونة تتناسب الاستطالة طردياً مع القوة <span class="f">F = kΔL</span>، والخط البياني مستقيم <b>ميله k</b>.</p><p>النابض القاسي له k أكبر فيستطيل أقل للقوة نفسها. وإذا تجاوزتِ <b>حد المرونة</b> (أكثر من 6 أثقال) ثم أنزلتِ الأثقال، يبقى في النابض <b>تشوه دائمي</b>.</p>`);
  function setK(v,b){k=v;n=0;perm=0;rows=[];[...kb.children].forEach(x=>x.classList.toggle('on',x===b));draw()}
  function stretch(){const F=n*0.1;let x=F/k;if(F>LIM){x=LIM/k+(F-LIM)/k*2.6}return x+perm}
  function draw(){const F=n*0.1;if(F>LIM+1e-9){const p=(F-LIM)/k*1.6;if(p>perm)perm=p}
    const x=stretch(),PX=20,px=x*100*PX;
    const top=40,L0=70,coils=12,len=L0+px;let path=`M150 ${top} L150 ${top+10}`;
    for(let i=0;i<coils;i++){const y0=top+10+i*len/coils;path+=` L170 ${y0+len/coils/4} L130 ${y0+len*3/coils/4} L150 ${y0+len/coils}`}
    const by=top+10+len;let h=`<rect x="90" y="${top-14}" width="120" height="14" rx="3" fill="#9fc3d6"/><path d="${path} L150 ${by+8}" fill="none" stroke="${F>LIM?'#ff8fa3':'#bff3ee'}" stroke-width="3"/>`;
    for(let i=0;i<n;i++)h+=`<rect x="130" y="${by+8+i*11}" width="40" height="9" rx="2" fill="#ecc987"/>`;
    const r0=top+10+L0;h+=`<rect x="236" y="${r0-10}" width="40" height="${12*PX+20}" fill="#f3e2b3"/>`;for(let c=0;c<=24;c++){const y=r0+c*PX/2;h+=`<line x1="236" x2="${c%2?246:256}" y1="${y}" y2="${y}" stroke="#3b2a12"/>`;if(c%2===0)h+=`<text x="260" y="${y+4}" font-size="10" fill="#3b2a12" font-family="Inter">${c/2}</text>`}
    h+=`<line x1="150" x2="236" y1="${by}" y2="${by}" stroke="#ff6b6b" stroke-dasharray="4 3"/><line x1="150" x2="236" y1="${r0}" y2="${r0}" stroke="#2ad4c9" stroke-dasharray="4 3"/><text x="238" y="${r0-14}" font-size="11" fill="#9fd8e0" font-family="Inter">ΔL (cm)</text>`;
    const GX=v=>330+v/10*290,GY=v=>420-v/1*370;h+=`<path d="M330 420H630M330 420V40" stroke="#fff" stroke-width="2" fill="none"/>`;
    for(let v=0.2;v<=1.0001;v+=0.2)h+=`<line x1="330" x2="630" y1="${GY(v)}" y2="${GY(v)}" stroke="#0f3a56"/><text x="324" y="${GY(v)+4}" fill="#9fd8e0" font-size="11" text-anchor="end" font-family="Inter">${v.toFixed(1)}</text>`;
    for(let v=2;v<=10;v+=2)h+=`<line x1="${GX(v)}" x2="${GX(v)}" y1="40" y2="420" stroke="#0f3a56"/><text x="${GX(v)}" y="436" fill="#9fd8e0" font-size="11" text-anchor="middle" font-family="Inter">${v}</text>`;
    h+=`<text x="630" y="458" fill="#fff" font-size="14" text-anchor="end" ${FT}>ΔL (cm)</text><text x="336" y="34" fill="#fff" font-size="14" ${FT}>F (N)</text>`;
    if(rows.length>1){const Fe=Math.min(1,k*0.10);h+=`<line x1="${GX(0)}" y1="${GY(0)}" x2="${GX(Fe/k*100)}" y2="${GY(Fe)}" stroke="#2ad4c9" stroke-width="2" stroke-dasharray="6 4"/>`}
    rows.forEach(r=>{h+=`<circle cx="${GX(Math.min(10,r[1]*100))}" cy="${GY(r[0])}" r="6" fill="${r[0]>LIM+1e-9?'#ff8fa3':'#ecc987'}"/>`});
    s.innerHTML=h;
    o.F.textContent=F.toFixed(1)+' N';o.x.textContent=(x*100).toFixed(2)+' cm';o.k.textContent=x>0&&F>0?(F/x).toFixed(1)+' N/m':'–';
    o.st.textContent=F>LIM?'تجاوز حد المرونة!':(perm>0?'تشوه دائمي':'ضمن حد المرونة');o.st.style.color=F>LIM||perm>0?'#ff8fa3':'#86efac';
    list.innerHTML=rows.map(r=>'<span>'+r[0].toFixed(1)+' N → '+(r[1]*100).toFixed(2)+' cm</span>').join('')||'<span>سجّلي قراءة بعد كل ثقل</span>'}
  draw();}},

/* ---------------- stress types ---------------- */
stress:{t:'مختبر أنواع الإجهاد والمطاوعة',s:'شد · كبس · قص · انضغاط حجمي',init(){
  let mode='t',F=50;const s=svg('0 0 560 400');
  const c0=card('نوع الإجهاد');const mb=btns(c0,[['شد',b=>setM('t',b),'on'],['كبس',b=>setM('c',b)],['قص',b=>setM('s',b)],['انضغاط حجمي',b=>setM('v',b)]]);
  const c1=card('القوة');slider(c1,'مقدار القوة',0,100,1,F,'%',v=>{F=v;draw()});
  const o=ro(card('ماذا يحدث؟'),[['st','الإجهاد'],['sn','المطاوعة'],['ch','ما الذي يتغير؟'],['fx','العلاقة']]);
  sum(`<p><b>الشد والكبس</b> إجهاد طولي يغيّر <b>الطول</b> (استطالة أو انضغاط) ومطاوعته <span class="f">ΔL/L₀</span>.</p><p><b>القص</b> بقوة مماسية يغيّر <b>الشكل دون الحجم</b>، ومطاوعته الزاوية <span class="f">θ</span>.</p><p><b>الانضغاط من كل الجهات</b> يقلل <b>الحجم مع ثبوت الشكل</b>، ومطاوعته <span class="f">ΔV/V₀</span>.</p>`);
  function setM(m,b){mode=m;[...mb.children].forEach(x=>x.classList.toggle('on',x===b));draw()}
  const arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),L=12;return `<path d="M${x1} ${y1}L${x2} ${y2}M${x2} ${y2}L${x2-L*Math.cos(a-0.45)} ${y2-L*Math.sin(a-0.45)}M${x2} ${y2}L${x2-L*Math.cos(a+0.45)} ${y2-L*Math.sin(a+0.45)}" stroke="#ff6b6b" stroke-width="4" fill="none"/>`};
  function draw(){const f=F/100,cx=280,cy=210,W=200,H=120;let h=`<rect x="${cx-W/2}" y="${cy-H/2}" width="${W}" height="${H}" fill="none" stroke="#2ad4c9" stroke-dasharray="6 5"/>`;
    if(mode==='t'){const d=f*60;h+=`<rect x="${cx-W/2-d}" y="${cy-H/2+f*8}" width="${W+2*d}" height="${H-f*16}" rx="4" fill="#0e7c8c" opacity=".75"/>`+arrow(cx-W/2-d,cy,cx-W/2-d-70,cy)+arrow(cx+W/2+d,cy,cx+W/2+d+70,cy);
      o.st.textContent='شد';o.sn.textContent='ΔL/L₀ = '+(2*d/W).toFixed(2);o.ch.textContent='الطول يزداد';o.fx.textContent='F/A'}
    if(mode==='c'){const d=f*45;h+=`<rect x="${cx-W/2+d}" y="${cy-H/2-f*8}" width="${W-2*d}" height="${H+f*16}" rx="4" fill="#0e7c8c" opacity=".75"/>`+arrow(cx-W/2+d-80,cy,cx-W/2+d-4,cy)+arrow(cx+W/2-d+80,cy,cx+W/2-d+4,cy);
      o.st.textContent='كبس';o.sn.textContent='ΔL/L₀ = −'+(2*d/W).toFixed(2);o.ch.textContent='الطول يقل';o.fx.textContent='F/A'}
    if(mode==='s'){const d=f*70;h+=`<rect x="60" y="${cy+H/2}" width="440" height="14" fill="#8a6a4a"/><path d="M${cx-W/2} ${cy+H/2} L${cx-W/2+d} ${cy-H/2} L${cx+W/2+d} ${cy-H/2} L${cx+W/2} ${cy+H/2}Z" fill="#0e7c8c" opacity=".75"/>`+arrow(cx-W/2+d,cy-H/2-20,cx+W/2+d,cy-H/2-20);
      const th=Math.atan(d/H)*180/Math.PI;h+=`<path d="M${cx-W/2} ${cy+H/2}L${cx-W/2} ${cy-H/2}" stroke="#fff" stroke-dasharray="4 4"/><text x="${cx-W/2+6}" y="${cy+10}" fill="#ecc987" font-size="22" ${FT}>θ</text>`;
      o.st.textContent='قص';o.sn.textContent='θ = '+th.toFixed(1)+'°';o.ch.textContent='الشكل فقط';o.fx.textContent='F∥/A'}
    if(mode==='v'){const sc=1-f*0.3,w=150*sc;h=`<rect x="${cx-75}" y="${cy-75}" width="150" height="150" fill="none" stroke="#2ad4c9" stroke-dasharray="6 5"/><rect x="${cx-w/2}" y="${cy-w/2}" width="${w}" height="${w}" rx="4" fill="#0e7c8c" opacity=".75"/>`+arrow(cx,cy-w/2-80,cx,cy-w/2-4)+arrow(cx,cy+w/2+80,cx,cy+w/2+4)+arrow(cx-w/2-80,cy,cx-w/2-4,cy)+arrow(cx+w/2+80,cy,cx+w/2+4,cy);
      o.st.textContent='ضغط من كل الجهات';o.sn.textContent='ΔV/V₀ = −'+(1-sc**3).toFixed(2);o.ch.textContent='الحجم فقط';o.fx.textContent='F/A'}
    s.innerHTML=h}
  draw();}},

/* ---------------- young / tensile test ---------------- */
young:{t:'مختبر شد السلك ومعامل يونك',s:'Y = (F/A) / (ΔL/L₀)',init(){
  const MAT={'فولاذ':[200e9,250e6,500e6],'نحاس':[120e9,150e6,300e6],'ألمنيوم':[70e9,95e6,180e6],'رصاص':[16e9,12e6,20e6]};
  let m='فولاذ',L=2,d=1,Fv=0,perm=0,broke=false;const s=svg('0 0 620 420');
  const c0=card('المادة');const mb=btns(c0,Object.keys(MAT).map((k,i)=>[k,b=>{m=k;Fv=0;perm=0;broke=false;[...mb.children].forEach(x=>x.classList.toggle('on',x===b));Fs.set(0)},i?'':'on']));
  const c1=card('السلك');slider(c1,'الطول L₀',1,4,0.5,L,'m',v=>{L=v;perm=0;broke=false;draw()});slider(c1,'القطر d',0.5,2,0.1,d,'mm',v=>{d=v;perm=0;broke=false;draw()});
  const c2=card('قوة الشد');const Fs=slider(c2,'القوة F (% من قوة الانقطاع)',0,105,1,0,'%',v=>{Fv=v;draw()});
  btns(c2,[['أزيلي القوة',()=>Fs.set(0)],['سلك جديد',()=>{perm=0;broke=false;Fs.set(0)},'alt']]);
  const o=ro(card('القراءات'),[['F','القوة F'],['st','الإجهاد F/A'],['dl','الاستطالة ΔL'],['Y','الإجهاد ÷ المطاوعة']]);
  sum(`<p>في <b>الجزء المستقيم</b> (تشوه مرن) يكون الإجهاد ÷ المطاوعة ثابتاً = <b>معامل يونك</b> للمادة، ولا يتغير بتغيير طول السلك أو قطره.</p><p>بعد <b>حد المرونة</b> يتسطح المنحني ويبقى تشوه <b>دائمي</b> بعد إزالة القوة، وعند أعظم إجهاد <b>ينقطع</b> السلك.</p>`);
  function draw(){const [Y,el,uts]=MAT[m],A=Math.PI*(d*1e-3/2)**2,Fb=uts*A,F=Fv/100*Fb,st=F/A;
    const e1=el/Y,curve=sg=>sg<=el?sg/Y:e1+(sg-el)/(uts-el)*e1*12;
    if(Fv>=100)broke=true;
    let strain=perm+st/Y;if(st>el&&curve(st)>strain){strain=curve(st);perm=strain-st/Y}
    const dl=strain*L;
    const GX=e=>60+e/(e1*14)*520,GY=sg=>370-sg/uts*300;
    let h=`<path d="M60 370H590M60 370V40" stroke="#fff" stroke-width="2" fill="none"/><text x="590" y="394" fill="#fff" font-size="14" text-anchor="end" ${FT}>strain ΔL/L₀</text><text x="66" y="34" fill="#fff" font-size="14" ${FT}>stress F/A</text>`;
    let cur='';for(let i=0;i<=100;i++){const sg=uts*i/100;const e=sg<=el?sg/Y:e1+(sg-el)/(uts-el)*e1*12;cur+=(i?'L':'M')+GX(e)+' '+GY(sg)}
    h+=`<path d="${cur}" fill="none" stroke="#12577a" stroke-width="3"/><path d="M${GX(0)} ${GY(0)}L${GX(e1)} ${GY(el)}" stroke="#2ad4c9" stroke-width="4"/><circle cx="${GX(e1)}" cy="${GY(el)}" r="6" fill="#ecc987"/><text x="${GX(e1)+10}" y="${GY(el)+18}" fill="#ecc987" font-size="13" direction="rtl" text-anchor="start">حد المرونة</text>`;
    if(perm>0)h+=`<circle cx="${GX(perm)}" cy="${GY(0)}" r="6" fill="#ff8fa3"/><text x="${GX(perm)}" y="${GY(0)-12}" fill="#ff8fa3" font-size="12" text-anchor="middle" direction="rtl">تشوه دائمي</text>`;
    if(!broke)h+=`<circle cx="${GX(strain)}" cy="${GY(st)}" r="9" fill="#fff" stroke="#ff6b6b" stroke-width="3"/>`;
    /* wire picture */
    const wl=120+Math.min(dl*1000*20,140);h+=`<rect x="520" y="50" width="60" height="10" fill="#9fc3d6"/><line x1="550" y1="60" x2="550" y2="${broke?60+wl*0.55:60+wl}" stroke="#ecc987" stroke-width="${2+d*2}"/>`;
    if(broke)h+=`<line x1="550" y1="${60+wl*0.62}" x2="550" y2="${60+wl}" stroke="#ecc987" stroke-width="${2+d*2}"/><text x="550" y="${80+wl}" fill="#ff6b6b" font-size="16" text-anchor="middle" direction="rtl">انقطع!</text>`;
    else h+=`<rect x="535" y="${60+wl}" width="30" height="24" rx="3" fill="#0e7c8c"/>`;
    s.innerHTML=h;
    o.F.textContent=F.toFixed(0)+' N';o.st.textContent=(st/1e6).toFixed(0)+' × 10⁶ N/m²';o.dl.textContent=broke?'انقطع':(dl*1000).toFixed(2)+' mm';
    o.Y.textContent=broke?'–':st>0&&st<=el+1?(Y/1e9).toFixed(0)+' × 10⁹ N/m²':(st>el?'خارج حد المرونة':'–')}
  draw();}},

/* ---------------- hardness ---------------- */
hard:{t:'مختبر الصلادة: من يخدش من؟',s:'جدول الصلادة التصاعدي من 1 إلى 10',init(){
  const M=['التلك','الجبس','الكلسايت','الفلورايت','الأباتايت','الفلسبار','الكوارتز','التوباز','الياقوت','الماس'];let a=9,b=6,res='';
  const s=svg('0 0 600 400');
  const c1=card('اختاري مادتين');
  const mk=(lbl,init,cb)=>{const l=$('label',{},lbl);const sel=$('select',{style:'width:100%;height:44px;border-radius:12px;border:0;color:#031827;background:#eaf6fb;font:700 16px Inter,"IBM Plex Sans Arabic";margin-top:4px;padding:0 10px'});M.forEach((x,i)=>sel.append(new Option((i+1)+' · '+x,i)));sel.value=init;sel.onchange=()=>{cb(+sel.value);res='';draw()};l.append(sel);c1.append(l)};
  mk('المادة التي نخدش بها',a,v=>a=v);mk('المادة التي نحاول خدشها',b,v=>b=v);
  btns(c1,[['اخدشي!',()=>{res=a>b?'yes':(a===b?'eq':'no');draw()}]]);
  const o=ro(card('النتيجة'),[['r','هل حدث خدش؟'],['w','السبب']]);
  sum(`<p>كل مادة في الجدول <b>تخدش المواد الأقل منها صلادة</b>، و<b>تُخدش بالمواد الأعلى منها</b>.</p><p>الماس (10) أصلد المواد فيخدش كل ما في الجدول، والتلك (1) أقلها صلادة.</p>`);
  function draw(){let h='';M.forEach((x,i)=>{const y=370-i*34,on=i===a||i===b;h+=`<rect x="40" y="${y-26}" width="${60+i*22}" height="28" rx="6" fill="${i===a?'#ecc987':i===b?'#2ad4c9':'#0f3a56'}"/><text x="48" y="${y-7}" fill="${on?'#031827':'#cfe9ef'}" font-size="14" font-family="Inter" font-weight="700">${i+1}</text><text x="${110+i*22}" y="${y-7}" fill="#cfe9ef" font-size="14" direction="rtl" text-anchor="end">${x}</text>`});
    h+=`<g transform="translate(420 180)"><rect x="-90" y="20" width="180" height="70" rx="8" fill="#2ad4c9" opacity=".8"/><text x="0" y="62" fill="#031827" font-size="16" text-anchor="middle" direction="rtl">${M[b]}</text>`;
    if(res==='yes')h+=`<path d="M-60 40 L60 70" stroke="#031827" stroke-width="4"/><path d="M-55 50 L55 78" stroke="#031827" stroke-width="2" opacity=".6"/>`;
    h+=`<path d="M${res?40:-20} ${res?-10:-60} L${res?70:20} ${res?30:-20}" stroke="#ecc987" stroke-width="14" stroke-linecap="round"/><text x="${res?70:20}" y="${res?-20:-70}" fill="#ecc987" font-size="15" text-anchor="middle" direction="rtl">${M[a]}</text>`;
    if(res==='no')h+=`<text x="0" y="120" fill="#ff8fa3" font-size="16" text-anchor="middle" direction="rtl">لم يحدث خدش</text>`;
    if(res==='yes')h+=`<text x="0" y="120" fill="#86efac" font-size="16" text-anchor="middle" direction="rtl">حدث خدش!</text>`;
    h+='</g>';s.innerHTML=h;
    o.r.textContent=res==='yes'?'نعم':res==='no'?'لا':res==='eq'?'بالكاد':'–';
    o.w.textContent=res?((a+1)+' مقابل '+(b+1)):'–'}
  draw();}},

/* ================= CHAPTER 3 ================= */
/* ---------------- pressure vs depth ---------------- */
depth:{t:'مختبر الضغط والعمق',s:'P = P₀ + ρgh — والضغط يؤثر في جميع الاتجاهات',init(){
  const FL={w:['ماء',1000,'#5fb4dc'],o:['زيت',800,'#e3b341'],s:['ماء مالح',1030,'#3d8fc0'],m:['زئبق',13600,'#9aa7b6']};
  let fl='w',h=4,open=true;const P0=101300,g=9.8,HMAX=10;
  const s=svg('0 0 640 452');
  const c1=card('السائل');const fb=btns(c1,Object.keys(FL).map((k,i)=>[FL[k][0],b=>{fl=k;[...fb.children].forEach(x=>x.classList.toggle('on',x===b));draw()},i?'':'on']));
  const c2=card('العمق والوعاء');slider(c2,'عمق المجس h',0,HMAX,0.1,h,'m',v=>{h=v;draw()});
  btns(c2,[['وعاء مفتوح (P₀ على السطح)',b=>{open=!open;b.classList.toggle('on',open);b.textContent=open?'وعاء مفتوح (P₀ على السطح)':'بدون الضغط الجوي';draw()},'on']]);
  const o=ro(card('القراءات'),[['ph','ضغط السائل ρgh'],['p0','الضغط الجوي P₀'],['p','الضغط الكلي P'],['r','P ÷ P₀']]);
  sum(`<p>ضغط السائل يزداد <b>طردياً مع العمق</b> ومع <b>كثافة السائل</b> فقط <span class="f">(P = ρgh)</span>، والأسهم في كل الاتجاهات متساوية: الضغط عند نقطة واحد في <b>جميع الاتجاهات</b>.</p><p>في الوعاء المفتوح نضيف الضغط الجوي: <span class="f">P = P₀ + ρgh</span>. في الماء يزداد الضغط بمقدار ضغط جوي واحد تقريباً كل <b>10 m</b>، وفي الزئبق كل <b>76 cm</b> فقط!</p>`);
  function draw(){const [nm,rho,col]=FL[fl];const ph=rho*g*h,P=(open?P0:0)+ph;
    const X0=60,W=300,Y0=60,H=340,Y=v=>Y0+v/HMAX*H;
    let x=`<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="${col}" opacity=".55"/><path d="M${X0} ${Y0-30}V${Y0+H}H${X0+W}V${Y0-30}" fill="none" stroke="#cfe9ef" stroke-width="4"/>`;
    for(let v=0;v<=HMAX;v+=2)x+=`<line x1="${X0-12}" x2="${X0}" y1="${Y(v)}" y2="${Y(v)}" stroke="#cfe9ef"/><text x="${X0-16}" y="${Y(v)+5}" fill="#9fd8e0" font-size="13" text-anchor="end" font-family="Inter">${v} m</text>`;
    if(open)for(let k=0;k<5;k++){const xx=X0+30+k*60;x+=`<path d="M${xx} 6V${Y0-6}" stroke="#94a3b8" stroke-width="2"/><path d="M${xx} ${Y0-2}l-5-9h10z" fill="#94a3b8"/>`}
    if(open)x+=`<text x="${X0+W+10}" y="30" fill="#94a3b8" font-size="16" ${FT}>P₀</text>`;
    const cx=X0+W/2,cy=Y(h),L=14+Math.min(60,P/P0*14);
    [[0,-1],[0,1],[1,0],[-1,0],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].forEach(([a,b])=>{const x1=cx+a*(L+14),y1=cy+b*(L+14),x2=cx+a*14,y2=cy+b*14,an=Math.atan2(y2-y1,x2-x1);x+=`<path d="M${x1} ${y1}L${x2} ${y2}M${x2} ${y2}L${x2-9*Math.cos(an-.5)} ${y2-9*Math.sin(an-.5)}M${x2} ${y2}L${x2-9*Math.cos(an+.5)} ${y2-9*Math.sin(an+.5)}" stroke="#ff6b6b" stroke-width="3" fill="none"/>`});
    x+=`<circle cx="${cx}" cy="${cy}" r="10" fill="#ecc987" stroke="#031827" stroke-width="2"/><path d="M${cx} ${Y0-30}V${cy-10}" stroke="#ecc987" stroke-width="2" stroke-dasharray="4 3"/>`;
    x+=`<path d="M${X0+W+14} ${Y0}V${cy}" stroke="#2ad4c9" stroke-width="2"/><text x="${X0+W+20}" y="${(Y0+cy)/2+5}" fill="#2ad4c9" font-size="18" ${FT}>h</text>`;
    const GX=420,GW=200,GY=Y0+H,PM=FL[fl][1]*g*HMAX+P0;const gx=v=>GX+v/HMAX*GW,gy=p=>GY-p/PM*H;
    x+=`<path d="M${GX} ${Y0}V${GY}H${GX+GW}" stroke="#fff" fill="none" stroke-width="2"/><text x="${GX+GW}" y="${GY+22}" fill="#fff" font-size="15" text-anchor="end" ${FT}>h (m)</text><text x="${GX+4}" y="${Y0-8}" fill="#fff" font-size="15" ${FT}>P</text>`;
    x+=`<line x1="${gx(0)}" y1="${gy(open?P0:0)}" x2="${gx(HMAX)}" y2="${gy((open?P0:0)+rho*g*HMAX)}" stroke="${col}" stroke-width="3"/><circle cx="${gx(h)}" cy="${gy(P)}" r="7" fill="#ecc987"/>`;
    x+=`<text x="${GX+GW/2}" y="${GY+44}" fill="#9fd8e0" font-size="13" text-anchor="middle" direction="rtl">${nm}: خط مستقيم ميله ρg</text>`;
    s.innerHTML=x;
    const f=v=>v>=1e5?(v/1e5).toFixed(3)+' × 10⁵ Pa':Math.round(v)+' Pa';
    o.ph.textContent=f(ph);o.p0.textContent=open?f(P0):'0';o.p.textContent=f(P);o.r.textContent=open?(P/P0).toFixed(2):'–'}
  draw();}},

/* ---------------- hydraulic lift ---------------- */
hydro:{t:'مختبر الرافعة الزيتية',s:'مبدأ باسكال: F₁/A₁ = F₂/A₂',init(){
  let A1=15,A2=2000,F1=100,m=3000,y=0,raf=0;const g=10;
  const s=svg('0 0 640 420');
  const c1=card('المكبسان');slider(c1,'مساحة المكبس الصغير A₁',5,60,1,A1,'cm²',v=>{A1=v;draw()});slider(c1,'مساحة المكبس الكبير A₂',500,3000,50,A2,'cm²',v=>{A2=v;draw()});
  const c2=card('القوة والحمل');slider(c2,'القوة على المكبس الصغير F₁',0,400,5,F1,'N',v=>{F1=v;draw()});
  const mb=btns(c2,[['سيارة 3000 kg',b=>setM(3000,b),'on'],['سيارة صغيرة 1200 kg',b=>setM(1200,b)],['شاحنة 8000 kg',b=>setM(8000,b)]]);
  btns(c2,[['أنزلي الحمل',()=>{y=0;draw()},'alt']]);
  const o=ro(card('القراءات'),[['p','الضغط في الزيت'],['r','النسبة A₂ ÷ A₁'],['f2','القوة الرافعة F₂'],['w','وزن الحمل mg'],['need','F₁ اللازمة'],['st','الحالة']]);
  sum(`<p>الضغط <span class="f">F₁/A₁</span> ينتقل بالتساوي خلال الزيت المحصور (باسكال)، فيؤثر في المكبس الكبير بقوة <span class="f">F₂ = F₁ × A₂/A₁</span>.</p><p>كلما زادت النسبة <span class="f">A₂/A₁</span> زادت القوة الرافعة. لكن لا شيء مجاناً: المكبس الصغير يجب أن ينزل مسافة <b>أكبر بالنسبة نفسها</b> ليرتفع الكبير قليلاً.</p>`);
  function setM(v,b){m=v;y=0;[...mb.children].forEach(x=>x.classList.toggle('on',x===b));draw()}
  function tick(){const F2=F1*A2/A1;if(F2>=m*g&&y<60){y=Math.min(60,y+0.6);draw();}raf=requestAnimationFrame(tick)}
  function draw(){const F2=F1*A2/A1,W=m*g,ok=F2>=W;
    const w1=Math.max(16,Math.sqrt(A1)*5),w2=Math.max(80,Math.sqrt(A2)*5.2);const x1=110,x2=420;
    const d1=Math.min(150,y*A2/A1/40);const top1=150+d1,top2=210-y;
    let h=`<path d="M${x1-w1/2} 60V360H${x2+w2/2}V60" fill="none" stroke="#cfe9ef" stroke-width="0"/>`;
    h+=`<rect x="${x1-w1/2}" y="${top1}" width="${w1}" height="${360-top1}" fill="#e3b341"/><rect x="${x2-w2/2}" y="${top2}" width="${w2}" height="${360-top2}" fill="#e3b341"/><rect x="${x1}" y="330" width="${x2-x1}" height="30" fill="#e3b341"/>`;
    h+=`<path d="M${x1-w1/2} 70V360H${x2+w2/2}V120M${x1+w1/2} 70V330H${x2-w2/2}V120" fill="none" stroke="#cfe9ef" stroke-width="3"/>`;
    h+=`<rect x="${x1-w1/2-2}" y="${top1-12}" width="${w1+4}" height="12" fill="#64748b"/><rect x="${x2-w2/2-4}" y="${top2-14}" width="${w2+8}" height="14" fill="#64748b"/>`;
    const cy=top2-14;h+=`<g transform="translate(${x2} ${cy})"><rect x="-70" y="-34" width="140" height="22" rx="8" fill="${m>5000?'#b45309':'#dc2626'}"/><path d="M-45 -34L-30 -56H30L45 -34Z" fill="${m>5000?'#b45309':'#dc2626'}"/><rect x="-24" y="-52" width="22" height="14" fill="#bfe3f2"/><rect x="4" y="-52" width="22" height="14" fill="#bfe3f2"/><circle cx="-42" cy="-10" r="10" fill="#1e293b"/><circle cx="42" cy="-10" r="10" fill="#1e293b"/></g>`;
    const L=Math.min(90,10+F1/5);h+=`<path d="M${x1} ${top1-14-L}V${top1-16}" stroke="#ff6b6b" stroke-width="5"/><path d="M${x1} ${top1-12}l-8-12h16z" fill="#ff6b6b"/><text x="${x1+14}" y="${top1-24-L/2}" fill="#ff6b6b" font-size="18" ${FT}>F₁</text>`;
    h+=`<text x="${x1}" y="392" fill="#9fd8e0" font-size="16" text-anchor="middle" ${FT}>A₁</text><text x="${x2}" y="392" fill="#9fd8e0" font-size="16" text-anchor="middle" ${FT}>A₂</text><text x="${(x1+x2)/2}" y="352" fill="#7c5a12" font-size="14" text-anchor="middle" direction="rtl">زيت</text>`;
    h+=`<text x="320" y="36" fill="${ok?'#86efac':'#ff8fa3'}" font-size="18" text-anchor="middle" direction="rtl">${ok?(y>=60?'تم رفع الحمل ✔':'الحمل يرتفع...'):'القوة غير كافية'}</text>`;
    s.innerHTML=h;
    o.p.textContent=Math.round(F1/(A1*1e-4)).toLocaleString('en')+' Pa';o.r.textContent=(A2/A1).toFixed(1);o.f2.textContent=Math.round(F2).toLocaleString('en')+' N';o.w.textContent=W.toLocaleString('en')+' N';
    o.need.textContent=(W*A1/A2).toFixed(1)+' N';o.st.textContent=ok?'ترتفع':'لا ترتفع';o.st.style.color=ok?'#86efac':'#ff8fa3'}
  draw();tick();return()=>cancelAnimationFrame(raf)}},

/* ---------------- Archimedes ---------------- */
archi:{t:'مختبر مبدأ أرخميدس',s:'الوزن في الهواء − الوزن في السائل = وزن السائل المزاح',init(){
  const MAT={wd:['خشب',600,'#a16207'],ic:['جليد',920,'#bae6fd'],al:['ألمنيوم',2700,'#cbd5e1'],fe:['حديد',7860,'#64748b']};
  const LQ={w:['ماء',1000,'#5fb4dc'],s:['ماء مالح',1030,'#3d8fc0'],o:['زيت',800,'#e3b341'],m:['زئبق',13600,'#9aa7b6']};
  let mt='al',lq='w',V=500,f=0;const g=10;
  const s=svg('0 0 640 470');
  const c1=card('مادة الجسم');const mb=btns(c1,Object.keys(MAT).map(k=>[MAT[k][0],b=>{mt=k;[...mb.children].forEach(x=>x.classList.toggle('on',x===b));draw()},k===mt?'on':'']));
  const c2=card('السائل');const lb=btns(c2,Object.keys(LQ).map(k=>[LQ[k][0],b=>{lq=k;[...lb.children].forEach(x=>x.classList.toggle('on',x===b));draw()},k===lq?'on':'']));
  const c3=card('التجربة');slider(c3,'حجم الجسم V',100,1000,50,V,'cm³',v=>{V=v;draw()});const D=slider(c3,'أنزلي الجسم في السائل',0,100,1,0,'%',v=>{f=v/100;draw()});
  const o=ro(card('القراءات'),[['wa','الوزن في الهواء'],['fb','قوة الطفو F_B'],['ws','قراءة الميزان'],['vs','الحجم المغمور'],['st','الحالة']]);
  sum(`<p>كلما غمرتِ جزءاً أكبر من الجسم زادت <b>قوة الطفو</b> وقلّت قراءة الميزان بالمقدار نفسه: <span class="f">F_B = ρ g V<sub>sub</sub></span>.</p><p>إذا كانت كثافة الجسم <b>أقل</b> من كثافة السائل يطفو ويرتخي الخيط (الميزان يقرأ صفراً) ويغمر منه جزء نسبته <span class="f">ρ<sub>body</sub>/ρ<sub>liquid</sub></span> فقط. جرّبي الحديد في الزئبق!</p>`);
  function draw(){const [mn,rb,mc]=MAT[mt],[ln,rl,lc]=LQ[lq];const Vm=V*1e-6,W=rb*Vm*g;
    const side=Math.cbrt(V)*9.5,flo=rb<rl,fr=flo?rb/rl:1;
    const LY=250;let sub=Math.min(f,1),slack=false;
    let bottom=LY-side*0.15+f*(side*1.15);// target bottom of block
    let s_frac=Math.max(0,Math.min(1,(bottom-LY)/side));
    if(flo&&s_frac>fr){s_frac=fr;slack=true;bottom=LY+fr*side}
    const FB=rl*g*Vm*s_frac,reading=Math.max(0,W-FB);
    const bx=320-side/2,by=bottom-side;
    let h=`<path d="M170 150V440H470V150" fill="none" stroke="#cfe9ef" stroke-width="4"/><rect x="172" y="${LY}" width="296" height="188" fill="${lc}" opacity=".55"/><line x1="172" x2="468" y1="${LY}" y2="${LY}" stroke="${lc}" stroke-width="3"/>`;
    const sy=20,sh=70;h+=`<rect x="300" y="${sy}" width="40" height="${sh}" rx="8" fill="#e2e8f0"/>`;
    const maxN=Math.max(10,Math.ceil(7860*1e-3*g));const pr=Math.min(1,reading/maxN);
    for(let i=0;i<=10;i++)h+=`<line x1="302" x2="${i%5?310:316}" y1="${sy+8+i*5.4}" y2="${sy+8+i*5.4}" stroke="#334155"/>`;
    h+=`<rect x="314" y="${sy+6+pr*54}" width="22" height="5" fill="#dc2626"/><text x="350" y="${sy+40}" fill="#ecc987" font-size="16" font-family="Inter" font-weight="700">${reading.toFixed(2)} N</text>`;
    h+=`<path d="M320 ${sy+sh}${slack?` Q340 ${(sy+sh+by)/2} 320 ${by}`:`V${by}`}" stroke="#cfe9ef" stroke-width="2" fill="none" ${slack?'stroke-dasharray="5 4"':''}/>`;
    h+=`<rect x="${bx}" y="${by}" width="${side}" height="${side}" fill="${mc}" stroke="#031827" stroke-width="2"/>`;
    const mgL=Math.min(120,12+W*6),fbL=Math.min(120,12+FB*6);
    h+=`<path d="M${bx+side+18} ${by+side/2}v${mgL}" stroke="#ff6b6b" stroke-width="4"/><path d="M${bx+side+18} ${by+side/2+mgL+8}l-6-10h12z" fill="#ff6b6b"/><text x="${bx+side+28}" y="${by+side/2+mgL/2+10}" fill="#ff6b6b" font-size="16" ${FT}>mg</text>`;
    if(FB>0.001)h+=`<path d="M${bx-18} ${by+side/2}v${-fbL}" stroke="#86efac" stroke-width="4"/><path d="M${bx-18} ${by+side/2-fbL-8}l-6 10h12z" fill="#86efac"/><text x="${bx-28}" y="${by+side/2-fbL/2}" fill="#86efac" font-size="16" text-anchor="end" ${FT}>F<tspan font-size="11" dy="4">B</tspan></text>`;
    h+=`<text x="320" y="458" fill="#9fd8e0" font-size="14" text-anchor="middle" direction="rtl">${mn} (${rb} kg/m³) في ${ln} (${rl} kg/m³)</text>`;
    s.innerHTML=h;
    o.wa.textContent=W.toFixed(2)+' N';o.fb.textContent=FB.toFixed(2)+' N';o.ws.textContent=reading.toFixed(2)+' N';o.vs.textContent=Math.round(V*s_frac)+' cm³';
    o.st.textContent=s_frac===0?'في الهواء':slack?'يطفو ('+Math.round(fr*100)+'% مغمور)':(s_frac<1?'مغمور جزئياً':(rb>rl?'مغمور كلياً (يغطس لو تُرك)':rb===rl?'معلق في توازن':'مغمور كلياً'));
    o.st.style.color=slack?'#86efac':'#fff'}
  draw();}},

/* ---------------- capillary ---------------- */
capil:{t:'مختبر الأنابيب الشعرية',s:'الماء يرتفع ويتقعّر سطحه، والزئبق ينخفض ويتحدّب',init(){
  let lq='w',r=0.5;
  const s=svg('0 0 640 440');
  const c1=card('السائل');const lb=btns(c1,[['ماء',b=>sel('w',b),'on'],['زئبق',b=>sel('m',b)]]);
  const c2=card('الأنبوب');slider(c2,'نصف قطر الأنبوب الأوسط r',0.2,2,0.05,r,'mm',v=>{r=v;draw()});
  const o=ro(card('القراءات'),[['h','تغير المستوى (تقريبي)'],['sf','شكل السطح'],['why','السبب']]);
  sum(`<p><b>الماء:</b> قوة التلاصق (ماء–زجاج) أكبر من قوة التماسك (ماء–ماء) ⇐ يرتفع في الأنبوب ويتقعّر سطحه.</p><p><b>الزئبق:</b> قوة التماسك أكبر من قوة التلاصق ⇐ ينخفض ويتحدّب سطحه.</p><p>كلما <b>ضاق</b> الأنبوب كان الارتفاع (أو الانخفاض) <b>أكبر</b>.</p>`);
  function sel(k,b){lq=k;[...lb.children].forEach(x=>x.classList.toggle('on',x===b));draw()}
  const hh=rr=>lq==='w'?14.9/rr:-5.3/rr; /* mm */
  function draw(){const LY=280,K=6;const col=lq==='w'?'#5fb4dc':'#9aa7b6';
    let h=`<rect x="40" y="${LY}" width="560" height="140" fill="${col}" opacity=".6"/><line x1="40" x2="600" y1="${LY}" y2="${LY}" stroke="${col}" stroke-width="3"/><path d="M40 200V420H600V200" fill="none" stroke="#cfe9ef" stroke-width="3"/>`;
    const tubes=[[150,1.5],[320,r],[490,0.3]];
    tubes.forEach(([x,rr])=>{const w=Math.max(8,rr*26),d=hh(rr);const top=Math.max(20,LY-d*K);
      h+=`<rect x="${x-w/2-3}" y="10" width="${w+6}" height="390" fill="#e8f6fa" opacity=".18" stroke="#cfe9ef" stroke-width="2"/>`;
      h+=`<rect x="${x-w/2}" y="${top}" width="${w}" height="${400-top}" fill="${col}"/>`;
      const c=lq==='w'?top+Math.min(10,w*.35):top-Math.min(10,w*.35);
      h+=`<path d="M${x-w/2} ${top}Q${x} ${c} ${x+w/2} ${top}" fill="${lq==='w'?'#062236':col}" stroke="#031827" stroke-width="1.5"/>`;
      if(Math.abs(LY-top)>6){h+=`<path d="M${x+w/2+10} ${LY}V${top}" stroke="#ecc987" stroke-width="2"/><text x="${x+w/2+16}" y="${(LY+top)/2+5}" fill="#ecc987" font-size="14" font-family="Inter">${Math.abs(d).toFixed(1)} mm</text>`}
      h+=`<text x="${x}" y="436" fill="#9fd8e0" font-size="13" text-anchor="middle" font-family="Inter">r = ${rr} mm</text>`});
    s.innerHTML=h;const d=hh(r);
    o.h.textContent=(d>0?'+':'')+d.toFixed(1)+' mm';o.sf.textContent=lq==='w'?'مقعّر':'محدّب';o.why.textContent=lq==='w'?'تلاصق > تماسك':'تماسك > تلاصق'}
  draw();}},

/* ---------------- venturi / continuity / bernoulli ---------------- */
venturi:{t:'مختبر الاستمرارية وبرنولي',s:'A₁v₁ = A₂v₂ — حيث تزداد السرعة يقل الضغط',init(){
  let ratio=0.4,v1=1.5,raf=0,ph=0;const rho=1000,g=9.8,A1=20;/* cm² */
  const s=svg('0 0 640 420');
  const c1=card('الأنبوب والجريان');slider(c1,'نسبة تضييق المقطع A₂/A₁',0.2,1,0.05,ratio,'',v=>{ratio=v;draw()});slider(c1,'سرعة الماء في المقطع الواسع v₁',0.5,3,0.1,v1,'m/s',v=>{v1=v;draw()});
  const o=ro(card('القراءات'),[['a','A₁ ، A₂'],['v2','السرعة v₂'],['q','معدل التدفق A·v'],['dp','فرق الضغط P₁ − P₂'],['dh','فرق ارتفاع عمودي الماء']]);
  sum(`<p><b>الاستمرارية:</b> معدل التدفق ثابت، فإذا ضاق المقطع إلى النصف تضاعفت السرعة <span class="f">v₂ = v₁ A₁/A₂</span>.</p><p><b>برنولي:</b> في الأنبوب الأفقي <span class="f">P₁ − P₂ = ½ρ(v₂² − v₁²)</span>؛ لذلك ينخفض عمود الماء فوق المقطع الضيق. هذا هو مبدأ <b>مقياس فنتوري</b> لقياس سرعة المائع.</p>`);
  let dots=[];for(let i=0;i<70;i++)dots.push([Math.random()*600,Math.random()]);
  const geo=x=>{const h1=90,h2=h1*ratio;if(x<200)return h1;if(x<260)return h1+(h2-h1)*(x-200)/60;if(x<380)return h2;if(x<440)return h2+(h1-h2)*(x-380)/60;return h1};
  function frame(){const v2=v1/ratio;dots.forEach(d=>{const hx=geo(d[0]);d[0]+=v1*90/hx*1.6;if(d[0]>620){d[0]=0;d[1]=Math.random()}});render();raf=requestAnimationFrame(frame)}
  function render(){const v2=v1/ratio,dP=0.5*rho*(v2*v2-v1*v1),dh=dP/(rho*g);const CY=300;
    let top='',bot='';for(let x=0;x<=620;x+=10){const hx=geo(x);top+=(x?'L':'M')+x+' '+(CY-hx/2);bot=`L${x} ${CY+hx/2}`+bot}
    let h=`<path d="${top}${bot.replace(/^L/,'L')}Z" fill="#5fb4dc" opacity=".45"/><path d="${top}" fill="none" stroke="#cfe9ef" stroke-width="3"/>`;
    let b2='';for(let x=0;x<=620;x+=10)b2+=(x?'L':'M')+x+' '+(CY+geo(x)/2);h+=`<path d="${b2}" fill="none" stroke="#cfe9ef" stroke-width="3"/>`;
    dots.forEach(d=>{const hx=geo(d[0]);h+=`<circle cx="${d[0]}" cy="${CY-hx/2+6+d[1]*(hx-12)}" r="3" fill="#e8f6fa"/>`});
    const base=80,s1=Math.min(150,30+dh*0+60),H1=150,H2=Math.max(4,H1-dh*100);
    [[100,H1,'P₁'],[320,H2,'P₂']].forEach(([x,hc,lab])=>{const y0=CY-geo(x)/2;h+=`<rect x="${x-9}" y="${y0-190}" width="18" height="190" fill="none" stroke="#cfe9ef" stroke-width="2"/><rect x="${x-7}" y="${y0-Math.min(188,hc)}" width="14" height="${Math.min(188,hc)}" fill="#5fb4dc"/><text x="${x+16}" y="${y0-170}" fill="#ecc987" font-size="16" ${FT}>${lab}</text>`});
    h+=`<text x="100" y="${CY+80}" fill="#9fd8e0" font-size="16" text-anchor="middle" ${FT}>v₁ = ${v1.toFixed(1)} m/s</text><text x="320" y="${CY+80}" fill="#ff8fa3" font-size="16" text-anchor="middle" ${FT}>v₂ = ${v2.toFixed(2)} m/s</text>`;
    s.innerHTML=h;
    o.a.textContent=A1+' ، '+(A1*ratio).toFixed(1)+' cm²';o.v2.textContent=v2.toFixed(2)+' m/s';o.q.textContent=(A1*1e-4*v1*1000).toFixed(2)+' L/s';o.dp.textContent=Math.round(dP)+' Pa';o.dh.textContent=(dh*100).toFixed(1)+' cm'}
  function draw(){render()}
  frame();return()=>cancelAnimationFrame(raf)}},

/* ================= CHAPTER 4 ================= */
/* ---------------- mixing / thermal equilibrium ---------------- */
mix:{t:'مختبر المزج والاتزان الحراري',s:'الحرارة المفقودة = الحرارة المكتسبة',init(){
  const MAT={w:['ماء ساخن',4200,'#f87171'],al:['ألمنيوم',900,'#cbd5e1'],fe:['حديد',448,'#64748b'],cu:['نحاس',387,'#d97706']};
  let mt='w',m1=0.5,T1=80,m2=1,T2=20,t=1,raf=0,run=false;
  const s=svg('0 0 640 420');
  const c1=card('الجسم الساخن');const mb=btns(c1,Object.keys(MAT).map(k=>[MAT[k][0],b=>{mt=k;[...mb.children].forEach(x=>x.classList.toggle('on',x===b));reset()},k===mt?'on':'']));
  slider(c1,'كتلته m₁',0.1,2,0.1,m1,'kg',v=>{m1=v;reset()});slider(c1,'درجة حرارته T₁',40,100,1,T1,'°C',v=>{T1=v;reset()});
  const c2=card('الماء البارد');slider(c2,'كتلته m₂',0.2,3,0.1,m2,'kg',v=>{m2=v;reset()});slider(c2,'درجة حرارته T₂',0,35,1,T2,'°C',v=>{T2=v;reset()});
  btns(c2,[['امزجي ▶',()=>start()],['من جديد',()=>reset(),'alt']]);
  const o=ro(card('القراءات'),[['tf','الدرجة النهائية Tf'],['ql','الحرارة المفقودة'],['qg','الحرارة المكتسبة'],['c','السعتان الحراريتان']]);
  sum(`<p>تنتقل الحرارة من الساخن إلى البارد حتى تتساوى درجتاهما: <span class="f">m₁C₁(T₁ − T<sub>f</sub>) = m₂C₂(T<sub>f</sub> − T₂)</span>.</p><p>الدرجة النهائية تقترب من درجة الجسم ذي <b>السعة الحرارية الأكبر</b> <span class="f">(mC)</span>. جرّبي قطعة حديد ساخنة في ماء كثير: بالكاد ترتفع درجة الماء!</p>`);
  const Tf=()=>{const a=m1*MAT[mt][1],b=m2*4200;return (a*T1+b*T2)/(a+b)};
  let ph='idle';
  function reset(){ph='idle';t=0;run=false;draw()}
  function start(){ph='run';t=0;run=true}
  function tick(){if(run){t=Math.min(1,t+0.008);if(t>=1){run=false;ph='done'}draw()}raf=requestAnimationFrame(tick)}
  function draw(){const f=Tf(),k=ph==='idle'?0:(ph==='done'?1:1-Math.exp(-5*t)*(1-t));
    const hot=MAT[mt],TH=T1+(f-T1)*k,TC=T2+(f-T2)*k;
    const col=T=>{const r=Math.round(96+(T/100)*150),b=Math.round(250-(T/100)*170);return `rgb(${r},110,${b})`};
    const wh=Math.min(220,60+m2*50);
    let h=`<path d="M200 150V390H460V150" fill="none" stroke="#cfe9ef" stroke-width="4"/><rect x="202" y="${390-wh}" width="256" height="${wh-2}" fill="${col(TC)}" opacity=".75"/>`;
    if(mt==='w'){h+=`<path d="M70 40V140H170V40" fill="none" stroke="#cfe9ef" stroke-width="3"/><rect x="72" y="${140-Math.min(95,30+m1*40)}" width="96" height="${Math.min(95,30+m1*40)-2}" fill="${col(TH)}"/>`;if(ph==='run')h+=`<path d="M170 60 Q240 60 250 150" stroke="${col(TH)}" stroke-width="10" fill="none" opacity=".8"/>`}
    else{const sd=30+m1*25,y=ph==='idle'?60:390-wh/2-sd/2;h+=`<rect x="${330-sd/2}" y="${y}" width="${sd}" height="${sd}" fill="${hot[2]}" stroke="#031827" stroke-width="2"/>`}
    [[120,TH],[540,TC]].forEach(([x,T])=>{const H=200,y0=380;h+=`<rect x="${x-8}" y="${y0-H}" width="16" height="${H}" rx="8" fill="#e8f6fa" opacity=".25"/><rect x="${x-5}" y="${y0-H*T/100}" width="10" height="${H*T/100}" fill="#ef4444"/><circle cx="${x}" cy="${y0+6}" r="11" fill="#ef4444"/><text x="${x}" y="${y0-H-10}" fill="#ecc987" font-size="15" text-anchor="middle" font-family="Inter">${T.toFixed(1)}°C</text>`});
    h+=`<text x="330" y="30" fill="#9fd8e0" font-size="15" text-anchor="middle" direction="rtl">${ph==='done'?'وصلا إلى الاتزان الحراري':(ph==='run'?'تنتقل الحرارة من الساخن إلى البارد...':'اضغطي «امزجي»')}</text>`;
    s.innerHTML=h;
    const ql=m1*hot[1]*(T1-f),qg=m2*4200*(f-T2);o.tf.textContent=f.toFixed(1)+' °C';o.ql.textContent=Math.round(ql).toLocaleString('en')+' J';o.qg.textContent=Math.round(qg).toLocaleString('en')+' J';o.c.textContent=Math.round(m1*hot[1])+' ، '+Math.round(m2*4200)+' J/°C'}
  reset();tick();return()=>cancelAnimationFrame(raf)}},

/* ---------------- linear expansion + bimetal ---------------- */
expand:{t:'مختبر التمدد الطولي والشريط المزدوج',s:'ΔL = α L ΔT',init(){
  const A={al:['ألمنيوم',24,'#cbd5e1'],cu:['نحاس',17,'#d97706'],st:['فولاذ',12,'#64748b'],gl:['زجاج',9,'#a5f3fc'],pb:['رصاص',29,'#94a3b8']};
  let dT=100,L=1,mode='bars',top='cu',bot='st';
  const s=svg('0 0 640 420');
  const c0=card('التجربة');const mb=btns(c0,[['قضبان مختلفة',b=>{mode='bars';[...mb.children].forEach(x=>x.classList.toggle('on',x===b));draw()},'on'],['شريط ثنائي المعدن',b=>{mode='bi';[...mb.children].forEach(x=>x.classList.toggle('on',x===b));draw()}]]);
  const c1=card('التسخين');slider(c1,'التغير في درجة الحرارة ΔT',-50,300,5,dT,'°C',v=>{dT=v;draw()});slider(c1,'الطول الأصلي L',0.5,3,0.1,L,'m',v=>{L=v;draw()});
  const c2=card('الشريط ثنائي المعدن');const sel=(lab,cur,cb)=>{const l=$('label',{},lab);const x=$('select',{style:'width:100%;height:44px;border-radius:12px;border:0;color:#031827;background:#eaf6fb;font-weight:700;font-size:16px;margin-top:4px;padding:0 10px'});Object.keys(A).forEach(k=>{const op=$('option',{value:k},A[k][0]);if(k===cur)op.selected=true;x.append(op)});x.onchange=()=>cb(x.value);l.append(x);c2.append(l)};
  sel('المعدن العلوي',top,v=>{top=v;draw()});sel('المعدن السفلي',bot,v=>{bot=v;draw()});
  const o=ro(card('القراءات'),[['a','أكبر ΔL'],['b','أصغر ΔL'],['bi','انحناء الشريط']]);
  sum(`<p>التمدد <span class="f">ΔL = αLΔT</span> يتناسب طردياً مع الطول الأصلي والتغير في درجة الحرارة ومعامل التمدد. عند <b>التبريد</b> (ΔT سالب) تنكمش القضبان.</p><p>في الشريط ثنائي المعدن <b>ينحني المعدن الأكبر تمدداً حول الأصغر</b> عند التسخين، وينحني بالعكس عند التبريد؛ وهذا أساس عمل الضابط الحراري.</p>`);
  function draw(){let h='';const ks=Object.keys(A);const d=k=>A[k][1]*1e-6*L*dT;const mx=Math.max(...ks.map(k=>Math.abs(d(k))))*1000||1,f=Math.min(8,(560-60-L*120-80)/mx);
    if(mode==='bars'){h+=`<line x1="60" x2="60" y1="40" y2="390" stroke="#ecc987" stroke-width="3"/><text x="60" y="30" fill="#9fd8e0" font-size="13" text-anchor="middle" direction="rtl">مثبتة هنا</text>`;
      ks.forEach((k,i)=>{const y=60+i*68,w=L*120,ex=d(k)*1000*f;h+=`<rect x="60" y="${y}" width="${w}" height="26" fill="${A[k][2]}" opacity=".35"/><rect x="60" y="${y}" width="${Math.max(4,w+ex)}" height="26" rx="3" fill="${A[k][2]}"/><text x="${60+w+ex+12}" y="${y+18}" fill="#ecc987" font-size="14" font-family="Inter">${(d(k)*1000).toFixed(2)} mm</text><text x="62" y="${y+44}" fill="#cfe9ef" font-size="13" direction="rtl" text-anchor="end">${A[k][0]} (α = ${A[k][1]}×10⁻⁶)</text>`});
      h+=`<text x="620" y="410" fill="#9fd8e0" font-size="12" text-anchor="start" direction="rtl">الزيادة مكبّرة ${Math.round(f*1000)} مرة لتظهر</text>`}
    else{const da=A[top][1]-A[bot][1],k=Math.max(-0.005,Math.min(0.005,da*dT*0.000006));/* curvature */const R=k===0?1e9:1/Math.abs(k),Lp=360,sg=Math.sign(k);
      const pts=(off)=>{let p='';for(let i=0;i<=40;i++){const s_=i/40*Lp,th=s_*k;const x=s_===0?0:(k===0?s_:Math.sin(th)/k),y=k===0?0:(1-Math.cos(th))/k;const nx=-Math.sin(th),ny=Math.cos(th);p+=(i?'L':'M')+(140+x+nx*off).toFixed(1)+' '+(200+y+ny*off).toFixed(1)}return p};
      h+=`<rect x="110" y="170" width="30" height="60" fill="#475569"/><path d="${pts(-7)}" stroke="${A[top][2]}" stroke-width="14" fill="none"/><path d="${pts(7)}" stroke="${A[bot][2]}" stroke-width="14" fill="none"/>`;
      h+=`<text x="140" y="140" fill="#cfe9ef" font-size="14" direction="rtl" text-anchor="end">علوي: ${A[top][0]} · سفلي: ${A[bot][0]}</text>`;
      h+=`<circle cx="520" cy="${dT>0&&da>0||dT<0&&da<0?140:260}" r="0"/>`}
    s.innerHTML=h;
    const sorted=ks.map(k=>[k,d(k)]).sort((a,b)=>b[1]-a[1]);o.a.textContent=A[sorted[0][0]][0];o.b.textContent=A[sorted[sorted.length-1][0]][0];
    const da=A[top][1]-A[bot][1];o.bi.textContent=da===0||dT===0?'مستقيم':((da*dT>0)?'نحو الأسفل':'نحو الأعلى')}
  draw();}},

/* ---------------- liquid expansion activity ---------------- */
flask:{t:'مختبر نشاط تمدد السوائل',s:'ينخفض الماء أولاً ثم يرتفع — التمدد الظاهري والحقيقي',init(){
  let tg=0,tl=0,heat=false,raf=0,time=0;const V=500,ag=9e-6,bl=2.1e-4,TUBE=0.5;/* cm² */
  const s=svg('0 0 640 420');
  const c1=card('التجربة');btns(c1,[['ضعي الدورق في الماء الساخن 🔥',()=>{heat=true}],['أعيديه باردًا',()=>{heat=false;tg=0;tl=0;time=0;draw()},'alt']]);
  const o=ro(card('القراءات'),[['g','حرارة الزجاج ↑'],['l','حرارة الماء ↑'],['h','تغير المستوى في الأنبوب'],['st','ماذا يحدث؟']]);
  sum(`<p>تصل الحرارة إلى <b>الزجاج أولاً</b> فيتمدد ويكبر حجم الدورق فـ<b>ينخفض</b> الماء قليلاً، ثم تصل إلى الماء فيتمدد أكثر من الزجاج فـ<b>يرتفع</b>.</p><p>ما نقيسه هو <b>التمدد الظاهري</b> وهو أقل من الحقيقي لأن الإناء تمدد أيضاً: <span class="f">β<sub>r</sub> = β<sub>v</sub> + 3α</span>.</p>`);
  function tick(){if(heat){time+=1;tg=Math.min(60,tg+60*(1-Math.exp(-time/40))*0.05+0.4);tl=Math.min(60,Math.max(0,(time-50))*0.25)}draw();raf=requestAnimationFrame(tick)}
  function draw(){const dVg=V*3*ag*tg,dVl=V*bl*tl,dh=(dVl-dVg)/TUBE*10;/* mm */
    const lvl=150-dh*4;
    let h=`<rect x="140" y="200" width="360" height="200" rx="10" fill="${heat?'#7f1d1d':'#0f3a56'}" opacity=".6"/><text x="320" y="392" fill="#fca5a5" font-size="14" text-anchor="middle" direction="rtl">${heat?'ماء ساخن 🔥':'ماء بدرجة الغرفة'}</text>`;
    h+=`<path d="M290 160 Q250 190 250 260 Q250 360 320 360 Q390 360 390 260 Q390 190 350 160V140H290Z" fill="#fb7185" stroke="#cfe9ef" stroke-width="${3+tg/40}"/><rect x="280" y="128" width="80" height="16" rx="4" fill="#334155"/>`;
    h+=`<rect x="312" y="20" width="16" height="112" fill="#e8f6fa" opacity=".25" stroke="#cfe9ef"/><rect x="314" y="${lvl}" width="12" height="${132-lvl}" fill="#fb7185"/><line x1="300" x2="350" y1="150" y2="150" stroke="#ecc987" stroke-width="2" stroke-dasharray="4 3"/><text x="356" y="154" fill="#ecc987" font-size="13" direction="rtl" text-anchor="start">العلامة</text>`;
    s.innerHTML=h;o.g.textContent='+'+tg.toFixed(1)+' °C';o.l.textContent='+'+tl.toFixed(1)+' °C';o.h.textContent=(dh>=0?'+':'')+dh.toFixed(1)+' mm';
    o.st.textContent=!heat?'لم يبدأ التسخين':(dh<0?'ينخفض: تمدد الزجاج أولاً':'يرتفع: تمدد الماء')}
  draw();tick();return()=>cancelAnimationFrame(raf)}},

/* ---------------- heating curve ---------------- */
phase:{t:'مختبر منحنى تسخين الجليد',s:'تثبت درجة الحرارة في أثناء الانصهار والغليان',init(){
  let m=1,P=2000,Q=0,run=false,raf=0;const ci=2093,cw=4200,cs=2010,Lf=335000,Lv=2260000,T0=-20,TE=120;
  const s=svg('0 0 640 420');
  const c1=card('التحكم');slider(c1,'الكتلة m',0.2,2,0.1,m,'kg',v=>{m=v;Q=0;draw()});slider(c1,'قدرة المسخن',500,5000,100,P,'W',v=>{P=v});
  btns(c1,[['سخّني ▶ / أوقفي ⏸',()=>{run=!run}],['من جديد',()=>{Q=0;run=false;draw()},'alt']]);
  const o=ro(card('القراءات'),[['T','درجة الحرارة'],['q','الحرارة المعطاة Q'],['st','الحالة'],['f','العلاقة الآن']]);
  sum(`<p>في المراحل المائلة ترتفع درجة الحرارة <span class="f">Q = mC<sub>p</sub>ΔT</span>، وفي المراحل الأفقية <b>تثبت</b> الدرجة لأن الحرارة تُصرف على تغيير الحالة: <span class="f">Q = mL<sub>f</sub></span> عند 0°C و <span class="f">Q = mL<sub>v</sub></span> عند 100°C.</p><p>لاحظي أن مرحلة الغليان هي <b>الأطول</b>: الحرارة الكامنة للتبخر كبيرة جداً.</p>`);
  const seg=()=>{const a=m*ci*(0-T0),b=a+m*Lf,c=b+m*cw*100,d=c+m*Lv,e=d+m*cs*(TE-100);return[a,b,c,d,e]};
  const state=q=>{const [a,b,c,d,e]=seg();if(q<a)return[T0+q/(m*ci),'جليد','Q = m C_ice ΔT'];if(q<b)return[0,'جليد + ماء (انصهار)','Q = m L_f'];if(q<c)return[(q-b)/(m*cw),'ماء','Q = m C_w ΔT'];if(q<d)return[100,'ماء + بخار (غليان)','Q = m L_v'];return[100+(q-d)/(m*cs),'بخار','Q = m C_steam ΔT']};
  function tick(){if(run){Q+=P*0.6*30;const e=seg()[4];if(Q>=e){Q=e;run=false}draw()}raf=requestAnimationFrame(tick)}
  function draw(){const e=seg()[4],GX=v=>70+v/e*540,GY=T=>360-(T-T0)/(TE-T0)*300;let h=`<path d="M70 40V360H620" stroke="#fff" fill="none" stroke-width="2"/>`;
    [0,100].forEach(T=>h+=`<line x1="70" x2="620" y1="${GY(T)}" y2="${GY(T)}" stroke="#0f3a56"/><text x="62" y="${GY(T)+5}" fill="#9fd8e0" font-size="13" text-anchor="end" font-family="Inter">${T}°C</text>`);
    h+=`<text x="62" y="${GY(T0)+5}" fill="#9fd8e0" font-size="13" text-anchor="end" font-family="Inter">${T0}</text><text x="620" y="384" fill="#fff" font-size="15" text-anchor="end" ${FT}>Q (J)</text><text x="76" y="34" fill="#fff" font-size="15" ${FT}>T (°C)</text>`;
    let p='';for(let i=0;i<=200;i++){const q=i/200*e;p+=(i?'L':'M')+GX(q).toFixed(1)+' '+GY(state(q)[0]).toFixed(1)}h+=`<path d="${p}" stroke="#2ad4c9" stroke-width="2" fill="none" opacity=".35" stroke-dasharray="5 4"/>`;
    let p2='';for(let i=0;i<=200;i++){const q=i/200*Q;p2+=(i?'L':'M')+GX(q).toFixed(1)+' '+GY(state(q)[0]).toFixed(1)}if(Q>0)h+=`<path d="${p2}" stroke="#ecc987" stroke-width="4" fill="none"/>`;
    const [T,st]=state(Q);h+=`<circle cx="${GX(Q)}" cy="${GY(T)}" r="7" fill="#ef4444"/>`;
    const [a,b,c,d]=seg();[[a/2,'جليد'],[(a+b)/2,'انصهار'],[(b+c)/2,'ماء'],[(c+d)/2,'غليان'],[(d+e)/2,'بخار']].forEach(([q,l])=>h+=`<text x="${GX(q)}" y="${GY(state(q)[0])-12}" fill="#9fd8e0" font-size="13" text-anchor="middle" direction="rtl">${l}</text>`);
    s.innerHTML=h;o.T.textContent=T.toFixed(1)+' °C';o.q.textContent=Math.round(Q).toLocaleString('en')+' J';o.st.textContent=st;o.f.textContent=state(Q)[2].replace('_ice','ice').replace('_f','f').replace('_w','w').replace('_v','v').replace('_steam','steam')}
  draw();tick();return()=>cancelAnimationFrame(raf)}},

/* ---------------- conduction ---------------- */
cond:{t:'مختبر التوصيل الحراري',s:'H = K A ΔT / L',init(){
  const K={ag:['فضة',406],cu:['نحاس أحمر',385],al:['ألمنيوم',210],br:['نحاس أصفر',109],fe:['حديد',79],gl:['زجاج',0.8],wd:['خشب',0.15]};
  let k='fe',L=50,A=1,dT=200,raf=0,ph=0;
  const s=svg('0 0 640 360');
  const c1=card('المادة');const sel=$('select',{style:'width:100%;height:44px;border-radius:12px;border:0;color:#031827;background:#eaf6fb;font-weight:700;font-size:16px;margin-top:4px;padding:0 10px'});Object.keys(K).forEach(x=>{const op=$('option',{value:x},K[x][0]+' (K = '+K[x][1]+')');if(x===k)op.selected=true;sel.append(op)});sel.onchange=()=>{k=sel.value;draw()};c1.append(sel);
  const c2=card('أبعاد الساق والحرارة');slider(c2,'الطول L',10,100,5,L,'cm',v=>{L=v;draw()});slider(c2,'مساحة المقطع A',0.5,5,0.5,A,'cm²',v=>{A=v;draw()});slider(c2,'فرق درجات الحرارة ΔT',20,300,10,dT,'°C',v=>{dT=v;draw()});
  const o=ro(card('القراءات'),[['g','الانحدار الحراري ΔT/L'],['H','المعدل الزمني H'],['e','طاقة تنتقل في دقيقة']]);
  sum(`<p><span class="f">H = KAΔT/L</span>: يزداد المعدل الزمني لانتقال الحرارة بزيادة <b>معامل التوصيل</b> و<b>المساحة</b> و<b>فرق درجات الحرارة</b>، ويقل بزيادة <b>الطول (السمك)</b>.</p><p>قارني الفضة بالخشب: الفرق أكثر من ألفي مرة! لهذا تُصنع المقابض من الخشب والأواني من المعادن.</p>`);
  function frame(){ph+=0.02;draw();raf=requestAnimationFrame(frame)}
  function draw(){const Kv=K[k][1],H=Kv*A*1e-4*dT/(L/100);const w=L*4.6,th=8+A*8,x0=90,y0=180-th/2;
    let h=`<defs><linearGradient id="cg"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#60a5fa"/></linearGradient></defs>`;
    h+=`<path d="M${x0-50} 260 q12-30 0-55 q-12-25 4-45 q16 22 4 45 q-12 25 4 55z" fill="#f97316"/><text x="${x0-44}" y="290" fill="#fca5a5" font-size="14" text-anchor="middle" font-family="Inter">${dT}°C</text>`;
    h+=`<rect x="${x0}" y="${y0-8}" width="${w}" height="${th+16}" fill="#475569" opacity=".5"/><rect x="${x0}" y="${y0}" width="${w}" height="${th}" fill="url(#cg)"/><rect x="${x0+w}" y="130" width="60" height="100" rx="8" fill="#e0f2fe"/><text x="${x0+w+30}" y="250" fill="#93c5fd" font-size="14" text-anchor="middle" font-family="Inter">0°C</text>`;
    const n=Math.max(1,Math.min(14,Math.round(Math.log10(H*100+1)*4)));for(let i=0;i<n;i++){const x=x0+((i/n+ph*Math.min(3,0.3+Math.log10(H+1)))%1)*w;h+=`<circle cx="${x}" cy="${180}" r="${3+Math.min(5,A)}" fill="#fde68a" opacity=".9"/>`}
    h+=`<text x="${x0+w/2}" y="${y0-20}" fill="#cfe9ef" font-size="15" text-anchor="middle" direction="rtl">${K[k][0]}</text><path d="M${x0} ${y0+th+30}H${x0+w}" stroke="#ecc987"/><text x="${x0+w/2}" y="${y0+th+48}" fill="#ecc987" font-size="15" text-anchor="middle" font-family="Inter">L = ${L} cm</text>`;
    s.innerHTML=h;o.g.textContent=Math.round(dT/(L/100)).toLocaleString('en')+' °C/m';o.H.textContent=(H<0.1?H.toFixed(4):H.toFixed(2))+' W';o.e.textContent=(H*60<1?(H*60).toFixed(3):Math.round(H*60).toLocaleString('en'))+' J'}
  frame();return()=>cancelAnimationFrame(raf)}},

/* ===== CHAPTER 5 ===== */
/* ---------------- photon energy ---------------- */
photon:{t:'مختبر لون الضوء وطاقة الفوتون',s:'f = c / λ ، E = h f',init(){
  let lam=555,ph=0,raf=0;const s=svg('0 0 640 400');
  const col=l=>{let r=0,g=0,b=0;if(l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else{r=1}
    let a=l<420?0.35+0.65*(l-380)/40:l>700?0.35+0.65*(750-l)/50:1;return `rgb(${Math.round(255*r*a)},${Math.round(255*g*a)},${Math.round(255*b*a)})`};
  const name=l=>l<450?'بنفسجي':l<495?'أزرق':l<570?'أخضر':l<590?'أصفر':l<620?'برتقالي':'أحمر';
  const c1=card('الطول الموجي');const L=slider(c1,'λ',380,750,1,lam,'nm',v=>{lam=v;draw()});
  btns(c1,[['بنفسجي 400',()=>L.set(400)],['أخضر 555',()=>L.set(555),'alt'],['600 nm',()=>L.set(600),'alt'],['أحمر 700',()=>L.set(700)]]);
  const o=ro(card('القراءات'),[['c','اللون'],['f','التردد f = c/λ'],['E','طاقة الفوتون E = hc/λ']]);
  sum(`<p>كلما <b>قصر الطول الموجي</b> زاد التردد <span class="f">f = c/λ</span> وزادت طاقة الفوتون <span class="f">E = hf</span>. لذلك فوتون البنفسجي أغنى بالطاقة من فوتون الأحمر.</p><p>جرّبي 400 nm (مثال 1) و555 nm (مثال 2) و600 nm (المسألة 5) وقارني بالحلول في الملزمة.</p>`);
  const sup=n=>String(n).split('').map(ch=>'⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(ch)]).join('');
  const sci=(v,d=2)=>{const e=Math.floor(Math.log10(Math.abs(v)));return (v/10**e).toFixed(d)+' × 10'+sup(e)};
  function draw(){const c=col(lam),wl=lam/5.2;let h='';
    h+=`<rect x="40" y="40" width="560" height="200" rx="14" fill="#031827" stroke="#0e3a52"/>`;
    let p='';for(let x=0;x<=540;x+=3){const y=140+70*Math.sin(2*Math.PI*(x/wl)-ph);p+=(x?'L':'M')+(50+x)+' '+y.toFixed(1)}
    h+=`<path d="${p}" stroke="${c}" stroke-width="4" fill="none"/>`;
    const x1=50+wl*1.25,x2=x1+wl;h+=`<path d="M${x1} 76V58M${x2} 76V58M${x1} 64H${x2}" stroke="#ecc987" stroke-width="2"/><text x="${(x1+x2)/2}" y="54" fill="#ecc987" font-size="16" text-anchor="middle" ${FT}>λ = ${lam} nm</text>`;
    h+=`<defs><linearGradient id="spc"><stop offset="0" stop-color="${col(380)}"/><stop offset=".14" stop-color="${col(432)}"/><stop offset=".3" stop-color="${col(491)}"/><stop offset=".45" stop-color="${col(546)}"/><stop offset=".55" stop-color="${col(583)}"/><stop offset=".7" stop-color="${col(639)}"/><stop offset=".85" stop-color="${col(694)}"/><stop offset="1" stop-color="${col(750)}"/></linearGradient></defs>`;
    h+=`<rect x="40" y="290" width="560" height="34" rx="6" fill="url(#spc)"/>`;const mx=40+(lam-380)/370*560;
    h+=`<path d="M${mx} 284l-8-14h16z" fill="#fff"/><rect x="${mx-2}" y="286" width="4" height="42" fill="#fff"/>`;
    h+=`<text x="40" y="350" fill="#9fd8e0" font-size="13" font-family="Inter">380 nm</text><text x="600" y="350" fill="#9fd8e0" font-size="13" text-anchor="end" font-family="Inter">750 nm</text>`;
    h+=`<text x="320" y="378" fill="#9fd8e0" font-size="13" text-anchor="middle" direction="rtl">⟵ طاقة أكبر وتردد أعلى ... طاقة أقل وتردد أدنى ⟶</text>`;
    s.innerHTML=h;const f=3e8/(lam*1e-9),E=6.63e-34*f;o.c.textContent=name(lam);o.c.style.color=c;o.f.textContent=sci(f)+' Hz';o.E.textContent=sci(E,3)+' J'}
  function tick(){ph+=0.12;draw();raf=requestAnimationFrame(tick)}
  draw();tick();return()=>cancelAnimationFrame(raf)}},

/* ---------------- aperture / Huygens ---------------- */
huyg:{t:'مختبر الفتحة ومبدأ هايجنز',s:'d ≫ λ ، d ≈ λ ، d ≪ λ',init(){
  let q=6,ph=0,raf=0,wv=true;const s=svg('0 0 640 420');const LP=30,BX=250,CY=210;
  const c1=card('قطر الفتحة مقارنةً بطول الموجة');const Q=slider(c1,'d / λ',0.1,8,0.1,q,'',v=>{q=v});
  btns(c1,[['d ≫ λ',()=>Q.set(8)],['d ≈ λ',()=>Q.set(1),'alt'],['d ≪ λ',()=>Q.set(0.1)]]);
  btns(card('العرض'),[['إظهار/إخفاء المويجات',()=>{wv=!wv},'alt']]);
  const o=ro(card('القراءات'),[['c','الحالة'],['r','سلوك الضوء بعد الفتحة']]);
  sum(`<p>حسب <b>مبدأ هايجنز</b> كل نقطة في الفتحة مصدر لمويجات كروية، وجبهة الموجة الجديدة هي <b>السطح المماس</b> لها.</p><p>فتحة واسعة <span class="f">(d ≫ λ)</span>: جبهة مستوية تقريباً فيستمر الضوء مستقيماً. فتحة بقدر الطول الموجي: ينتشر بجميع الاتجاهات. فتحة ضيقة جداً <span class="f">(d ≪ λ)</span>: تصبح <b>مصدراً نقطياً</b>.</p>`);
  function draw(){const d=Math.max(3,q*LP),y1=CY-d/2,y2=CY+d/2;let h=`<defs><clipPath id="hc"><rect x="${BX}" y="20" width="370" height="380"/></clipPath></defs><rect x="20" y="20" width="600" height="380" rx="12" fill="#062238"/>`;
    const sh=(ph%LP);for(let x=30+sh;x<BX;x+=LP)h+=`<path d="M${x} 30V390" stroke="#2ad4c9" stroke-width="2.5" opacity=".9"/>`;
    h+=`<rect x="${BX-6}" y="20" width="12" height="${y1-20}" fill="#cbd5e1"/><rect x="${BX-6}" y="${y2}" width="12" height="${400-y2}" fill="#cbd5e1"/>`;
    const op=q<1?0.35+0.65*q:1;let g='';for(let r=sh;r<380;r+=LP){if(r<2)continue;
      const ao=q<=1?op:Math.max(0.12,1-(q-1)/3);
      g+=`<path d="M${BX+r} ${y1}V${y2}" stroke="#2ad4c9" stroke-width="2.5" fill="none" opacity="${op}"/><path d="M${BX} ${y1-r}A${r} ${r} 0 0 1 ${BX+r} ${y1}M${BX+r} ${y2}A${r} ${r} 0 0 1 ${BX} ${y2+r}" stroke="#2ad4c9" stroke-width="2.5" fill="none" opacity="${ao}"/>`}
    h+=`<g clip-path="url(#hc)">${g}</g>`;
    if(wv){const n=Math.max(1,Math.min(7,Math.round(d/LP)+1));for(let i=0;i<n;i++){const y=n==1?CY:y1+i*(d/(n-1));h+=`<circle cx="${BX}" cy="${y}" r="4" fill="#ecc987"/><circle cx="${BX}" cy="${y}" r="${LP*0.9}" fill="none" stroke="#ecc987" stroke-dasharray="3 3" opacity=".7"/>`}}
    h+=`<text x="${BX-14}" y="${CY+5}" fill="#ecc987" font-size="15" text-anchor="end" ${FT}>d</text><text x="40" y="44" fill="#9fd8e0" font-size="14" ${FT}>λ</text><path d="M${30+sh} 52H${30+sh+LP}" stroke="#9fd8e0"/>`;
    s.innerHTML=h;
    o.c.textContent=q>=3?'d ≫ λ':q>=0.5?'d ≈ λ':'d ≪ λ';
    o.r.textContent=q>=3?'يستمر بخط مستقيم':q>=0.5?'ينتشر في جميع الاتجاهات':'الفتحة مصدر نقطي'}
  function tick(){ph+=0.6;draw();raf=requestAnimationFrame(tick)}
  draw();tick();return()=>cancelAnimationFrame(raf)}},

/* ---------------- inverse square ---------------- */
inv:{t:'مختبر قانون التربيع العكسي',s:'E = I / r²',init(){
  let r=1,I=36;const s=svg('0 0 640 420');
  const c1=card('التحكم');const Rr=slider(c1,'بعد الشاشة r',1,3,0.1,r,'m',v=>{r=v;draw()});slider(c1,'قوة إضاءة المصدر I',4,200,4,I,'cd',v=>{I=v;draw()});
  btns(c1,[['r = 1 m',()=>Rr.set(1)],['r = 2 m',()=>Rr.set(2),'alt'],['r = 3 m',()=>Rr.set(3)]]);
  const o=ro(card('القراءات'),[['A','المساحة المضاءة'],['E','شدة الاستضاءة E = I/r²'],['k','مقارنةً بـ r = 1 m']]);
  sum(`<p>السيل الضوئي المار من الفتحة <b>ثابت</b>، لكن المساحة المضاءة تكبر مع <span class="f">r²</span>: عند ضعف البعد تصبح المساحة <b>4</b> أمثالها فتقل الاستضاءة إلى <b>¼</b>، وعند ثلاثة أمثاله تصبح <b>9</b> أمثالها فتقل إلى <b>⅑</b>.</p><p><span class="f">E₁/E₂ = r₂²/r₁²</span></p>`);
  function draw(){const X0=60,K=170,xs=X0+r*K,half=22*r;const E=I/(r*r),rel=1/(r*r);
    let h=`<rect x="20" y="20" width="600" height="380" rx="12" fill="#031827"/>`;
    h+=`<path d="M${X0} 200L${xs} ${200-half}V${200+half}Z" fill="#fde047" opacity="${0.08+0.25*rel}"/>`;
    h+=`<path d="M${X0} 200L${X0+K*3} ${200-66}M${X0} 200L${X0+K*3} ${200+66}" stroke="#fde047" stroke-dasharray="4 5" opacity=".35"/>`;
    h+=`<circle cx="${X0}" cy="200" r="12" fill="#fde047"/><circle cx="${X0}" cy="200" r="22" fill="#fde047" opacity=".25"/>`;
    h+=`<rect x="${X0+K*0.55}" y="80" width="6" height="${200-22*0.55-80}" fill="#94a3b8"/><rect x="${X0+K*0.55}" y="${200+22*0.55}" width="6" height="${320-200-22*0.55}" fill="#94a3b8"/>`;
    [1,2,3].forEach(m=>{const x=X0+m*K;h+=`<path d="M${x} 360V372" stroke="#64748b"/><text x="${x}" y="390" fill="#64748b" font-size="13" text-anchor="middle" font-family="Inter">${m} m</text>`});
    h+=`<path d="M${X0} 366H${X0+3*K}" stroke="#64748b"/>`;
    h+=`<rect x="${xs-3}" y="60" width="6" height="280" fill="#e2e8f0"/><rect x="${xs-3}" y="${200-half}" width="6" height="${2*half}" fill="#fde047" opacity="${Math.min(1,0.25+0.75*rel)}"/>`;
    const sq=22*r*1.8;h+=`<rect x="${560-sq/2}" y="${120-sq/2}" width="${sq}" height="${sq}" fill="#fde047" opacity="${Math.min(1,0.15+0.85*rel)}" stroke="#ecc987"/><text x="560" y="${120+sq/2+20}" fill="#ecc987" font-size="13" text-anchor="middle" direction="rtl">على الشاشة</text>`;
    h+=`<text x="${(X0+xs)/2}" y="352" fill="#ecc987" font-size="15" text-anchor="middle" ${FT}>r = ${r.toFixed(1)} m</text>`;
    s.innerHTML=h;o.A.textContent=(r*r).toFixed(2)+' × A₁';o.E.textContent=E.toFixed(2)+' Lux';o.k.textContent=rel>=0.999?'نفسها':(r*r).toFixed(2)+'/1 ⇐ تقل إلى '+(rel*100).toFixed(0)+'%'}
  draw()}},

/* ---------------- photometer ---------------- */
photom:{t:'مختبر الفوتوميتر بين مصباحين',s:'I₁ / r₁² = I₂ / r₂²',init(){
  let I1=9,I2=1,d=1,x=0.5;const s=svg('0 0 640 400');
  const c1=card('المصباحان');slider(c1,'قوة إضاءة الأول I₁',1,150,1,I1,'cd',v=>{I1=v;draw()});slider(c1,'قوة إضاءة الثاني I₂',1,150,1,I2,'cd',v=>{I2=v;draw()});const D=slider(c1,'المسافة بين المصباحين d',0.5,4,0.1,d,'m',v=>{d=v;if(x>d-0.05)X.set(+(d/2).toFixed(2));X.el.max=d-0.05;draw()});
  const c2=card('موضع الفوتوميتر');const X=slider(c2,'بعده عن الأول r₁',0.05,0.95,0.01,x,'m',v=>{x=v;draw()});
  btns(c2,[['أوجدي موضع التساوي',()=>{const r=d*Math.sqrt(I1)/(Math.sqrt(I1)+Math.sqrt(I2));X.set(+r.toFixed(2))}],['المسألة 1',()=>{setAll(9,1,1)},'alt'],['المثال 2',()=>{setAll(32,128,1.8)},'alt']]);
  const P1=c1.querySelectorAll('input')[0],P2=c1.querySelectorAll('input')[1];
  function setAll(a,b,dd){P1.value=a;P1.dispatchEvent(new Event('input'));P2.value=b;P2.dispatchEvent(new Event('input'));D.set(dd);X.set(+(dd/2).toFixed(2))}
  const o=ro(card('القراءات'),[['e1','E₁ = I₁/r₁²'],['e2','E₂ = I₂/r₂²'],['st','الحالة']]);
  sum(`<p>عند التساوي <span class="f">I₁/r₁² = I₂/r₂²</span> ومنها <span class="f">r₁ = d·√I₁ / (√I₁ + √I₂)</span>.</p><p>لاحظي أن الفوتوميتر يستقر <b>أقرب إلى المصباح الأضعف</b>.</p>`);
  function draw(){const L=70,Rx=570,px=L+(x/d)*(Rx-L),r1=x,r2=d-x,E1=I1/(r1*r1),E2=I2/(r2*r2),eq=Math.abs(E1-E2)/Math.max(E1,E2)<0.02;
    const b=v=>Math.min(1,0.15+0.85*v/Math.max(E1,E2));let h=`<rect x="20" y="20" width="600" height="360" rx="12" fill="#031827"/><rect x="40" y="270" width="560" height="10" rx="4" fill="#475569"/>`;
    const lamp=(cx,I)=>{const rr=10+Math.sqrt(I)*2.2;return `<circle cx="${cx}" cy="180" r="${rr+18}" fill="#fde047" opacity=".18"/><circle cx="${cx}" cy="180" r="${rr}" fill="#fef9c3" stroke="#a16207"/><rect x="${cx-7}" y="${180+rr}" width="14" height="${90-rr}" fill="#64748b"/>`};
    h+=lamp(L,I1)+lamp(Rx,I2);
    h+=`<rect x="${px-14}" y="140" width="12" height="80" fill="#fde047" opacity="${b(E1)}" stroke="#94a3b8"/><rect x="${px+2}" y="140" width="12" height="80" fill="#fde047" opacity="${b(E2)}" stroke="#94a3b8"/><rect x="${px-4}" y="220" width="8" height="50" fill="#94a3b8"/>`;
    h+=`<path d="M${L} 310H${px}M${px} 310H${Rx}" stroke="#ecc987"/><path d="M${L} 302V318M${px} 302V318M${Rx} 302V318" stroke="#ecc987"/>`;
    h+=`<text x="${(L+px)/2}" y="336" fill="#ecc987" font-size="15" text-anchor="middle" ${FT}>r₁ = ${r1.toFixed(2)} m</text><text x="${(px+Rx)/2}" y="336" fill="#ecc987" font-size="15" text-anchor="middle" ${FT}>r₂ = ${r2.toFixed(2)} m</text>`;
    h+=`<text x="${L}" y="${120-Math.sqrt(I1)*2.2}" fill="#cfe9ef" font-size="15" text-anchor="middle" ${FT}>I₁ = ${I1}</text><text x="${Rx}" y="${120-Math.sqrt(I2)*2.2}" fill="#cfe9ef" font-size="15" text-anchor="middle" ${FT}>I₂ = ${I2}</text>`;
    h+=`<text x="320" y="56" fill="${eq?'#4ade80':'#9fd8e0'}" font-size="16" text-anchor="middle" direction="rtl">${eq?'✓ تساوت شدة الاستضاءة على الوجهين':'حرّكي الفوتوميتر حتى يتساوى الوجهان'}</text>`;
    s.innerHTML=h;o.e1.textContent=E1.toFixed(1)+' Lux';o.e2.textContent=E2.toFixed(1)+' Lux';o.st.textContent=eq?'متساويتان':(E1>E2?'الوجه الأول أشد':'الوجه الثاني أشد')}
  X.el.max=d-0.05;draw()}},

/* ---------------- ch6: reflection ---------------- */
refl:{t:'مختبر قانون الانعكاس',s:'θ₁ = θ₁′ — نشاط الليزر والمرآة والمنقلة',init(){
  let th=35,showN=true;const s=svg('0 0 640 420');const O=[320,330],R=250;
  const P=(phi,L)=>[O[0]+L*Math.cos(phi*Math.PI/180),O[1]+L*Math.sin(phi*Math.PI/180)];
  const arc=(r,a,b,col)=>{const p=P(a,r),q=P(b,r);return `<path d="M${p[0]} ${p[1]}A${r} ${r} 0 0 ${b>a?1:0} ${q[0]} ${q[1]}" stroke="${col}" stroke-width="2" fill="none"/>`};
  const c1=card('الليزر');const A=slider(c1,'زاوية السقوط θ₁',0,85,1,th,'°',v=>{th=v;draw()});
  btns(c1,[['25°',()=>A.set(25)],['30°',()=>A.set(30)],['35°',()=>A.set(35)],['40°',()=>A.set(40)],['العمود المقام',b=>{showN=!showN;b.classList.toggle('on',showN);draw()},'alt on']]);
  const o=ro(card('القراءات'),[['i','زاوية السقوط θ₁'],['r','زاوية الانعكاس θ₁′'],['d','الزاوية بين الشعاعين']]);
  const c3=card('جدول القراءات');const tb=$('div',{style:'font:600 15px Inter,"IBM Plex Sans Arabic";line-height:1.9'});c3.append(tb);const rows=[];
  btns(c3,[['سجّلي القراءة',()=>{if(!rows.includes(th)){rows.push(th);rows.sort((a,b)=>a-b)}tab()}],['مسح',()=>{rows.length=0;tab()},'alt']]);
  function tab(){tb.innerHTML=rows.length?rows.map(x=>`θ₁ = ${x}° ⇐ θ₁′ = ${x}° ✓`).join('<br>'):'<span style="opacity:.7">سجّلي عدة زوايا كما في جدول 1 في الكتاب</span>'}
  sum(`<p>مهما غيّرتِ زاوية السقوط تبقى <b>زاوية الانعكاس مساوية لها</b> <span class="f">(θ₁ = θ₁′)</span>، والشعاعان والعمود المقام في <b>مستوٍ واحد</b> (مستوى الورقة).</p><p>عند السقوط العمودي <span class="f">(θ₁ = 0)</span> يرتد الشعاع على نفسه.</p>`);
  function draw(){let h=`<rect x="20" y="20" width="600" height="380" rx="12" fill="#031827"/>`;
    h+=`<path d="M${O[0]-R} ${O[1]}A${R} ${R} 0 0 1 ${O[0]+R} ${O[1]}Z" fill="#fde68a" opacity=".12" stroke="#d6a956"/>`;
    for(let d=0;d<=180;d+=5){const p=P(-d,R),q=P(-d,R-(d%30?8:16));h+=`<path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}" stroke="#d6a956" opacity=".7"/>`;
      if(d%30==0&&d!=90&&d!=0&&d!=180){const t=P(-d,R-32);h+=`<text x="${t[0]}" y="${t[1]+5}" fill="#d6a956" font-size="13" text-anchor="middle" font-family="Inter">${Math.abs(90-d)}°</text>`}}
    h+=`<rect x="${O[0]-280}" y="${O[1]}" width="560" height="12" fill="#94a3b8"/><path d="M${O[0]-280} ${O[1]}H${O[0]+280}" stroke="#e2e8f0" stroke-width="3"/>`;
    h+=`<text x="${O[0]}" y="${O[1]+40}" fill="#cbd5e1" font-size="15" text-anchor="middle" direction="rtl">مرآة مستوية</text>`;
    if(showN)h+=`<path d="M${O[0]} ${O[1]}V${O[1]-R}" stroke="#94a3b8" stroke-dasharray="6 5" stroke-width="1.5"/>`;
    const a=P(-90-th,R-6),b=P(-90+th,R-6);
    h+=`<path d="M${a[0]} ${a[1]}L${O[0]} ${O[1]}" stroke="#ef4444" stroke-width="4"/><path d="M${O[0]} ${O[1]}L${b[0]} ${b[1]}" stroke="#f97316" stroke-width="4"/>`;
    const am=P(-90-th,R*0.5),bm=P(-90+th,R*0.5);
    h+=`<circle cx="${am[0]}" cy="${am[1]}" r="6" fill="#ef4444"/><circle cx="${bm[0]}" cy="${bm[1]}" r="6" fill="#f97316"/>`;
    if(th>0){h+=arc(70,-90-th,-90,'#fca5a5')+arc(84,-90,-90+th,'#fdba74');
      const li=th<22?[O[0]-80,O[1]-150]:P(-90-th/2,104),lr=th<22?[O[0]+80,O[1]-150]:P(-90+th/2,118);
      h+=`<text x="${li[0]}" y="${li[1]+6}" fill="#fca5a5" font-size="17" text-anchor="middle" ${FT}>θ₁ = ${th}°</text><text x="${lr[0]}" y="${lr[1]+6}" fill="#fdba74" font-size="17" text-anchor="middle" ${FT}>θ₁′ = ${th}°</text>`}
    h+=`<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#ecc987"/>`;
    h+=`<text x="600" y="52" fill="#9fd8e0" font-size="15" text-anchor="start" direction="rtl">${th==0?'سقوط عمودي: يرتد الشعاع على نفسه':'الشعاع الساقط (أحمر) والمنعكس (برتقالي)'}</text>`;
    s.innerHTML=h;o.i.textContent=th+'°';o.r.textContent=th+'°';o.d.textContent=(2*th)+'°'}
  tab();draw()}},

/* ---------------- ch6: Snell ---------------- */
snell:{t:'مختبر قانون سنيل',s:'n₁ sin θ₁ = n₂ sin θ₂',init(){
  const M=[['الفراغ',1],['الهواء',1.00029],['الماء',1.33],['الأسيتون',1.36],['رابع كلوريد الكاربون',1.46],['الكليسرين',1.47],['زجاج (1.5)',1.5],['زجاج شبابيك',1.52],['كلوريد الصوديوم',1.54],['الزركون',1.92],['الماس',2.42]];
  let m1=1,m2=2,th=60;const s=svg('0 0 640 440');const O=[320,220];
  const P=(phi,L)=>[O[0]+L*Math.cos(phi*Math.PI/180),O[1]+L*Math.sin(phi*Math.PI/180)];
  const arc=(r,a,b,col)=>{const p=P(a,r),q=P(b,r);return `<path d="M${p[0]} ${p[1]}A${r} ${r} 0 0 ${b>a?1:0} ${q[0]} ${q[1]}" stroke="${col}" stroke-width="2" fill="none"/>`};
  const ray=(a,b,col,w,op)=>{const mx=a[0]+(b[0]-a[0])*.55,my=a[1]+(b[1]-a[1])*.55,an=Math.atan2(b[1]-a[1],b[0]-a[0]);const p1=[mx+11*Math.cos(an+2.7),my+11*Math.sin(an+2.7)],p2=[mx+11*Math.cos(an-2.7),my+11*Math.sin(an-2.7)];
    return `<g opacity="${op}"><path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${col}" stroke-width="${w}"/><path d="M${mx} ${my}L${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}Z" fill="${col}"/></g>`};
  const c1=card('الوسطان (من جدول 2)');
  const mk=(lbl,init,cb)=>{const l=$('label',{},lbl);const sel=$('select',{style:'width:100%;height:44px;border-radius:12px;border:0;color:#031827;background:#eaf6fb;font:700 16px Inter,"IBM Plex Sans Arabic";margin-top:4px;padding:0 10px'});M.forEach((x,i)=>sel.append(new Option(x[0]+' · n = '+x[1],i)));sel.value=init;sel.onchange=()=>{cb(+sel.value);draw()};l.append(sel);c1.append(l);return sel};
  const S1=mk('الوسط الأول (يأتي منه الضوء)',m1,v=>m1=v),S2=mk('الوسط الثاني',m2,v=>m2=v);
  const A=slider(c1,'زاوية السقوط θ₁',0,89,0.5,th,'°',v=>{th=v;draw()});
  const set=(a,b,t)=>{m1=a;m2=b;S1.value=a;S2.value=b;A.set(t)};
  btns(c1,[['مثال 2: هواء ← ماء 60°',()=>set(1,2,60)],['مسألة 6: هواء ← زجاج 30°',()=>set(1,6,30),'alt'],['اعكسي الاتجاه',()=>set(m2,m1,th),'alt']]);
  const o=ro(card('القراءات'),[['rel','₁n₂ = n₂ / n₁'],['t2','زاوية الانكسار θ₂'],['v1','سرعة الضوء في الوسط الأول v₁'],['v2','سرعة الضوء في الوسط الثاني v₂'],['l1','طول موجة ضوء الصوديوم λ₁'],['l2','طول موجته في الثاني λ₂'],['st','ماذا يحدث؟']]);
  sum(`<p>إلى وسط معامله <b>أكبر</b>: يقترب الشعاع من العمود وتقل السرعة والطول الموجي.</p><p>إلى وسط معامله <b>أصغر</b>: يبتعد عن العمود، وقد ينعكس كلياً إذا تجاوزت <span class="f">θ₁</span> الزاوية الحرجة.</p><p><span class="f">v = c / n</span> ، <span class="f">λ = λ₀ / n</span> والتردد ثابت.</p>`);
  function draw(){const n1=M[m1][1],n2=M[m2][1],x=n1*Math.sin(th*Math.PI/180)/n2,tir=x>1;const t2=tir?null:Math.asin(x)*180/Math.PI;
    const shade=n=>Math.min(.55,.04+.33*(n-1));
    let h=`<rect x="20" y="20" width="600" height="400" rx="12" fill="#031827"/><rect x="20" y="20" width="600" height="200" fill="#2ad4c9" opacity="${shade(n1)}"/><rect x="20" y="220" width="600" height="200" fill="#2ad4c9" opacity="${shade(n2)}"/><path d="M20 220H620" stroke="#9fd8e0" stroke-width="2"/>`;
    h+=`<text x="604" y="48" fill="#e8f6fa" font-size="16" font-weight="700" text-anchor="start" direction="rtl">${M[m1][0]}</text><text x="604" y="404" fill="#e8f6fa" font-size="16" font-weight="700" text-anchor="start" direction="rtl">${M[m2][0]}</text>`;
    h+=`<text x="36" y="48" fill="#cfe9ef" font-size="16" ${FT}>n₁ = ${n1}</text><text x="36" y="404" fill="#cfe9ef" font-size="16" ${FT}>n₂ = ${n2}</text>`;
    h+=`<path d="M${O[0]} 32V408" stroke="#94a3b8" stroke-dasharray="6 5" stroke-width="1.5"/>`;
    const a=P(-90-th,185);h+=ray(a,O,'#ef4444',4,1);
    const Rf=tir?1:(()=>{const ci=Math.cos(th*Math.PI/180),ct=Math.cos(t2*Math.PI/180);const rs=((n1*ci-n2*ct)/(n1*ci+n2*ct))**2,rp=((n1*ct-n2*ci)/(n1*ct+n2*ci))**2;return (rs+rp)/2})();
    h+=ray(O,P(-90+th,185),'#f97316',tir?4:2.5,Math.max(.25,Math.min(1,Rf*3)));
    if(!tir){h+=ray(O,P(90-t2,185),'#ef4444',4,1);if(t2>0.5){h+=arc(62,90-t2,90,'#fca5a5');const q=P(90-t2*0.45,98);h+=`<text x="${q[0]}" y="${q[1]+6}" fill="#fecaca" font-size="17" text-anchor="middle" ${FT}>θ₂ = ${t2.toFixed(1)}°</text>`}
      const g=P(90-th,175),g0=P(90-th,122);h+=`<path d="M${g0[0]} ${g0[1]}L${g[0]} ${g[1]}" stroke="#94a3b8" stroke-dasharray="4 5" opacity=".6"/>`}
    else h+=`<text x="320" y="330" fill="#fca5a5" font-size="19" font-weight="700" text-anchor="middle" direction="rtl">انعكاس كلي داخلي: لا يوجد شعاع منكسر</text>`;
    if(th>0.5){h+=arc(56,-90-th,-90,'#fca5a5');const q=P(-90-th*0.5,92);h+=`<text x="${q[0]}" y="${q[1]+6}" fill="#fecaca" font-size="17" text-anchor="middle" ${FT}>θ₁ = ${th}°</text>`}
    h+=`<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#ecc987"/>`;
    s.innerHTML=h;o.rel.textContent=(n2/n1).toFixed(3);o.t2.textContent=tir?'لا يوجد':t2.toFixed(2)+'°';
    o.v1.textContent=(3/n1).toFixed(2)+' × 10⁸ m/s';o.v2.textContent=(3/n2).toFixed(2)+' × 10⁸ m/s';o.l1.textContent=(589/n1).toFixed(0)+' nm';o.l2.textContent=(589/n2).toFixed(0)+' nm';
    o.st.textContent=tir?'انعكاس كلي داخلي':Math.abs(n1-n2)<1e-6||th==0?'لا ينكسر':(n2>n1?'يقترب من العمود':'يبتعد عن العمود')}
  draw()}},

/* ---------------- ch6: critical angle / TIR ---------------- */
tir:{t:'مختبر الزاوية الحرجة والانعكاس الكلي',s:'sin θc = n₂ / n₁ ، n = 1 / sin θc',init(){
  const D=[['زجاج شبابيك',1.52],['الماء',1.33],['زجاج (1.5)',1.5],['الزركون',1.92],['الماس',2.42]];
  let k=0,th=30;const s=svg('0 0 640 440');const O=[320,190];
  const P=(phi,L)=>[O[0]+L*Math.cos(phi*Math.PI/180),O[1]+L*Math.sin(phi*Math.PI/180)];
  const arc=(r,a,b,col)=>{const p=P(a,r),q=P(b,r);return `<path d="M${p[0]} ${p[1]}A${r} ${r} 0 0 ${b>a?1:0} ${q[0]} ${q[1]}" stroke="${col}" stroke-width="2" fill="none"/>`};
  const c1=card('الوسط الأكثف (نصف أسطوانة)');const sel=$('select',{style:'width:100%;height:44px;border-radius:12px;border:0;color:#031827;background:#eaf6fb;font:700 16px Inter,"IBM Plex Sans Arabic";margin-top:4px;padding:0 10px'});D.forEach((x,i)=>sel.append(new Option(x[0]+' · n = '+x[1],i)));sel.onchange=()=>{k=+sel.value;draw()};c1.append(sel);
  const A=slider(c1,'زاوية السقوط داخل الوسط θ₁',0,85,0.1,th,'°',v=>{th=v;draw()});
  const tc=()=>Math.asin(1/D[k][1])*180/Math.PI;
  btns(c1,[['عند الحرجة تماماً',()=>A.set(+tc().toFixed(1))],['أقل منها',()=>A.set(+Math.max(0,tc()-15).toFixed(1)),'alt'],['أكبر منها',()=>A.set(+Math.min(85,tc()+12).toFixed(1)),'alt']]);
  const o=ro(card('القراءات'),[['c','الزاوية الحرجة θc'],['t2','زاوية الانكسار في الهواء'],['R','نسبة الضوء المنعكس'],['st','الحالة']]);
  sum(`<p>كلما كبرت زاوية السقوط داخل الوسط الأكثف ابتعد المنكسر عن العمود وضعُف، وقوي المنعكس.</p><p>عند <span class="f">θ₁ = θc</span> يخرج المنكسر مماساً للسطح <span class="f">(θ₂ = 90°)</span>، وبعدها <b>ينعكس الضوء كله</b>.</p><p>جرّبي الماس: زاويته الحرجة صغيرة جداً (حوالي <span class="f">24.4°</span>) ولهذا يتألق.</p>`);
  function draw(){const n=D[k][1],c=tc(),x=n*Math.sin(th*Math.PI/180),tir=x>=1;const t2=tir?90:Math.asin(x)*180/Math.PI;
    let R=1;if(!tir){const ci=Math.cos(th*Math.PI/180),ct=Math.cos(t2*Math.PI/180);const rs=((n*ci-ct)/(n*ci+ct))**2,rp=((n*ct-ci)/(n*ct+ci))**2;R=(rs+rp)/2}
    let h=`<rect x="20" y="20" width="600" height="400" rx="12" fill="#031827"/>`;
    h+=`<path d="M${O[0]-210} ${O[1]}A210 210 0 0 0 ${O[0]+210} ${O[1]}Z" fill="#2ad4c9" opacity="${.12+.12*(n-1.33)}" stroke="#9fd8e0" stroke-width="2"/>`;
    h+=`<text x="604" y="48" fill="#e8f6fa" font-size="16" font-weight="700" text-anchor="start" direction="rtl">الهواء</text><text x="604" y="404" fill="#e8f6fa" font-size="16" font-weight="700" text-anchor="start" direction="rtl">${D[k][0]}</text>`;
    h+=`<path d="M${O[0]} 32V408" stroke="#94a3b8" stroke-dasharray="6 5" stroke-width="1.5"/>`;
    const a=P(90+th,205);h+=`<path d="M${a[0]} ${a[1]}L${O[0]} ${O[1]}" stroke="#ef4444" stroke-width="4"/>`;
    const r=P(90-th,205);h+=`<path d="M${O[0]} ${O[1]}L${r[0]} ${r[1]}" stroke="#f97316" stroke-width="${tir?4:1.5+2.5*R}" opacity="${Math.max(.25,Math.min(1,R*2.5))}"/>`;
    if(!tir||Math.abs(th-c)<0.05){const b=P(-90+t2,160);h+=`<path d="M${O[0]} ${O[1]}L${b[0]} ${b[1]}" stroke="#ef4444" stroke-width="${Math.max(1.2,4*(1-R))}" opacity="${Math.max(.3,1-R)}"/>`;
      if(t2>3&&t2<86){h+=arc(54,-90,-90+t2,'#fca5a5');const q=P(-90+t2*0.5,88);h+=`<text x="${q[0]}" y="${q[1]+6}" fill="#fecaca" font-size="16" text-anchor="middle" ${FT}>θ₂ = ${t2.toFixed(1)}°</text>`}}
    if(th>1){h+=arc(52,90,90+th,'#fca5a5');const q=P(90+th*0.5,84);h+=`<text x="${q[0]}" y="${q[1]+6}" fill="#fecaca" font-size="16" text-anchor="middle" ${FT}>θ₁ = ${th.toFixed(1)}°</text>`}
    const cc=P(90+c,200),c0=P(90+c,112);h+=`<path d="M${c0[0]} ${c0[1]}L${cc[0]} ${cc[1]}" stroke="#4ade80" stroke-dasharray="3 6" stroke-width="2" opacity=".8"/>`;
    const st=tir?(Math.abs(th-c)<0.05?'عند الزاوية الحرجة':'انعكاس كلي داخلي'):(Math.abs(th-c)<0.06?'عند الزاوية الحرجة':'انكسار + انعكاس جزئي');
    h+=`<text x="320" y="62" fill="${tir?'#fca5a5':'#9fd8e0'}" font-size="19" font-weight="700" text-anchor="middle" direction="rtl">${st}</text>`;
    h+=`<text x="40" y="404" fill="#86efac" font-size="14" text-anchor="end" direction="rtl">الخط الأخضر المتقطع = اتجاه الزاوية الحرجة</text>`;
    h+=`<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#ecc987"/>`;
    s.innerHTML=h;o.c.textContent=c.toFixed(1)+'°';o.t2.textContent=tir&&Math.abs(th-c)>=0.05?'لا يوجد':t2.toFixed(1)+'°';o.R.textContent=(R*100).toFixed(0)+'%';o.st.textContent=st}
  draw()}},

/* ---------------- ch6: optical fiber ---------------- */
fiber:{t:'مختبر الليف البصري',s:'يبقى الضوء محبوساً إذا كانت زاوية سقوطه على الغلاف أكبر من الحرجة',init(){
  let al=25,nc=1.5,nk=1.4;const s=svg('0 0 640 420');const X0=70,X1=600,Y1=170,Y2=250,Yc=210;
  const c1=card('الضوء الداخل');slider(c1,'زاوية الدخول (من محور الليف)',0,80,1,al,'°',v=>{al=v;draw()});
  const c2=card('مادة الليف');slider(c2,'معامل انكسار القلب',1.40,1.70,0.01,nc,'',v=>{nc=v;draw()});slider(c2,'معامل انكسار الغلاف',1.30,1.68,0.01,nk,'',v=>{nk=v;draw()});
  const o=ro(card('القراءات'),[['b','زاوية الانكسار داخل القلب'],['w','زاوية السقوط على الغلاف'],['c','الزاوية الحرجة (قلب ← غلاف)'],['st','الحالة']]);
  sum(`<p>الضوء يسقط على جدار القلب بزاوية <b>أكبر من الحرجة</b> فينعكس كلياً مرة بعد مرة حتى يخرج من الطرف الآخر.</p><p>لهذا يُصنع <b>الغلاف بمعامل انكسار أقل قليلاً من القلب</b>. جرّبي جعل معامل الغلاف أكبر من القلب: يهرب الضوء فوراً.</p>`);
  function draw(){const b=Math.asin(Math.sin(al*Math.PI/180)/nc)*180/Math.PI,w=90-b,ok=nk<nc,c=ok?Math.asin(nk/nc)*180/Math.PI:null,trap=ok&&w>c;
    let h=`<rect x="20" y="20" width="600" height="380" rx="12" fill="#031827"/>`;
    h+=`<rect x="${X0}" y="${Y1-22}" width="${X1-X0}" height="${Y2-Y1+44}" fill="#9fd8e0" opacity=".14"/><rect x="${X0}" y="${Y1}" width="${X1-X0}" height="${Y2-Y1}" fill="#2ad4c9" opacity=".28"/>`;
    h+=`<path d="M${X0} ${Y1}H${X1}M${X0} ${Y2}H${X1}" stroke="#9fd8e0" stroke-width="1.5"/>`;
    h+=`<text x="${X1}" y="${Y1-30}" fill="#9fd8e0" font-size="14" text-anchor="start" direction="rtl">الغلاف n = ${nk.toFixed(2)}</text><text x="${X1}" y="${Y2+44}" fill="#2ad4c9" font-size="14" text-anchor="start" direction="rtl">القلب n = ${nc.toFixed(2)}</text>`;
    // entering ray in air
    const La=70,ea=[X0-La*Math.cos(al*Math.PI/180),Yc-La*Math.sin(al*Math.PI/180)];
    h+=`<path d="M${ea[0]} ${ea[1]}L${X0} ${Yc}" stroke="#ef4444" stroke-width="4"/>`;
    let x=X0,y=Yc,dir=1,op=1,pts=[[x,y]],leaks='';const tb=Math.tan(b*Math.PI/180);
    if(b<0.3){pts.push([X1,Yc])}else{
      let guard=0;while(x<X1&&guard++<200&&op>0.04){const ty=dir>0?Y2:Y1;const dx=Math.abs(ty-y)/tb;if(x+dx>=X1){pts.push([X1,y+dir*(X1-x)*tb]);x=X1;break}
        x+=dx;y=ty;pts.push([x,y]);
        if(!trap){const t2=ok||nk>=nc?Math.asin(Math.min(1,nc*Math.sin(w*Math.PI/180)/nk))*180/Math.PI:0;const L=60,ang=dir>0?90-t2:-90+t2;const ex=[x+L*Math.cos(ang*Math.PI/180),y+L*Math.sin(ang*Math.PI/180)];
          leaks+=`<path d="M${x} ${y}L${ex[0]} ${ex[1]}" stroke="#ef4444" stroke-width="3" opacity="${op}"/>`;op*=0.35}
        dir=-dir}}
    let seg='';for(let i=1;i<pts.length;i++){const f=trap?1:Math.pow(0.35,i-1);seg+=`<path d="M${pts[i-1][0]} ${pts[i-1][1]}L${pts[i][0]} ${pts[i][1]}" stroke="#ef4444" stroke-width="3.5" opacity="${Math.max(.05,f)}"/>`}
    h+=seg+leaks;
    if(trap||b<0.3){const last=pts[pts.length-1];h+=`<circle cx="${X1}" cy="${last[1]}" r="10" fill="#fde047" opacity=".8"/><text x="${X1-14}" y="${Y2+80}" fill="#4ade80" font-size="17" font-weight="700" text-anchor="start" direction="rtl">✓ وصل الضوء إلى الطرف الآخر</text>`}
    else h+=`<text x="${X1-14}" y="${Y2+80}" fill="#fca5a5" font-size="17" font-weight="700" text-anchor="start" direction="rtl">✗ يهرب الضوء من جدار الليف</text>`;
    s.innerHTML=h;o.b.textContent=b.toFixed(1)+'°';o.w.textContent=b<0.3?'لا يصطدم بالجدار':w.toFixed(1)+'°';o.c.textContent=ok?c.toFixed(1)+'°':'لا توجد (الغلاف أكثف)';
    o.st.textContent=b<0.3?'يسير على المحور':trap?'انعكاس كلي داخلي':'ينكسر ويخرج من الغلاف'}
  draw()}},

/* ---------------- ch7: plane mirror ---------------- */
plane:{t:'مختبر صورة المرآة المستوية',s:'الصورة خيالية معتدلة مساوية ومعكوسة الجوانب، وبعدها = بعد الجسم',init(){
  let u=60,obj=0;const s=svg('0 0 640 420');const X=320,Y=300,k=2.2,eye=[170,392];
  const c1=card('الجسم');const A=slider(c1,'بعد الجسم عن المرآة u',30,120,1,u,'cm',v=>{u=v;draw()});
  const sel=$('select',{style:'width:100%;height:44px;border-radius:12px;border:0;color:#031827;background:#eaf6fb;font:700 16px Inter,"IBM Plex Sans Arabic";margin-top:4px;padding:0 10px'});
  ['سهم','شمعة','كلمة «إسعاف»'].forEach((x,i)=>sel.append(new Option(x,i)));sel.onchange=()=>{obj=+sel.value;draw()};c1.append(sel);
  btns(c1,[['قرّبي الجسم',()=>A.set(Math.max(30,u-20))],['أبعديه',()=>A.set(Math.min(120,u+20)),'alt']]);
  const o=ro(card('القراءات'),[['u','بعد الجسم u'],['v','بعد الصورة v'],['d','المسافة بين الجسم وصورته'],['h','طول الصورة ÷ طول الجسم']]);
  sum(`<p>الصورة <b>خيالية</b>: تتكون من تلاقي <b>امتدادات</b> الأشعة المنعكسة (الخطوط المتقطعة) خلف المرآة، فلا تُستلم على حاجز.</p><p>بعد الصورة = بعد الجسم دائماً، وهي <b>معتدلة</b> و<b>مساوية</b> للجسم و<b>معكوسة الجوانب</b> (لاحظي كلمة «إسعاف»).</p>`);
  function shape(x,flip,op,col){const sc=flip?-1:1;let g=`<g opacity="${op}" transform="translate(${x} ${Y}) scale(${sc} 1)">`;
    if(obj==0)g+=`<path d="M0 0V-92" stroke="${col}" stroke-width="5"/><path d="M0 -104L-10 -86H10Z" fill="${col}"/><path d="M0 -60H22" stroke="${col}" stroke-width="4"/>`;
    else if(obj==1)g+=`<rect x="-9" y="-72" width="18" height="72" rx="3" fill="${col}"/><path d="M0 -104q12 16 0 26q-12 -10 0 -26z" fill="#f59e0b"/>`;
    else g+=`<text x="0" y="-40" font-size="30" font-weight="800" fill="${col}" text-anchor="middle" direction="rtl">إسعاف</text>`;
    return g+'</g>'}
  function draw(){const xo=X-u*k,xi=X+u*k,top=Y-(obj==2?80:104);
    let h=`<rect x="10" y="10" width="620" height="400" rx="12" fill="#031827"/>`;
    h+=`<path d="M30 ${Y}H610" stroke="#334e68" stroke-dasharray="4 6"/>`;
    h+=`<rect x="${X}" y="40" width="10" height="290" fill="#475569"/><path d="M${X} 40V330" stroke="#e2e8f0" stroke-width="4"/>`;
    h+=`<text x="${X-14}" y="34" fill="#cbd5e1" font-size="14" text-anchor="start" direction="rtl">أمام المرآة</text><text x="${X+90}" y="34" fill="#94a3b8" font-size="14" text-anchor="start" direction="rtl">خلف المرآة</text>`;
    const dx=obj==2?48:0;[top,Y-20].forEach((yy,j)=>{const ox=j?xo:xo+dx,ix=j?xi:xi-dx;const t=(X-eye[0])/(ix-eye[0]);const my=eye[1]+(yy-eye[1])*t;
      h+=`<path d="M${ox} ${yy}L${X} ${my}L${eye[0]} ${eye[1]}" stroke="${j?'#f97316':'#ef4444'}" stroke-width="2.5" fill="none"/><path d="M${X} ${my}L${ix} ${yy}" stroke="${j?'#fdba74':'#fca5a5'}" stroke-width="1.6" stroke-dasharray="6 5"/>`});
    h+=shape(xo,false,1,'#f59e0b')+shape(xi,true,.55,'#c4b5fd');
    h+=`<g transform="translate(${eye[0]} ${eye[1]}) rotate(-28)"><path d="M-16 0Q0 -12 16 0Q0 12 -16 0Z" fill="#e2e8f0"/><circle r="5" fill="#0b4f74"/></g><text x="${eye[0]+30}" y="${eye[1]+6}" fill="#cbd5e1" font-size="13" text-anchor="end" direction="rtl">العين</text>`;
    const yb=Y+30;h+=`<path d="M${xo} ${yb}H${X}M${X} ${yb}H${xi}" stroke="#9fd8e0" stroke-width="1.5"/><path d="M${xo} ${yb-6}v12M${X} ${yb-6}v12M${xi} ${yb-6}v12" stroke="#9fd8e0"/>`;
    h+=`<text x="${X-8}" y="${yb+22}" fill="#9fd8e0" font-size="16" text-anchor="end" ${FT}>u = ${u} cm</text><text x="${X+8}" y="${yb+22}" fill="#c4b5fd" font-size="16" text-anchor="start" ${FT}>v = ${u} cm</text>`;
    h+=`<text x="${xo}" y="${top-14}" fill="#fcd34d" font-size="14" text-anchor="middle" direction="rtl">الجسم</text><text x="${Math.min(xi,578)}" y="${top-14}" fill="#c4b5fd" font-size="14" text-anchor="middle" direction="rtl">الصورة (خيالية)</text>`;
    s.innerHTML=h;o.u.textContent=u+' cm';o.v.textContent=u+' cm';o.d.textContent=2*u+' cm';o.h.textContent='1 (مساوية)'}
  draw()}},

/* ---------------- ch7: angled mirrors ---------------- */
angled:{t:'مختبر المرايا المتزاوية',s:'n = (360° / θ) − 1',init(){
  const TH=[180,120,90,72,60,45,40,36,30,24,20];let i=2,par=false;const s=svg('0 0 640 440');const V=[320,250],R=130;
  const c1=card('الزاوية بين المرآتين');const A=slider(c1,'رقم الزاوية في القائمة',0,TH.length-1,1,i,'',v=>{i=v;par=false;draw()});
  A.el.parentElement.firstChild.textContent='اسحبي لتغيير الزاوية ';const AV=A.el.parentElement.querySelector('.v');
  btns(c1,[['90°',()=>A.set(2)],['60°',()=>A.set(4)],['30°',()=>A.set(8)],['24° (مثال الكتاب)',()=>A.set(9),'alt'],['120° (مسألة 2)',()=>A.set(1),'alt'],['متوازيتان',()=>{par=true;draw()},'alt']]);
  const o=ro(card('القراءات'),[['t','الزاوية θ'],['c','عدد الصور في الرسم'],['f','من القانون (360°/θ) − 1']]);
  sum(`<p>كل صورة تتكون في إحدى المرآتين تعمل <b>جسماً</b> للمرآة الأخرى، فتتكرر الانعكاسات.</p><p>كلما <b>صغرت</b> الزاوية <b>زاد</b> عدد الصور، وعند توازي المرآتين يصبح العدد <b>لا نهائياً</b>.</p>`);
  const rad=d=>d*Math.PI/180;
  const P=(a,r)=>[V[0]+r*Math.cos(rad(a)),V[1]-r*Math.sin(rad(a))];
  const cand=(x,y,col,op,n,sc=1)=>`<g opacity="${op}" transform="translate(${x} ${y}) scale(${sc})"><rect x="-6" y="-12" width="12" height="26" rx="2" fill="${col}"/><path d="M0 -24q7 9 0 14q-7 -5 0 -14z" fill="#f59e0b"/></g>`+(n?`<rect x="${x-10}" y="${y+20*sc}" width="20" height="16" rx="4" fill="#031827"/><text x="${x}" y="${y+20*sc+12}" fill="#c4b5fd" font-size="13" text-anchor="middle" font-family="Inter">${n}</text>`:'');
  function images(th){const a=th/2,out=[];const norm=b=>{b=((b%360)+360)%360;return b>180?b-360:b};
    const in1=b=>b>0.01&&b<179.99,in2=b=>{const d=norm(b-th);return d<-0.01&&d>-179.99};
    for(const first of [1,2]){let b=a,m=first;for(let k=0;k<40;k++){if(m==1){if(!in1(norm(b)))break;b=norm(-b)}else{if(!in2(b))break;b=norm(2*th-b)}
      if(!out.some(x=>Math.abs(norm(x-b))<0.5))out.push(b);m=3-m}}
    return out}
  function draw(){let h=`<rect x="10" y="10" width="620" height="420" rx="12" fill="#031827"/>`;
    if(par){const xa=270,xb=370,y=250;h+=`<path d="M${xa} 60V400M${xb} 60V400" stroke="#e2e8f0" stroke-width="5"/>`;
      h+=cand(320,y,'#b45309',1,'');let n=0;
      for(let k=1;k<=6;k++){for(const sg of [-1,1]){const x=320+sg*100*k;if(x<20||x>620)continue;h+=cand(x,y,'#8b5cf6',Math.max(.15,.7-k*.1),'');n++}}
      h+=`<text x="320" y="420" fill="#9fd8e0" font-size="16" text-anchor="middle" direction="rtl">الصور تتكرر إلى ما لا نهاية (تخفت تدريجياً)</text>`;
      s.innerHTML=h;AV.textContent='0°';o.t.textContent='0° (متوازيتان)';o.c.textContent='لا نهائي';o.f.textContent='∞';return}
    const th=TH[i],im=images(th);
    h+=`<circle cx="${V[0]}" cy="${V[1]}" r="${R}" fill="none" stroke="#334e68" stroke-dasharray="3 6"/>`;
    const m1=P(0,190),m2=P(th,190);
    h+=`<path d="M${V[0]} ${V[1]}L${m1[0]} ${m1[1]}M${V[0]} ${V[1]}L${m2[0]} ${m2[1]}" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>`;
    AV.textContent=th+'°';if(th<180){const q=P(th/2,62);h+=`<path d="M${P(0,34)[0]} ${P(0,34)[1]}A34 34 0 0 0 ${P(th,34)[0]} ${P(th,34)[1]}" stroke="#d6a956" stroke-width="2" fill="none"/><text x="${q[0]}" y="${q[1]+5}" fill="#ecc987" font-size="15" text-anchor="middle" font-family="Inter">${th}°</text>`}
    const sc=th<=30?0.75:1;
    im.forEach((b,j)=>{const p=P(b,R);h+=cand(p[0],p[1],'#8b5cf6',.62,j+1,sc)});
    const p0=P(th/2,R);h+=cand(p0[0],p0[1],'#b45309',1,'',sc);
    s.innerHTML=h;o.t.textContent=th+'°';o.c.textContent=im.length;o.f.textContent=(360/th-1)}
  draw()}},

/* ---------------- ch7: spherical mirrors ---------------- */
smirror:{t:'مختبر صور المرايا الكروية',s:'1/f = 1/u + 1/v ، M = −v/u',init(){
  let conc=true,f=12,u=30;const s=svg('0 0 660 420');const Xv=440,Y=230,k=6.2,hpx=56,HM=170;
  const c1=card('المرآة والجسم');const sel=$('select',{style:'width:100%;height:44px;border-radius:12px;border:0;color:#031827;background:#eaf6fb;font:700 16px Inter,"IBM Plex Sans Arabic";margin-top:4px;padding:0 10px'});
  [['مرآة مقعرة (f موجب)',1],['مرآة محدبة (f سالب)',0]].forEach(x=>sel.append(new Option(x[0],x[1])));sel.onchange=()=>{conc=sel.value=='1';draw()};c1.append(sel);
  const F=slider(c1,'البعد البؤري |f|',6,20,1,f,'cm',v=>{f=v;draw()}),U=slider(c1,'بعد الجسم u',2,60,0.5,u,'cm',v=>{u=v;draw()});
  const setc=(c,uu)=>{conc=c;sel.value=c?'1':'0';U.set(+uu.toFixed(1))};
  const c2=card('الحالات');btns(c2,[['أبعد من C',()=>setc(true,2.6*f)],['في C',()=>setc(true,2*f)],['بين F و C',()=>setc(true,1.5*f)],['في F',()=>setc(true,f)],['بين F والقطب',()=>setc(true,0.5*f)],['محدبة',()=>setc(false,1.5*f),'alt']]);
  const o=ro(card('القراءات'),[['v','بعد الصورة v'],['m','التكبير M'],['hh','طول الصورة (جسم 4 cm)'],['p','الصفات'],['w','موقع الصورة']]);
  sum(`<p>في <b>المقعرة</b>: كلما اقترب الجسم من البؤرة ابتعدت الصورة وكبرت، وعند البؤرة لا تتكون صورة، وداخل البؤرة تصبح خيالية معتدلة مكبرة.</p><p>في <b>المحدبة</b>: الصورة دائماً خيالية معتدلة مصغرة بين القطب والبؤرة.</p><p><span class="f">v</span> موجب ← حقيقية · <span class="f">M</span> سالب ← مقلوبة.</p>`);
  const mx=y=>{const d=9*((y-Y)/HM)**2;return conc?Xv-d:Xv+d};
  const arrow=(x,y0,hh,col,dash)=>{const tip=y0-hh,dir=hh>0?1:-1;return `<path d="M${x} ${y0}V${tip+dir*10}" stroke="${col}" stroke-width="4" ${dash?'stroke-dasharray="6 4"':''}/><path d="M${x} ${tip}L${x-8} ${tip+dir*14}H${x+8}Z" fill="${col}"/>`};
  const clipL=(p,d)=>{let t=1e9;if(d[0]<0)t=Math.min(t,(18-p[0])/d[0]);if(d[0]>0)t=Math.min(t,(642-p[0])/d[0]);if(d[1]<0)t=Math.min(t,(18-p[1])/d[1]);if(d[1]>0)t=Math.min(t,(402-p[1])/d[1]);return [p[0]+d[0]*t,p[1]+d[1]*t]};
  function draw(){const fo=conc?f:-f,xo=Xv-u*k,xF=Xv-fo*k,xC=Xv-2*fo*k,yt=Y-hpx;const atF=conc&&Math.abs(u-f)<1e-6;
    const v=atF?null:1/(1/fo-1/u),M=v==null?null:-v/u,xi=v==null?null:Xv-v*k,yi=v==null?null:Y-M*hpx;
    let h=`<defs><clipPath id="cpm"><rect x="12" y="12" width="636" height="396" rx="12"/></clipPath></defs><rect x="10" y="10" width="640" height="400" rx="12" fill="#031827"/><g clip-path="url(#cpm)">`;
    h+=`<path d="M14 ${Y}H646" stroke="#64748b" stroke-width="1.4"/>`;
    let pts='';for(let y=Y-HM;y<=Y+HM;y+=6)pts+=(pts?'L':'M')+mx(y).toFixed(1)+' '+y;h+=`<path d="${pts}" stroke="#2ad4c9" stroke-width="4" fill="none"/>`;
    for(let y=Y-HM+6;y<=Y+HM;y+=14){const x=mx(y);h+=`<path d="M${x+3} ${y}l9 -7" stroke="#64748b"/>`}
    const rays=[];
    rays.push({hit:[mx(yt),yt],from:[xo,yt],c:'#ef4444'});
    if(Math.abs(xo-xF)>3){const y2=Y+(yt-Y)*(Xv-xF)/(xo-xF);if(Math.abs(y2-Y)<HM)rays.push({hit:[mx(y2),y2],from:[xo,yt],c:'#3b82f6',par:true})}
    if(Math.abs(xo-xC)>3){const y3=Y+(yt-Y)*(Xv-xC)/(xo-xC);if(Math.abs(y3-Y)<HM)rays.push({hit:[mx(y3),y3],from:[xo,yt],c:'#22c55e',back:true})}
    rays.forEach(r=>{const H=r.hit;let d0=[H[0]-r.from[0],H[1]-r.from[1]];
      if(r.back&&!conc){h+=`<path d="M${r.from[0]} ${r.from[1]}L${H[0]} ${H[1]}" stroke="${r.c}" stroke-width="2.4"/><path d="M${H[0]} ${H[1]}L${xC} ${Y}" stroke="${r.c}" stroke-width="1.3" stroke-dasharray="5 5" opacity=".8"/>`}
      else{const st=r.back&&conc&&u<2*f?clipL(H,[-d0[0],-d0[1]]):r.from;h+=`<path d="M${r.from[0]} ${r.from[1]}L${H[0]} ${H[1]}" stroke="${r.c}" stroke-width="2.4"/>`;
        if(r.par&&((conc&&u<f)||!conc))h+=`<path d="M${H[0]} ${H[1]}L${xF} ${Y}" stroke="${r.c}" stroke-width="1.3" stroke-dasharray="5 5" opacity=".8"/>`;
        if(r.back&&conc&&u<2*f)h+=`<path d="M${r.from[0]} ${r.from[1]}L${xC} ${Y}" stroke="${r.c}" stroke-width="1.3" stroke-dasharray="5 5" opacity=".8"/>`}
      let d;if(v==null){d=r.par?null:(r.back?[-d0[0],-d0[1]]:[xF-H[0],Y-H[1]])}else if(v>0)d=[xi-H[0],yi-H[1]];else d=[H[0]-xi,H[1]-yi];
      if(r.par)d=[-1,0];
      if(d){const e=clipL(H,d);h+=`<path d="M${H[0]} ${H[1]}L${e[0]} ${e[1]}" stroke="${r.c}" stroke-width="2.4"/>`;
        const m=[H[0]+(e[0]-H[0])*.35,H[1]+(e[1]-H[1])*.35],an=Math.atan2(e[1]-H[1],e[0]-H[0]);h+=`<path d="M${m[0]+9*Math.cos(an)} ${m[1]+9*Math.sin(an)}L${m[0]+9*Math.cos(an+2.6)} ${m[1]+9*Math.sin(an+2.6)}L${m[0]+9*Math.cos(an-2.6)} ${m[1]+9*Math.sin(an-2.6)}Z" fill="${r.c}"/>`;
        if(v!=null&&v<0)h+=`<path d="M${H[0]} ${H[1]}L${xi} ${yi}" stroke="${r.c}" stroke-width="1.3" stroke-dasharray="5 5" opacity=".85"/>`}});
    [[xF,'F'],[xC,'C']].forEach(([x,l])=>{if(x>16&&x<644)h+=`<circle cx="${x}" cy="${Y}" r="4.5" fill="#ecc987"/><rect x="${x-10}" y="${Y+9}" width="20" height="21" rx="5" fill="#031827" stroke="#ecc987" stroke-opacity=".5"/><text x="${x}" y="${Y+25}" fill="#ecc987" font-size="16" text-anchor="middle" ${FT}>${l}</text>`});
    h+=arrow(xo,Y,hpx,'#f59e0b',false);
    let off=false;
    if(v!=null){if(xi>16&&xi<644&&Math.abs(yi-Y)<190)h+=arrow(xi,Y,M*hpx,'#a78bfa',v<0);else off=true}
    h+='</g>';
    h+=`<g font-size="14" direction="rtl"><rect x="20" y="20" width="250" height="30" rx="8" fill="#0b2a3f"/><path d="M252 44V28" stroke="#f59e0b" stroke-width="4"/><text x="242" y="40" fill="#fcd34d" text-anchor="start">الجسم</text><path d="M172 44V28" stroke="#a78bfa" stroke-width="4" ${v!=null&&v<0?'stroke-dasharray="4 3"':''}/><text x="162" y="40" fill="#c4b5fd" text-anchor="start">${v==null?'لا صورة':v>0?'الصورة (حقيقية)':'الصورة (خيالية)'}</text></g>`;
    if(off)h+=`<text x="630" y="40" fill="#fca5a5" font-size="15" text-anchor="start" direction="rtl">الصورة بعيدة جداً خارج الرسم</text>`;
    if(v==null)h+=`<text x="630" y="40" fill="#fca5a5" font-size="15" text-anchor="start" direction="rtl">الأشعة المنعكسة متوازية</text>`;
    s.innerHTML=h;
    if(v==null){o.v.textContent='∞ (لا تتكون)';o.m.textContent='–';o.hh.textContent='–';o.p.textContent='لا تتكون صورة';o.w.textContent='في اللانهاية';return}
    o.v.textContent=(Math.abs(v)>999?'كبير جداً':v.toFixed(2)+' cm');o.m.textContent=(M>0?'+':'')+M.toFixed(2);o.hh.textContent=(4*M).toFixed(2)+' cm';
    const am=Math.abs(M);o.p.textContent=(v>0?'حقيقية':'خيالية')+'، '+(M<0?'مقلوبة':'معتدلة')+'، '+(Math.abs(am-1)<0.02?'مساوية':am>1?'مكبرة':'مصغرة');
    o.w.textContent=v<0?'خلف المرآة':(Math.abs(v-2*f)<0.05?'في مركز التكور':v>2*f?'أبعد من مركز التكور':'بين البؤرة ومركز التكور')}
  draw()}},

/* ---------------- ch7: spherical aberration ---------------- */
aberr:{t:'مختبر الزيغ الكروي',s:'الأشعة البعيدة عن المحور لا تمر بالبؤرة في المرآة الكروية',init(){
  let par=false,ap=0.75,n=10;const s=svg('0 0 640 420');const Y=210,R=260,Xv=610,C=[Xv-R,Y],xF=Xv-R/2,sc=20/(R/2);
  const c1=card('المرآة');btns(c1,[['مرآة كروية',b=>{par=false;mark()}],['مرآة قطع مكافئ',b=>{par=true;mark()},'alt']]);
  const bw=c1.querySelector('.btns');const mark=()=>{bw.children[0].className=par?'alt':'';bw.children[1].className=par?'':'alt';draw()};
  slider(c1,'عرض الحزمة (نسبةً لنصف القطر)',0.2,0.95,0.05,ap,'',v=>{ap=v;draw()});slider(c1,'عدد الأشعة',4,16,2,n,'',v=>{n=v;draw()});
  const o=ro(card('القراءات (البعد البؤري 20 cm)'),[['a','أقرب نقطة تجمّع إلى القطب'],['b','أبعد نقطة تجمّع عن القطب'],['st','النتيجة']]);
  sum(`<p>في المرآة <b>الكروية</b> تتجمع الأشعة البعيدة عن المحور في نقطة <b>أقرب إلى القطب</b> من البؤرة، فلا تتجمع كلها في نقطة واحدة: هذا هو <b>الزيغ الكروي</b>.</p><p>نتخلص منه باستعمال مرآة <b>قطع مكافئ</b>، أو مرآة كروية <b>صغيرة الوجه</b> (قلّلي عرض الحزمة وراقبي).</p>`);
  function draw(){const H=ap*186/0.95;let h=`<rect x="10" y="10" width="620" height="400" rx="12" fill="#031827"/><path d="M14 ${Y}H626" stroke="#64748b"/>`;
    const surf=y=>par?Xv-(y-Y)**2/(4*(R/2)):C[0]+Math.sqrt(R*R-(y-Y)**2);
    let pts='';for(let y=Y-H-8;y<=Y+H+8;y+=4)pts+=(pts?'L':'M')+surf(y).toFixed(1)+' '+y;h+=`<path d="${pts}" stroke="#2ad4c9" stroke-width="4" fill="none"/>`;
    const xs=[];
    for(let j=0;j<n;j++){const y=Y-H+(2*H)*j/(n-1);if(Math.abs(y-Y)<3)continue;const x=surf(y);
      let nx,ny;if(par){const dxdy=-(y-Y)/R;nx=-1;ny=dxdy;const L=Math.hypot(nx,ny);nx/=L;ny/=L}else{nx=(x-C[0])/R;ny=(y-C[1])/R}
      const dot=nx;const rx=1-2*dot*nx,ry=-2*dot*ny;const t=(Y-y)/ry,cx=x+rx*t;xs.push(cx);
      const L2=t*1.35,ex=x+rx*L2,ey=y+ry*L2;const col=Math.abs(y-Y)>H*0.7?'#ef4444':Math.abs(y-Y)>H*0.4?'#f97316':'#60a5fa';
      h+=`<path d="M20 ${y}L${x} ${y}L${ex} ${ey}" stroke="${col}" stroke-width="1.8" fill="none"/>`}

    const mn=Math.min(...xs),mxx=Math.max(...xs);
    if(!par&&mxx-mn>2)h+=`<path d="M${mn} ${Y}H${mxx}" stroke="#fde047" stroke-width="5" opacity=".85"/>`;
    h+=`<circle cx="${xF}" cy="${Y}" r="5" fill="#ecc987"/><rect x="${xF-12}" y="${Y+14}" width="24" height="24" rx="6" fill="#031827" stroke="#ecc987"/><text x="${xF}" y="${Y+32}" fill="#ecc987" font-size="18" text-anchor="middle" ${FT}>F</text>`;
    s.innerHTML=h;const cm=x=>((Xv-x)*sc).toFixed(1);
    o.a.textContent=(par?'20.0':cm(mxx))+' cm';o.b.textContent=(par?'20.0':cm(mn))+' cm';o.st.textContent=par?'كل الأشعة تمر بالبؤرة: لا زيغ':(mxx-mn)*sc>1?'زيغ كروي واضح (الخط الأصفر)':'زيغ صغير جداً (حزمة ضيقة)'}
  mark()}}


};
}
