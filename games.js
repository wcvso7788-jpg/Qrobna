/* games.js — ألعاب مركز قروبنا+ (تُحمَّل في الموقع الأصلي وفي plus.html) */
(function(){
var CSS='\
.qg-ov{position:fixed;inset:0;z-index:120;background:rgba(5,4,2,.82);backdrop-filter:blur(6px);display:grid;place-items:center;padding:12px;animation:qgIn .25s ease-out}\
@keyframes qgIn{from{opacity:0}}\
.qg-box{width:min(100%,420px);max-height:96vh;overflow:auto;background:var(--qg-s,var(--surface,#17130c));color:var(--qg-f,var(--fg,#f4ead2));border:1.5px solid var(--qg-g,#d9a936);border-radius:20px;padding:14px;display:grid;gap:12px;box-shadow:0 0 40px rgba(217,169,54,.25);font-family:inherit}\
.qg-h{display:flex;align-items:center;gap:10px}.qg-h b{flex:1;font-size:1.1rem}\
.qg-x{border:1px solid var(--qg-l,var(--line,#3a2f18));background:transparent;color:inherit;border-radius:10px;width:36px;height:36px;font-size:1.1rem}\
.qg-area{min-height:300px;display:grid;place-items:center;position:relative;user-select:none;-webkit-user-select:none;touch-action:manipulation}\
.qg-btn{border:0;border-radius:12px;padding:10px 18px;font:inherit;font-weight:700;color:#2a1a00;background:linear-gradient(135deg,#ffd166,#d9962b);cursor:pointer}\
.qg-btn.g{background:transparent;color:inherit;border:1.5px solid var(--qg-l,var(--line,#3a2f18))}\
.qg-res{display:grid;gap:10px;text-align:center}.qg-res .big{font-size:2.2rem;font-weight:700;color:var(--qg-g,#d9a936)}\
.qg-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}\
.qg-bd{display:grid;gap:4px;text-align:start}.qg-bd div{display:flex;gap:8px;padding:4px 10px;border-radius:8px;background:rgba(217,169,54,.08)}.qg-bd div.me{background:rgba(217,169,54,.25)}.qg-bd span:nth-child(2){flex:1}.qg-bd span:last-child{font-variant-numeric:tabular-nums;font-weight:700}\
.qg-mid{text-align:center;display:grid;gap:10px;width:100%}\
.qg-rx{width:100%;height:260px;border:0;border-radius:18px;font:inherit;font-size:1.5rem;font-weight:700;color:#fff;transition:background .1s}\
.qg-mem{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;perspective:700px}\
.qg-card{aspect-ratio:1;position:relative;transform-style:preserve-3d;transition:transform .4s;border:0;background:none;padding:0}\
.qg-card.o{transform:rotateY(180deg)}.qg-card i{position:absolute;inset:0;border-radius:12px;display:grid;place-items:center;backface-visibility:hidden;font-style:normal}\
.qg-card .f{background:linear-gradient(135deg,#3a2c0c,#1b1408);border:1.5px solid #d9a936;color:#d9a936;font-size:1.4rem}\
.qg-card .b{transform:rotateY(180deg);background:#fff7e0;font-size:2rem}.qg-card.m .b{background:#d9f5e6}\
.qg-whack{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}\
.qg-hole{aspect-ratio:1;border-radius:50%;background:radial-gradient(#1a1208,#3a2a10);border:2px solid #5a4416;position:relative;overflow:hidden;font-size:2.6rem;display:grid;place-items:center;padding:0;color:inherit}\
.qg-hole i{font-style:normal;transform:translateY(120%);transition:transform .12s}.qg-hole.up i{transform:none}\
.qg-top{display:flex;justify-content:space-between;width:100%;font-weight:700}\
.qg-cv{border-radius:12px;background:#0d0b07;border:1.5px solid #d9a936;touch-action:none}\
.qg-dp{display:grid;grid-template-columns:repeat(3,52px);gap:6px;justify-content:center}.qg-dp button{height:44px;border-radius:10px;border:1px solid var(--qg-l,#3a2f18);background:transparent;color:inherit;font-size:1.2rem}\
.qg-in{font:inherit;font-size:1.4rem;text-align:center;width:140px;padding:8px;border-radius:12px;border:1.5px solid #d9a936;background:transparent;color:inherit}\
.qg-opt{display:block;width:100%;text-align:start;margin-top:8px;padding:10px 14px;border-radius:12px;border:1.5px solid var(--qg-l,#3a2f18);background:transparent;color:inherit;font:inherit}\
.qg-opt.ok{background:#1f7a4d;border-color:#1f7a4d;color:#fff}.qg-opt.no{background:#8b2b2b;border-color:#8b2b2b;color:#fff}\
.qg-bar{height:6px;border-radius:6px;background:rgba(217,169,54,.2);overflow:hidden;width:100%}.qg-bar i{display:block;height:100%;background:#d9a936;transition:width .1s linear}\
@media(prefers-reduced-motion:reduce){.qg-card,.qg-hole i{transition:none}}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function beep(f,d){try{var A=window.__qgA||(window.__qgA=new (window.AudioContext||window.webkitAudioContext)());var o=A.createOscillator(),g=A.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(A.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+(d||.1));o.stop(A.currentTime+(d||.1)+.02);}catch(e){}}
var G=[];
/* 1. reaction */
G.push({id:'reaction',cat:'سرعة',name:'سباق الضغط',icon:'⚡',desc:'اضغط أسرع ما تقدر لما يصير اللون أخضر. 3 جولات والنتيجة المتوسط.',better:'low',fmt:function(v){return v+' م.ث';},
mount:function(r,end){
  var round=0,times=[],t0=0,tm=0,state='';
  var b=el('button','qg-rx');r.appendChild(b);var info=el('div','',''); info.style.cssText='position:absolute;top:0;width:100%;text-align:center';r.appendChild(info);
  function next(){
    round++;if(round>3){end(Math.round(times.reduce(function(a,c){return a+c;},0)/3));return;}
    state='wait';b.style.background='#a32d2d';b.textContent='انتظر اللون الأخضر…';info.textContent='جولة '+round+' من 3';
    tm=setTimeout(function(){state='go';t0=performance.now();b.style.background='#1f9d5b';b.textContent='اضغط الآن!';beep(880,.08);},1200+Math.random()*2800);
  }
  b.addEventListener('pointerdown',function(){
    if(state==='wait'){clearTimeout(tm);round--;state='early';b.style.background='#8a5a00';b.textContent='بدري! اضغط للمحاولة';beep(200,.2);}
    else if(state==='go'){var t=Math.round(performance.now()-t0);times.push(t);state='shown';b.style.background='#1c4f8a';b.textContent=t+' م.ث — اضغط للتالي';beep(520,.08);}
    else if(state==='shown'||state==='early')next();
  });
  next();
  return function(){clearTimeout(tm);};
}});
/* 2. memory */
G.push({id:'memory',cat:'ذاكرة',name:'ذاكرة الأيقونات',icon:'🧠',desc:'اقلب البطاقات ودوّر على الأزواج. أقل حركات أفضل.',better:'low',fmt:function(v){return v+' حركة';},
mount:function(r,end){
  var em=shuffle(['🍎','🚀','⚽','🎧','🌙','🔥','🦁','💎']).slice(0,6),deck=shuffle(em.concat(em)),open=[],moves=0,found=0,lock=false,tm=[];
  var top=el('div','qg-top');var mv=el('span','','الحركات: 0');top.appendChild(mv);
  var grid=el('div','qg-mem');var wrap=el('div','qg-mid');wrap.appendChild(top);wrap.appendChild(grid);r.appendChild(wrap);
  deck.forEach(function(e){
    var c=el('button','qg-card');c.type='button';c.dataset.e=e;c.appendChild(el('i','f','؟'));c.appendChild(el('i','b',e));grid.appendChild(c);
    c.addEventListener('click',function(){
      if(lock||c.classList.contains('o')||c.classList.contains('m'))return;
      c.classList.add('o');open.push(c);beep(600,.05);
      if(open.length===2){
        moves++;mv.textContent='الحركات: '+moves;lock=true;
        if(open[0].dataset.e===open[1].dataset.e){open.forEach(function(x){x.classList.add('m');});open=[];lock=false;found++;beep(900,.12);if(found===6)tm.push(setTimeout(function(){end(moves);},600));}
        else tm.push(setTimeout(function(){open.forEach(function(x){x.classList.remove('o');});open=[];lock=false;},800));
      }
    });
  });
  return function(){tm.forEach(clearTimeout);};
}});
/* 3. whack */
G.push({id:'whack',cat:'سرعة',name:'ضرب الخلد',icon:'🔨',desc:'20 ثانية. اضرب أكبر عدد من الخلدان قبل ما تختفي.',better:'high',fmt:function(v){return v+' ضربة';},
mount:function(r,end){
  var score=0,left=20,holes=[],cur=-1,iv,mv,wrap=el('div','qg-mid'),top=el('div','qg-top'),sc=el('span','','النقاط: 0'),tl=el('span','','الوقت: 20');
  top.appendChild(sc);top.appendChild(tl);var grid=el('div','qg-whack');wrap.appendChild(top);wrap.appendChild(grid);r.appendChild(wrap);
  for(var i=0;i<9;i++){(function(i){var h=el('button','qg-hole');h.type='button';h.appendChild(el('i','','🐹'));grid.appendChild(h);holes.push(h);
    h.addEventListener('pointerdown',function(){if(cur===i){score++;sc.textContent='النقاط: '+score;holes[i].classList.remove('up');cur=-1;beep(700,.06);}});})(i);}
  function pop(){if(cur>-1)holes[cur].classList.remove('up');var n;do{n=Math.floor(Math.random()*9);}while(n===cur);cur=n;holes[n].classList.add('up');}
  mv=setInterval(pop,Math.max(450,800));pop();
  iv=setInterval(function(){left--;tl.textContent='الوقت: '+left;if(left<=0){clearInterval(iv);clearInterval(mv);end(score);}},1000);
  return function(){clearInterval(iv);clearInterval(mv);};
}});
/* 4. snake */
G.push({id:'snake',cat:'أركيد',name:'الثعبان',icon:'🐍',desc:'كُل التفاح وكبّر ثعبانك. لا تصطدم بالجدار ولا بنفسك. اسحب بإصبعك للتوجيه.',better:'high',fmt:function(v){return v+' نقطة';},
mount:function(r,end){
  var N=16,S=Math.min(320,Math.floor(Math.min(window.innerWidth*.8,320)/N)*N),cs=S/N;
  var cv=el('canvas','qg-cv');cv.width=cv.height=S;var c=cv.getContext('2d');
  var snake=[[8,8],[7,8],[6,8]],dir=[1,0],nd=[1,0],apple=[12,8],score=0,over=false,iv;
  var wrap=el('div','qg-mid'),sc=el('div','qg-top','النقاط: 0');wrap.appendChild(sc);wrap.appendChild(cv);
  var dp=el('div','qg-dp');[['',null],['▲',[0,-1]],['',null],['◀',[-1,0]],['',null],['▶',[1,0]],['',null],['▼',[0,1]],['',null]].forEach(function(x){var b=el('button','',x[0]);b.type='button';if(!x[1])b.style.visibility='hidden';else b.addEventListener('pointerdown',function(){turn(x[1]);});dp.appendChild(b);});
  wrap.appendChild(dp);r.appendChild(wrap);
  function turn(d){if(d[0]===-dir[0]&&d[1]===-dir[1])return;nd=d;}
  function place(){do{apple=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)];}while(snake.some(function(s){return s[0]===apple[0]&&s[1]===apple[1];}));}
  function draw(){c.fillStyle='#0d0b07';c.fillRect(0,0,S,S);c.fillStyle='#e05050';c.beginPath();c.arc(apple[0]*cs+cs/2,apple[1]*cs+cs/2,cs/2-2,0,7);c.fill();
    snake.forEach(function(s,i){c.fillStyle=i?'#d9a936':'#ffd166';c.fillRect(s[0]*cs+1,s[1]*cs+1,cs-2,cs-2);});}
  function tick(){
    dir=nd;var h=[snake[0][0]+dir[0],snake[0][1]+dir[1]];
    if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||snake.some(function(s){return s[0]===h[0]&&s[1]===h[1];})){over=true;clearInterval(iv);beep(180,.3);end(score);return;}
    snake.unshift(h);if(h[0]===apple[0]&&h[1]===apple[1]){score+=10;sc.textContent='النقاط: '+score;place();beep(800,.06);}else snake.pop();draw();
  }
  var tx=0,ty=0;cv.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
  cv.addEventListener('touchmove',function(e){e.preventDefault();var dx=e.touches[0].clientX-tx,dy=e.touches[0].clientY-ty;if(Math.abs(dx)>18||Math.abs(dy)>18){turn(Math.abs(dx)>Math.abs(dy)?[dx>0?1:-1,0]:[0,dy>0?1:-1]);tx=e.touches[0].clientX;ty=e.touches[0].clientY;}},{passive:false});
  function key(e){var m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();turn(m);}}
  document.addEventListener('keydown',key);draw();iv=setInterval(tick,125);
  return function(){clearInterval(iv);document.removeEventListener('keydown',key);};
}});
/* 5. guess */
G.push({id:'guess',cat:'ذكاء',name:'خمّن الرقم',icon:'🎯',desc:'رقم سري من 1 إلى 100. عندك 10 محاولات، وأقل محاولات أفضل.',better:'low',fmt:function(v){return v+' محاولة';},
mount:function(r,end){
  var secret=1+Math.floor(Math.random()*100),tries=0,w=el('div','qg-mid'),msg=el('div','','اكتب رقم من 1 إلى 100'),inp=el('input','qg-in');
  inp.type='number';inp.inputMode='numeric';inp.min=1;inp.max=100;var b=el('button','qg-btn','خمّن'),hist=el('div','');hist.style.opacity='.8';
  w.appendChild(msg);w.appendChild(inp);w.appendChild(b);w.appendChild(hist);r.appendChild(w);
  function go(){var v=parseInt(inp.value,10);if(!(v>=1&&v<=100)){msg.textContent='رقم من 1 إلى 100 بس';return;}
    tries++;inp.value='';
    if(v===secret){beep(900,.2);end(tries);return;}
    msg.textContent=(v<secret?'أكبر ⬆️':'أصغر ⬇️')+'  (باقي '+(10-tries)+')';hist.textContent+=v+'  ';beep(v<secret?500:350,.08);
    if(tries>=10){msg.textContent='خلصت المحاولات! الرقم كان '+secret;b.disabled=true;setTimeout(function(){end(null);},1500);}
  }
  b.addEventListener('click',go);inp.addEventListener('keydown',function(e){if(e.key==='Enter')go();});setTimeout(function(){inp.focus();},50);
  return function(){};
}});
/* 6. quiz */
var QZ=[['عاصمة السعودية؟','الرياض','جدة','مكة','الدمام'],['أكبر كوكب في المجموعة الشمسية؟','المشتري','زحل','الأرض','المريخ'],['كم يوم في السنة الكبيسة؟','366','365','364','367'],['أسرع حيوان بري؟','الفهد','الأسد','الحصان','النمر'],['عاصمة اليابان؟','طوكيو','أوساكا','كيوتو','سيول'],['أكبر محيط في العالم؟','الهادئ','الأطلسي','الهندي','المتجمد الشمالي'],['كم عدد قارات العالم المتعارف عليها؟','7','5','6','8'],['من اخترع المصباح الكهربائي المشهور؟','إديسون','نيوتن','أينشتاين','تسلا'],['الغاز الذي نتنفسه لنعيش؟','الأكسجين','النيتروجين','الهيدروجين','الهيليوم'],['كم لاعباً في فريق كرة القدم داخل الملعب؟','11','10','9','12'],['أصغر دولة في العالم مساحة؟','الفاتيكان','موناكو','مالطا','سنغافورة'],['عاصمة فرنسا؟','باريس','ليون','مارسيليا','نيس'],['كم عدد ألوان قوس قزح؟','7','5','6','8'],['الكوكب الأحمر؟','المريخ','الزهرة','عطارد','نبتون'],['ناتج 12 × 12؟','144','124','154','132'],['أكبر صحراء حارة في العالم؟','الصحراء الكبرى','الربع الخالي','الصحراء الغربية','النفود'],['في أي مدينة تقع الكعبة المشرفة؟','مكة المكرمة','المدينة المنورة','جدة','الطائف'],['عدد أضلاع المسدس؟','6','5','7','8'],['العنصر الذي رمزه Au؟','الذهب','الفضة','الحديد','النحاس'],['عاصمة مصر؟','القاهرة','الإسكندرية','الجيزة','أسوان'],['أقرب نجم إلى الأرض؟','الشمس','الشعرى','القمر','المريخ'],['كم دقيقة في ساعتين؟','120','100','90','180'],['أكبر قارة في العالم؟','آسيا','أفريقيا','أوروبا','أمريكا الشمالية'],['أطول نهر في العالم (حسب المتعارف)؟','النيل','الفرات','الأمازون','دجلة']];
G.push({id:'quiz',cat:'ذكاء',name:'كويز سريع',icon:'❓',desc:'5 أسئلة ثقافة عامة. الإجابة الصحيحة السريعة تعطيك نقاط أكثر.',better:'high',fmt:function(v){return v+' نقطة';},
mount:function(r,end){
  var qs=shuffle(QZ).slice(0,5),i=0,score=0,t0=0,tm,iv,w=el('div','qg-mid');r.appendChild(w);
  function show(){
    if(i>=5){end(score);return;}
    w.textContent='';var q=qs[i],opts=shuffle(q.slice(1));
    w.appendChild(el('div','qg-top','سؤال '+(i+1)+' / 5'));var bar=el('div','qg-bar'),bi=el('i');bi.style.width='100%';bar.appendChild(bi);w.appendChild(bar);
    var h=el('div','',q[0]);h.style.cssText='font-size:1.2rem;font-weight:700;margin:6px 0';w.appendChild(h);t0=Date.now();var done=false;
    function fin(btn,ok){if(done)return;done=true;clearInterval(iv);
      Array.prototype.forEach.call(w.querySelectorAll('.qg-opt'),function(o){o.disabled=true;if(o.textContent===q[1])o.classList.add('ok');});
      if(btn&&!ok)btn.classList.add('no');
      if(ok){var secs=Math.max(0,10-(Date.now()-t0)/1000);score+=100+Math.round(secs*5);beep(900,.12);}else beep(200,.25);
      i++;tm=setTimeout(show,1100);}
    opts.forEach(function(o){var b=el('button','qg-opt',o);b.type='button';b.addEventListener('click',function(){fin(b,o===q[1]);});w.appendChild(b);});
    iv=setInterval(function(){var p=Math.max(0,100-(Date.now()-t0)/100);bi.style.width=p+'%';if(p<=0)fin(null,false);},100);
  }
  show();
  return function(){clearTimeout(tm);clearInterval(iv);};
}});
/* 7. colors */
G.push({id:'colors',name:'لون أم كلمة',icon:'🎨',cat:'سرعة',desc:'اضغط على لون الحبر، مو الكلمة المكتوبة. 20 ثانية. الغلط ينقص نقطة.',better:'high',fmt:function(v){return v+' صح';},
mount:function(r,end){
  var C=[['أحمر','#e53935'],['أخضر','#2fae5f'],['أزرق','#2f7de1'],['أصفر','#f2c200']],score=0,left=20,ink=0,iv,w=el('div','qg-mid'),top=el('div','qg-top'),sc=el('span','','النقاط: 0'),tl=el('span','','الوقت: 20'),word=el('div',''),row=el('div','qg-row');
  top.appendChild(sc);top.appendChild(tl);word.style.cssText='font-size:3rem;font-weight:800;margin:18px 0;min-height:4.4rem';
  C.forEach(function(c,i){var b=el('button','qg-btn');b.type='button';b.setAttribute('aria-label',c[0]);b.style.cssText='width:44%;height:64px;background:'+c[1]+';color:#fff';b.addEventListener('pointerdown',function(){
    if(i===ink){score++;beep(760,.06);}else{score=Math.max(0,score-1);beep(200,.15);}sc.textContent='النقاط: '+score;nx();});row.appendChild(b);});
  function nx(){var a=Math.floor(Math.random()*4),b=Math.floor(Math.random()*4);ink=b;word.textContent=C[a][0];word.style.color=C[b][1];}
  w.appendChild(top);w.appendChild(word);w.appendChild(row);r.appendChild(w);nx();
  iv=setInterval(function(){left--;tl.textContent='الوقت: '+left;if(left<=0){clearInterval(iv);end(score);}},1000);
  return function(){clearInterval(iv);};
}});
/* 8. math */
G.push({id:'math',name:'سباق الحساب',icon:'➕',cat:'ذكاء',desc:'30 ثانية. حل أكبر عدد من المسائل. الغلط ينقص نقطة.',better:'high',fmt:function(v){return v+' صح';},
mount:function(r,end){
  var score=0,left=30,ans=0,iv,w=el('div','qg-mid'),top=el('div','qg-top'),sc=el('span','','النقاط: 0'),tl=el('span','','الوقت: 30'),q=el('div',''),box=el('div','qg-row');
  top.appendChild(sc);top.appendChild(tl);q.style.cssText='font-size:2.4rem;font-weight:800;margin:14px 0;direction:ltr';
  function nx(){var a=2+Math.floor(Math.random()*(score>8?30:12)),b=2+Math.floor(Math.random()*(score>8?20:10)),o=pick(['+','-','×']);
    if(o==='-'&&b>a){var t=a;a=b;b=t;}ans=o==='+'?a+b:o==='-'?a-b:a*b;q.textContent=a+' '+o+' '+b;
    var s={};s[ans]=1;while(Object.keys(s).length<4){var d=ans+pick([-10,-3,-2,-1,1,2,3,10]);if(d>=0)s[d]=1;}
    box.textContent='';shuffle(Object.keys(s)).forEach(function(v){var bt=el('button','qg-btn g',v);bt.type='button';bt.style.cssText='width:44%;font-size:1.4rem';bt.addEventListener('pointerdown',function(){
      if(+v===ans){score++;beep(760,.06);}else{score=Math.max(0,score-1);beep(200,.15);}sc.textContent='النقاط: '+score;nx();});box.appendChild(bt);});}
  w.appendChild(top);w.appendChild(q);w.appendChild(box);r.appendChild(w);nx();
  iv=setInterval(function(){left--;tl.textContent='الوقت: '+left;if(left<=0){clearInterval(iv);end(score);}},1000);
  return function(){clearInterval(iv);};
}});
/* 9. tap10 */
G.push({id:'tap10',name:'ضغطات 10 ثواني',icon:'👆',cat:'سرعة',desc:'اضغط الزر أكثر عدد من المرات في 10 ثواني. أول ضغطة تبدأ العدّاد.',better:'high',fmt:function(v){return v+' ضغطة';},
mount:function(r,end){
  var n=0,t0=0,iv,w=el('div','qg-mid'),info=el('div','','اضغط للبدء'),b=el('button','qg-btn');
  b.type='button';b.textContent='0';b.style.cssText='width:190px;height:190px;border-radius:50%;font-size:3rem;margin:auto;touch-action:manipulation';info.style.fontWeight='700';
  b.addEventListener('pointerdown',function(){if(!t0){t0=Date.now();iv=setInterval(function(){var l=10-(Date.now()-t0)/1000;if(l<=0){clearInterval(iv);end(n);}else info.textContent='الوقت: '+l.toFixed(1);},100);}
    if(t0&&Date.now()-t0<10000){n++;b.textContent=n;if(n%5===0)beep(500+n*4,.04);}});
  w.appendChild(info);w.appendChild(b);r.appendChild(w);
  return function(){clearInterval(iv);};
}});
/* 10. simon */
G.push({id:'simon',name:'سايمون',icon:'🔴',cat:'ذاكرة',desc:'شاهد التسلسل وكرّره. كل جولة تزيد خطوة. الخطأ ينهي اللعبة.',better:'high',fmt:function(v){return v+' جولة';},
mount:function(r,end){
  var F=[330,262,392,523],COL=['#e53935','#2fae5f','#2f7de1','#f2c200'],seq=[],pos=0,busy=true,tm=[],pads=[],w=el('div','qg-mid'),info=el('div','','انتبه…'),g=el('div','qg-mem');
  g.style.cssText='grid-template-columns:repeat(2,1fr);max-width:260px;margin:auto;gap:10px';info.style.fontWeight='700';
  for(var i=0;i<4;i++){(function(i){var p=el('button','qg-btn');p.type='button';p.setAttribute('aria-label','لوحة '+(i+1));p.style.cssText='height:110px;background:'+COL[i]+';opacity:.45;transition:opacity .12s,transform .12s';pads.push(p);g.appendChild(p);
    p.addEventListener('pointerdown',function(){if(busy)return;lit(i);if(i===seq[pos]){pos++;if(pos===seq.length){busy=true;info.textContent='ممتاز!';tm.push(setTimeout(round,800));}}else{beep(150,.4);busy=true;tm.push(setTimeout(function(){end(seq.length-1);},500));}});})(i);}
  function lit(i){pads[i].style.opacity=1;pads[i].style.transform='scale(.95)';beep(F[i],.22);tm.push(setTimeout(function(){pads[i].style.opacity=.45;pads[i].style.transform='';},260));}
  function round(){seq.push(Math.floor(Math.random()*4));pos=0;busy=true;info.textContent='جولة '+seq.length+' — شاهد';
    seq.forEach(function(s,k){tm.push(setTimeout(function(){lit(s);},600+k*550));});
    tm.push(setTimeout(function(){busy=false;info.textContent='دورك!';},600+seq.length*550));}
  w.appendChild(info);w.appendChild(g);r.appendChild(w);round();
  return function(){tm.forEach(clearTimeout);};
}});
/* 11. dodge */
G.push({id:'dodge',name:'تفادي',icon:'🚧',cat:'أركيد',desc:'حرّك إصبعك يمين ويسار وتفادى المكعبات الساقطة. كل ما صمدت أكثر أفضل.',better:'high',fmt:function(v){return (v/10).toFixed(1)+' ث';},
mount:function(r,end){
  var W=300,H=380,cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.className='qg-cv';cv.style.cssText='width:100%;max-width:300px';r.appendChild(cv);
  var x=W/2,bl=[],t0=performance.now(),last=t0,spawn=0,raf=0,dead=false,keys={};
  function mv(e){var b=cv.getBoundingClientRect();x=Math.max(14,Math.min(W-14,(e.clientX-b.left)/b.width*W));}
  cv.addEventListener('pointermove',mv);cv.addEventListener('pointerdown',mv);
  function kd(e){keys[e.key]=1;}function ku(e){keys[e.key]=0;}document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
  var c=cv.getContext('2d');
  function loop(t){var dt=Math.min(.05,(t-last)/1000);last=t;var el_=(t-t0)/1000;
    if(keys.ArrowLeft)x-=260*dt;if(keys.ArrowRight)x+=260*dt;x=Math.max(14,Math.min(W-14,x));
    spawn-=dt;if(spawn<=0){spawn=Math.max(.18,.6-el_*.012);var s=18+Math.random()*30;bl.push({x:Math.random()*(W-s),y:-s,s:s,v:130+el_*5+Math.random()*80});}
    c.fillStyle='#0d0b07';c.fillRect(0,0,W,H);
    bl.forEach(function(b){b.y+=b.v*dt;c.fillStyle='#d9a936';c.fillRect(b.x,b.y,b.s,b.s);
      if(b.y+b.s>H-32&&b.y<H-10&&x+12>b.x&&x-12<b.x+b.s)dead=true;});
    bl=bl.filter(function(b){return b.y<H;});
    c.fillStyle='#fff';c.beginPath();c.arc(x,H-22,12,0,7);c.fill();c.fillStyle='#ffd166';c.font='bold 16px sans-serif';c.fillText((el_).toFixed(1)+' ث',10,22);
    if(dead){beep(150,.4);end(Math.floor(el_*10));return;}raf=requestAnimationFrame(loop);}
  raf=requestAnimationFrame(loop);
  return function(){cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);};
}});
/* 12. oddone */
G.push({id:'oddone',name:'لقط المختلف',icon:'🔍',cat:'سرعة',desc:'بين الإيموجي المتشابهة فيه واحد مختلف. اضغطه بسرعة. 30 ثانية.',better:'high',fmt:function(v){return v+' صح';},
mount:function(r,end){
  var P=[['😀','😃'],['🙂','🙃'],['🍎','🍅'],['🐶','🐺'],['🌕','🌝'],['⭐','🌟'],['😡','😠'],['🍊','🏀'],['🔵','🟣'],['🕐','🕑']],score=0,left=30,iv,w=el('div','qg-mid'),top=el('div','qg-top'),sc=el('span','','النقاط: 0'),tl=el('span','','الوقت: 30'),g=el('div','qg-mem');
  top.appendChild(sc);top.appendChild(tl);
  function nx(){g.textContent='';var n=3+Math.min(3,Math.floor(score/4)),p=pick(P),o=Math.floor(Math.random()*n*n);g.style.gridTemplateColumns='repeat('+n+',1fr)';
    for(var i=0;i<n*n;i++){(function(i){var b=el('button','qg-btn g',i===o?p[1]:p[0]);b.type='button';b.style.cssText='font-size:'+(n>4?'1.4':'1.8')+'rem;padding:6px 0';b.addEventListener('pointerdown',function(){if(i===o){score++;beep(760,.06);}else{score=Math.max(0,score-1);beep(200,.15);}sc.textContent='النقاط: '+score;nx();});g.appendChild(b);})(i);}}
  w.appendChild(top);w.appendChild(g);r.appendChild(w);nx();
  iv=setInterval(function(){left--;tl.textContent='الوقت: '+left;if(left<=0){clearInterval(iv);end(score);}},1000);
  return function(){clearInterval(iv);};
}});
var QG={games:G,byId:{}};G.forEach(function(g){QG.byId[g.id]=g;});
/* play overlay. host={submit(id,score,better)->Promise<bool isBest>, board(id)->Promise<[{name,v,me}]>} */
QG.play=function(id,host){
  var g=QG.byId[id];if(!g)return;
  var ov=el('div','qg-ov'),box=el('div','qg-box'),h=el('div','qg-h'),x=el('button','qg-x','✕'),area=el('div','qg-area'),clean=null;
  x.type='button';x.setAttribute('aria-label','إغلاق');
  h.appendChild(el('span','',g.icon));h.appendChild(el('b','',g.name));h.appendChild(x);box.appendChild(h);box.appendChild(area);ov.appendChild(box);document.body.appendChild(ov);
  function close(){if(clean)clean();clean=null;ov.remove();}
  x.addEventListener('click',close);
  function intro(){
    if(clean){clean();clean=null;}area.textContent='';
    var m=el('div','qg-res');m.appendChild(el('div','big',g.icon));m.appendChild(el('p','',g.desc));
    var b=el('button','qg-btn','ابدأ');b.type='button';b.addEventListener('click',run);m.appendChild(b);
    var bd=el('div','qg-bd');m.appendChild(bd);area.appendChild(m);renderBoard(bd,null);
  }
  function renderBoard(bd,mine){
    bd.textContent='';
    host.board(id).then(function(rows){
      if(!rows||!rows.length){bd.appendChild(el('p','','ما فيه نتائج بعد. كن الأول!'));return;}
      bd.appendChild(el('b','','🏆 المتصدرون'));
      rows.slice(0,5).forEach(function(r,i){var d=el('div',r.me?'me':'');d.appendChild(el('span','',String(i+1)));d.appendChild(el('span','',r.name));d.appendChild(el('span','',g.fmt(r.v)));bd.appendChild(d);});
    }).catch(function(){});
  }
  function run(){
    area.textContent='';
    if(clean)clean();
    clean=g.mount(area,function(score){
      if(clean){clean();clean=null;}area.textContent='';
      var m=el('div','qg-res');
      if(score==null){m.appendChild(el('div','big','😅'));m.appendChild(el('p','','ما نجحت هالمرة. جرّب مرة ثانية!'));}
      else{
        m.appendChild(el('p','','نتيجتك'));m.appendChild(el('div','big',g.fmt(score)));var note=el('p','','');m.appendChild(note);
        host.submit(id,score,g.better).then(function(isBest){note.textContent=isBest?'🎉 رقم قياسي جديد لك!':'';renderBoard(bd,score);}).catch(function(){});
      }
      var row=el('div','qg-row'),a=el('button','qg-btn','العب مرة ثانية'),c=el('button','qg-btn g','إغلاق');a.type=c.type='button';
      a.addEventListener('click',run);c.addEventListener('click',close);row.appendChild(a);row.appendChild(c);m.appendChild(row);
      var bd=el('div','qg-bd');m.appendChild(bd);area.appendChild(m);if(score==null)renderBoard(bd);
    });
  }
  intro();
};
/* shared score helpers; db is the adapter object */
QG.hostFor=function(db,me,byKey){
  return {
    submit:function(id,score,better){
      var path='hs/'+id+'/'+me.k;
      return db.doc(path).get().then(function(s){
        var old=s.exists?s.data().v:null,isBest=old==null||(better==='low'?score<old:score>old);
        if(!isBest)return false;
        return db.doc(path).set({v:score,ts:Date.now()}).then(function(){return true;});
      });
    },
    board:function(id){
      var g=QG.byId[id];
      return db.collection('hs/'+id).get().then(function(s){
        var rows=s.docs.map(function(d){var m=byKey(d.id);return {name:m?m.name:d.id,v:d.data().v,me:d.id===me.k};});
        rows.sort(function(a,b){return g.better==='low'?a.v-b.v:b.v-a.v;});return rows;
      });
    }
  };
};
window.QG=QG;
})();
