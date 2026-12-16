/* games2.js — ألعاب قروبنا++ الحصرية. يُحمَّل بعد games.js */
(function(){
if(!window.QG)return;
var G=QG.games;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function beep(f,d){try{var A=window.__qgA||(window.__qgA=new (window.AudioContext||window.webkitAudioContext)());var o=A.createOscillator(),g=A.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(A.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+(d||.1));o.stop(A.currentTime+(d||.1)+.02);}catch(e){}}
function add(g){g.pp=true;G.push(g);QG.byId[g.id]=g;}
var st=document.createElement('style');st.textContent='\
.qg-t{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;max-width:300px;margin:auto;touch-action:none}\
.qg-t div{aspect-ratio:1;border-radius:10px;display:grid;place-items:center;font-weight:800;font-size:1.4rem;background:#241b0c;color:#f4ead2;transition:background .12s}\
.qg-g3{display:grid;gap:6px;width:100%;max-width:300px;margin:auto}\
.qg-g3 button{aspect-ratio:1;border-radius:10px;border:1.5px solid #5a4416;background:#241b0c;color:#f4ead2;font:inherit;font-weight:800;font-size:1.3rem;padding:0}\
.qg-g3 button.on{background:#ffd166;color:#2a1a00}.qg-g3 button.z{visibility:hidden}.qg-g3 button.rv{background:#352810}.qg-g3 button.mn{background:#8b2b2b}\
.qg-kb{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;direction:rtl}.qg-kb button{width:34px;height:38px;border-radius:8px;border:1px solid #5a4416;background:transparent;color:inherit;font:inherit}.qg-kb button:disabled{opacity:.3}\
.qg-bl{position:relative;width:100%;max-width:300px;height:340px;margin:auto;border-radius:14px;border:1.5px solid #d9a936;overflow:hidden;background:#0d0b07}\
.qg-bl button{position:absolute;bottom:-60px;width:54px;height:60px;border:0;background:none;font-size:2.3rem;padding:0;animation:qgUp var(--d,3s) linear forwards}\
@keyframes qgUp{to{transform:translateY(-420px)}}';
document.head.appendChild(st);
function timer(r,sec,tick,done){var left=sec,iv=setInterval(function(){left--;tick(left);if(left<=0){clearInterval(iv);done();}},1000);return function(){clearInterval(iv);};}
function topbar(w,a,b){var t=el('div','qg-top'),x=el('span','',a),y=el('span','',b);t.appendChild(x);t.appendChild(y);w.appendChild(t);return [x,y];}

/* 2048 */
add({id:'g2048',name:'2048',icon:'🔢',cat:'ذكاء',desc:'اسحب لدمج الأرقام المتشابهة. وصّل لأعلى نقاط. تنتهي لما ما يبقى حركات.',better:'high',fmt:function(v){return v+' نقطة';},
mount:function(r,end){
  var b=[],score=0,w=el('div','qg-mid'),tp=topbar(w,'النقاط: 0',''),g=el('div','qg-t'),cells=[],over=false,sx=0,sy=0;
  for(var i=0;i<16;i++){b.push(0);var c=el('div');cells.push(c);g.appendChild(c);}
  var COL={0:'#241b0c',2:'#4a3a18',4:'#6b5222',8:'#c27a1d',16:'#d98b1a',32:'#e0731a',64:'#e04a1a',128:'#e8c13a',256:'#efc92a',512:'#f5d21a',1024:'#ffd84a',2048:'#fff0a0'};
  function put(){var e=b.map(function(v,i){return v?i:-1;}).filter(function(i){return i>-1;});}
  function spawn(){var f=[];b.forEach(function(v,i){if(!v)f.push(i);});if(!f.length)return;b[pick(f)]=Math.random()<.9?2:4;}
  function draw(){b.forEach(function(v,i){var c=cells[i];c.textContent=v||'';c.style.background=COL[v]||'#fff0a0';c.style.color=v>4?'#2a1a00':'#f4ead2';c.style.fontSize=v>=1024?'1rem':v>=128?'1.15rem':'1.4rem';});tp[0].textContent='النقاط: '+score;}
  function line(a){var n=a.filter(Boolean),o=[];for(var i=0;i<n.length;i++){if(n[i]===n[i+1]){o.push(n[i]*2);score+=n[i]*2;i++;}else o.push(n[i]);}while(o.length<4)o.push(0);return o;}
  function move(d){ // 0 L,1 R,2 U,3 D
    if(over)return;var nb=b.slice();
    for(var k=0;k<4;k++){var idx=[0,1,2,3].map(function(j){return d<2?k*4+j:j*4+k;});if(d===1||d===3)idx.reverse();
      var res=line(idx.map(function(i){return b[i];}));idx.forEach(function(i,j){nb[i]=res[j];});}
    if(nb.join()===b.join())return;b=nb;beep(400,.04);spawn();draw();
    if(!can()){over=true;setTimeout(function(){end(score);},700);}
  }
  function can(){for(var i=0;i<16;i++){if(!b[i])return true;var x=i%4,y=(i/4)|0;if(x<3&&b[i]===b[i+1])return true;if(y<3&&b[i]===b[i+4])return true;}return false;}
  g.addEventListener('pointerdown',function(e){sx=e.clientX;sy=e.clientY;});
  g.addEventListener('pointerup',function(e){var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;if(Math.abs(dx)>Math.abs(dy))move(dx<0?0:1);else move(dy<0?2:3);});
  function kd(e){var m={ArrowLeft:0,ArrowRight:1,ArrowUp:2,ArrowDown:3}[e.key];if(m!=null){e.preventDefault();move(m);}}document.addEventListener('keydown',kd);
  w.appendChild(g);r.appendChild(w);spawn();spawn();draw();
  return function(){document.removeEventListener('keydown',kd);};
}});
/* flappy */
add({id:'flappy',name:'الطيّار',icon:'🐦',cat:'أركيد',desc:'اضغط لترفع الطائر وتعدّي بين الأعمدة. كل عمود نقطة.',better:'high',fmt:function(v){return v+' عمود';},
mount:function(r,end){
  var W=300,H=400,cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.className='qg-cv';cv.style.cssText='width:100%;max-width:300px';r.appendChild(cv);var c=cv.getContext('2d');
  var y=H/2,v=0,ps=[],sc=0,t=0,last=performance.now(),raf=0,started=false;
  function flap(e){if(e&&e.preventDefault)e.preventDefault();started=true;v=-290;beep(600,.04);}
  cv.addEventListener('pointerdown',flap);function kd(e){if(e.key===' '||e.key==='ArrowUp')flap(e);}document.addEventListener('keydown',kd);
  function loop(n){var dt=Math.min(.04,(n-last)/1000);last=n;
    if(started){v+=800*dt;y+=v*dt;t-=dt;if(t<=0){t=1.55;ps.push({x:W+10,g:80+Math.random()*(H-260),p:false});}
      ps.forEach(function(p){p.x-=120*dt;if(!p.p&&p.x+36<70){p.p=true;sc++;beep(880,.06);}
        if(70+12>p.x&&70-12<p.x+36&&(y-12<p.g||y+12>p.g+120)){y=1e4;}});}
    ps=ps.filter(function(p){return p.x>-50;});
    c.fillStyle='#0d0b07';c.fillRect(0,0,W,H);c.fillStyle='#d9a936';ps.forEach(function(p){c.fillRect(p.x,0,36,p.g);c.fillRect(p.x,p.g+120,36,H);});
    c.font='26px serif';c.fillText('🐦',58,y+9);c.fillStyle='#ffd166';c.font='bold 22px sans-serif';c.fillText(sc,W/2-6,34);
    if(!started){c.font='14px sans-serif';c.fillText('اضغط للبدء',W/2-30,H/2+50);}
    if(started&&(y>H||y<0)){beep(150,.4);end(sc);return;}raf=requestAnimationFrame(loop);}
  raf=requestAnimationFrame(loop);
  return function(){cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};
}});
/* stack */
add({id:'stack',name:'البرج',icon:'🧱',cat:'أركيد',desc:'اضغط لتنزل الطابق فوق اللي تحته. الزايد ينقص. كل ما علّيت أفضل.',better:'high',fmt:function(v){return v+' طابق';},
mount:function(r,end){
  var W=300,H=400,cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.className='qg-cv';cv.style.cssText='width:100%;max-width:300px';r.appendChild(cv);var c=cv.getContext('2d');
  var L=[{x:75,w:150}],cur={x:0,w:150,d:1},sp=130,raf=0,last=performance.now(),done=false;
  function drop(e){if(e&&e.preventDefault)e.preventDefault();if(done)return;var p=L[L.length-1],lo=Math.max(cur.x,p.x),hi=Math.min(cur.x+cur.w,p.x+p.w),ov=hi-lo;
    if(ov<=2){done=true;beep(150,.4);setTimeout(function(){end(L.length-1);},500);return;}
    L.push({x:lo,w:ov});cur.w=ov;cur.x=0;sp+=6;beep(500+L.length*20,.06);}
  cv.addEventListener('pointerdown',drop);function kd(e){if(e.key===' ')drop(e);}document.addEventListener('keydown',kd);
  function loop(n){var dt=Math.min(.04,(n-last)/1000);last=n;if(!done){cur.x+=cur.d*sp*dt;if(cur.x<0){cur.x=0;cur.d=1;}if(cur.x+cur.w>W){cur.x=W-cur.w;cur.d=-1;}}
    c.fillStyle='#0d0b07';c.fillRect(0,0,W,H);var bh=22,off=Math.max(0,(L.length+1)*bh-H+60);
    L.forEach(function(b,i){c.fillStyle='hsl('+(40+i*9)+' 75% '+(48+i%3*4)+'%)';c.fillRect(b.x,H-(i+1)*bh+off,b.w,bh-2);});
    if(!done){c.fillStyle='#fff';c.fillRect(cur.x,H-(L.length+1)*bh+off,cur.w,bh-2);}
    c.fillStyle='#ffd166';c.font='bold 20px sans-serif';c.fillText(L.length-1,12,28);raf=requestAnimationFrame(loop);}
  raf=requestAnimationFrame(loop);
  return function(){cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};
}});
/* minesweeper */
add({id:'mines',name:'كاسح الألغام',icon:'💣',cat:'ذكاء',desc:'شبكة 8×8 فيها 10 ألغام. افتح كل الخانات الآمنة بأقل وقت. زر 🚩 للتعليم.',better:'low',fmt:function(v){return v+' ث';},
mount:function(r,end){
  var N=8,M=10,mine=[],rev=[],flag=[],num=[],started=false,t0=0,iv,fm=false,left=N*N-M,w=el('div','qg-mid'),tp=topbar(w,'الوقت: 0',''),g=el('div','qg-g3'),btn=[],tm=0;
  g.style.gridTemplateColumns='repeat('+N+',1fr)';
  var fb=el('button','qg-btn g','🚩 تعليم: إيقاف');fb.type='button';fb.addEventListener('click',function(){fm=!fm;fb.textContent='🚩 تعليم: '+(fm?'تشغيل':'إيقاف');});
  function nb(i,f){var x=i%N,y=(i/N)|0;for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;var a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<N&&b<N)f(b*N+a);}}
  function init(s){var c=0;while(c<M){var k=Math.floor(Math.random()*N*N);if(k===s||mine[k])continue;var near=false;nb(s,function(q){if(q===k)near=true;});if(near)continue;mine[k]=1;c++;}
    for(var i=0;i<N*N;i++){num[i]=0;nb(i,function(q){if(mine[q])num[i]++;});}}
  function open(i){if(rev[i]||flag[i])return;rev[i]=1;btn[i].classList.add('rv');left--;
    if(mine[i])return;btn[i].textContent=num[i]||'';if(!num[i])nb(i,open);}
  for(var i=0;i<N*N;i++){(function(i){var b=el('button','');b.type='button';btn.push(b);g.appendChild(b);
    b.addEventListener('click',function(){
      if(rev[i])return;if(fm){flag[i]=!flag[i];b.textContent=flag[i]?'🚩':'';return;}if(flag[i])return;
      if(!started){started=true;init(i);t0=Date.now();iv=setInterval(function(){tp[0].textContent='الوقت: '+Math.floor((Date.now()-t0)/1000);},500);}
      if(mine[i]){clearInterval(iv);mine.forEach(function(m,k){if(m){btn[k].textContent='💣';btn[k].classList.add('mn');}});beep(150,.4);tm=setTimeout(function(){end(null);},1400);return;}
      left=left;rev[i]=0;var before=left;open(i);beep(500,.04);
      if(left<=0){clearInterval(iv);beep(900,.2);tm=setTimeout(function(){end(Math.max(1,Math.round((Date.now()-t0)/1000)));},500);}
    });})(i);}
  w.appendChild(g);w.appendChild(fb);r.appendChild(w);
  return function(){clearInterval(iv);clearTimeout(tm);};
}});
/* slide puzzle */
add({id:'slide',name:'بازل الأرقام',icon:'🧩',cat:'ذكاء',desc:'رتّب الأرقام من 1 إلى 8 بأقل عدد حركات. اضغط الرقم المجاور للفراغ.',better:'low',fmt:function(v){return v+' حركة';},
mount:function(r,end){
  var b=[1,2,3,4,5,6,7,8,0],z=8,mv=0,w=el('div','qg-mid'),tp=topbar(w,'الحركات: 0',''),g=el('div','qg-g3'),bt=[];g.style.gridTemplateColumns='repeat(3,1fr)';
  for(var k=0;k<120;k++){var x=z%3,y=(z/3)|0,o=[];if(x>0)o.push(z-1);if(x<2)o.push(z+1);if(y>0)o.push(z-3);if(y<2)o.push(z+3);var n=pick(o);b[z]=b[n];b[n]=0;z=n;}
  if(b.join()==='1,2,3,4,5,6,7,8,0'){b[8]=b[7];b[7]=0;z=7;}
  for(var i=0;i<9;i++){(function(i){var e=el('button','');e.type='button';e.style.fontSize='1.8rem';bt.push(e);g.appendChild(e);e.addEventListener('click',function(){
    var x=i%3,y=(i/3)|0,zx=z%3,zy=(z/3)|0;if(Math.abs(x-zx)+Math.abs(y-zy)!==1)return;b[z]=b[i];b[i]=0;z=i;mv++;tp[0].textContent='الحركات: '+mv;beep(450,.04);draw();
    if(b.join()==='1,2,3,4,5,6,7,8,0'){beep(900,.3);setTimeout(function(){end(mv);},500);}});})(i);}
  function draw(){b.forEach(function(v,i){bt[i].textContent=v||'';bt[i].className=v?'on':'z';});}
  w.appendChild(g);r.appendChild(w);draw();return function(){};
}});
/* lights out */
add({id:'lights',name:'أطفئ الأنوار',icon:'💡',cat:'ذكاء',desc:'اضغط خانة فتنقلب هي والمجاورة لها. أطفئ كل الأنوار بأقل حركات.',better:'low',fmt:function(v){return v+' حركة';},
mount:function(r,end){
  var N=5,b=[],mv=0,w=el('div','qg-mid'),tp=topbar(w,'الحركات: 0',''),g=el('div','qg-g3'),bt=[];g.style.gridTemplateColumns='repeat(5,1fr)';
  for(var i=0;i<25;i++)b.push(0);
  function tg(i){var x=i%N,y=(i/N)|0;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=x+d[0],c=y+d[1];if(a>=0&&c>=0&&a<N&&c<N)b[c*N+a]^=1;});}
  for(var k=0;k<12;k++)tg(Math.floor(Math.random()*25));if(!b.some(Boolean))tg(12);
  for(var j=0;j<25;j++){(function(j){var e=el('button','');e.type='button';bt.push(e);g.appendChild(e);e.addEventListener('click',function(){tg(j);mv++;tp[0].textContent='الحركات: '+mv;beep(400,.04);draw();if(!b.some(Boolean)){beep(900,.3);setTimeout(function(){end(mv);},500);}});})(j);}
  function draw(){b.forEach(function(v,i){bt[i].className=v?'on':'';});}
  w.appendChild(g);r.appendChild(w);draw();return function(){};
}});
/* words */
var WD=['مدرسة','سيارة','طيارة','شمس','قمر','نجمة','بحر','جبل','صحراء','نخلة','قهوة','شاي','تمر','خيمة','جمل','صقر','حصان','أسد','نمر','ذئب','غزال','كتاب','قلم','مفتاح','جوال','شاشة','لوحة','ساعة','نافذة','باب','طاولة','كرسي','سرير','مطبخ','حديقة','مطار','قطار','سفينة','دراجة','ملعب','هدف','كرة','لاعب','حارس','بطولة','صديق','ضيافة','سفرة','عشاء','فطور'];
add({id:'typing',name:'سرعة الكتابة',icon:'⌨️',cat:'سرعة',desc:'اكتب الكلمة الظاهرة بالضبط. 30 ثانية. أكثر عدد كلمات يفوز.',better:'high',fmt:function(v){return v+' كلمة';},
mount:function(r,end){
  var n=0,cur='',w=el('div','qg-mid'),tp=topbar(w,'الكلمات: 0','الوقت: 30'),wd=el('div',''),inp=el('input','qg-in'),stop;
  wd.style.cssText='font-size:2.4rem;font-weight:800;margin:12px 0';inp.style.width='80%';inp.autocomplete='off';inp.setAttribute('autocapitalize','off');
  function nx(){var q;do{q=pick(WD);}while(q===cur);cur=q;wd.textContent=cur;inp.value='';}
  inp.addEventListener('input',function(){if(inp.value.trim()===cur){n++;tp[0].textContent='الكلمات: '+n;beep(700,.05);nx();}});
  w.appendChild(wd);w.appendChild(inp);r.appendChild(w);nx();setTimeout(function(){inp.focus();},50);
  stop=timer(r,30,function(l){tp[1].textContent='الوقت: '+l;},function(){end(n);});return stop;
}});
add({id:'scramble',name:'رتّب الحروف',icon:'🔤',cat:'ذكاء',desc:'حروف الكلمة مخلوطة. اكتبها صح. 60 ثانية. تقدر تتخطى كلمة.',better:'high',fmt:function(v){return v+' كلمة';},
mount:function(r,end){
  var n=0,cur='',w=el('div','qg-mid'),tp=topbar(w,'الكلمات: 0','الوقت: 60'),wd=el('div',''),inp=el('input','qg-in'),sk=el('button','qg-btn g','تخطي'),stop;
  var P=WD.filter(function(x){return x.length>=4;});
  wd.style.cssText='font-size:2.2rem;font-weight:800;margin:12px 0;letter-spacing:.35em;direction:rtl';inp.style.width='80%';inp.autocomplete='off';sk.type='button';
  function nx(){var q,s;do{q=pick(P);}while(q===cur);cur=q;do{s=shuffle(q.split('')).join('');}while(s===q);wd.textContent=s.split('').join(' ');inp.value='';}
  function nrm(s){return s.trim().replace(/[أإآ]/g,'ا');}
  inp.addEventListener('input',function(){if(nrm(inp.value)===nrm(cur)){n++;tp[0].textContent='الكلمات: '+n;beep(700,.05);nx();}});
  sk.addEventListener('click',nx);
  w.appendChild(wd);w.appendChild(inp);w.appendChild(sk);r.appendChild(w);nx();setTimeout(function(){inp.focus();},50);
  stop=timer(r,60,function(l){tp[1].textContent='الوقت: '+l;},function(){end(n);});return stop;
}});
/* tic tac toe vs bot */
add({id:'ttt',name:'إكس أو ضد البوت',icon:'❌',cat:'ذكاء',desc:'5 جولات ضد البوت. فوز = 3 نقاط، تعادل = نقطة. أقصى نتيجة 15.',better:'high',fmt:function(v){return v+' نقطة';},
mount:function(r,end){
  var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],rd=0,pts=0,b,busy=false,tm=0,w=el('div','qg-mid'),tp=topbar(w,'جولة 1 / 5','النقاط: 0'),g=el('div','qg-g3'),bt=[];g.style.gridTemplateColumns='repeat(3,1fr)';
  function win(b){for(var i=0;i<8;i++){var l=L[i];if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]])return b[l[0]];}return b.every(Boolean)?'D':'';}
  function mm(b,p){var w_=win(b);if(w_==='O')return 1;if(w_==='X')return -1;if(w_==='D')return 0;var best=p==='O'?-9:9;for(var i=0;i<9;i++)if(!b[i]){b[i]=p;var v=mm(b,p==='O'?'X':'O');b[i]='';best=p==='O'?Math.max(best,v):Math.min(best,v);}return best;}
  function bot(){var e=[];b.forEach(function(v,i){if(!v)e.push(i);});if(Math.random()<.35)return pick(e);var bs=-9,m=[];e.forEach(function(i){b[i]='O';var v=mm(b,'X');b[i]='';if(v>bs){bs=v;m=[i];}else if(v===bs)m.push(i);});return pick(m);}
  function draw(){b.forEach(function(v,i){bt[i].textContent=v==='X'?'✕':v==='O'?'◯':'';});}
  function fin(x){busy=true;if(x==='X')pts+=3;else if(x==='D')pts+=1;tp[1].textContent='النقاط: '+pts;beep(x==='X'?900:x==='D'?500:200,.2);
    tm=setTimeout(function(){rd++;if(rd>=5){end(pts);return;}fresh();},900);}
  function fresh(){b=['','','','','','','','',''];busy=false;tp[0].textContent='جولة '+(rd+1)+' / 5';draw();}
  for(var i=0;i<9;i++){(function(i){var e=el('button','');e.type='button';e.style.fontSize='2rem';bt.push(e);g.appendChild(e);e.addEventListener('click',function(){
    if(busy||b[i])return;b[i]='X';beep(520,.04);draw();var x=win(b);if(x){fin(x);return;}busy=true;
    tm=setTimeout(function(){b[bot()]='O';beep(380,.04);draw();var y=win(b);if(y)fin(y);else busy=false;},350);});})(i);}
  w.appendChild(g);r.appendChild(w);fresh();return function(){clearTimeout(tm);};
}});
/* schulte */
add({id:'schulte',name:'جدول الأرقام',icon:'🔟',cat:'سرعة',desc:'اضغط الأرقام من 1 إلى 16 بالترتيب بأسرع وقت.',better:'low',fmt:function(v){return (v/1000).toFixed(2)+' ث';},
mount:function(r,end){
  var n=1,t0=0,w=el('div','qg-mid'),tp=topbar(w,'التالي: 1',''),g=el('div','qg-g3');g.style.gridTemplateColumns='repeat(4,1fr)';
  shuffle([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]).forEach(function(v){var b=el('button','',v);b.type='button';g.appendChild(b);b.addEventListener('pointerdown',function(){
    if(!t0)t0=performance.now();if(v!==n){beep(180,.1);return;}b.classList.add('on');beep(500+v*20,.04);n++;tp[0].textContent='التالي: '+(n>16?'—':n);if(n>16)end(Math.round(performance.now()-t0));});});
  w.appendChild(g);r.appendChild(w);return function(){};
}});
/* balloons */
add({id:'balloons',name:'فرقعة البالونات',icon:'🎈',cat:'سرعة',desc:'فرقع البالونات قبل ما تطير. القنبلة 💣 تنقص 3 نقاط! 25 ثانية.',better:'high',fmt:function(v){return v+' نقطة';},
mount:function(r,end){
  var sc=0,w=el('div','qg-mid'),tp=topbar(w,'النقاط: 0','الوقت: 25'),box=el('div','qg-bl'),sp,stop;
  function mk(){var bomb=Math.random()<.18,b=el('button','',bomb?'💣':pick(['🎈','🎈','🎈','🎈']));b.type='button';b.style.left=Math.random()*(300-54)+'px';b.style.setProperty('--d',(2.2+Math.random()*1.6)+'s');
    b.addEventListener('pointerdown',function(){if(bomb){sc=Math.max(0,sc-3);beep(150,.3);}else{sc++;beep(800,.05);}tp[0].textContent='النقاط: '+sc;b.remove();});
    b.addEventListener('animationend',function(){b.remove();});box.appendChild(b);}
  w.appendChild(box);r.appendChild(w);sp=setInterval(mk,420);mk();
  var s2=timer(r,25,function(l){tp[1].textContent='الوقت: '+l;},function(){clearInterval(sp);end(sc);});
  return function(){clearInterval(sp);s2();};
}});
/* hangman */
var HW=['غزال','زرافة','دلفين','فراشة','عصفور','تفاحة','برتقال','موزة','بطيخ','عنب','رمان','طماطم','جزر','بصل','شوكولاتة','مدرسة','مستشفى','مكتبة','مطعم','سيارة','طائرة','دراجة','قطار','حاسوب','كاميرا','تلفزيون','ثلاجة','مروحة','نظارة','ساعة','حقيبة','مظلة','شجرة','وردة','نخلة','صحراء','جبل','نهر','بحيرة','جزيرة'];
add({id:'hangman',name:'المشنقة',icon:'🪢',cat:'ذكاء',desc:'خمّن الكلمة حرف حرف. 6 أخطاء وتخسر الجولة. كم كلمة تحل متتالية؟',better:'high',fmt:function(v){return v+' كلمة';},
mount:function(r,end){
  var AR='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split(''),solved=0,word='',got={},bad=0,tm=0,w=el('div','qg-mid'),tp=topbar(w,'محلولة: 0','الأخطاء: 0 / 6'),wd=el('div',''),kb=el('div','qg-kb'),btn={};
  wd.style.cssText='font-size:2rem;font-weight:800;letter-spacing:.3em;margin:10px 0;direction:rtl';
  function nz(c){return c.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ئ|ؤ/g,'ي');}
  function show(){wd.textContent=word.split('').map(function(c){return got[nz(c)]?c:'_';}).join(' ');}
  function nx(){var q;do{q=pick(HW);}while(q===word);word=q;got={};bad=0;tp[1].textContent='الأخطاء: 0 / 6';Object.keys(btn).forEach(function(k){btn[k].disabled=false;});show();}
  AR.forEach(function(c){var b=el('button','',c);b.type='button';btn[c]=b;kb.appendChild(b);b.addEventListener('click',function(){
    b.disabled=true;got[c]=1;var hit=word.split('').some(function(x){return nz(x)===c;});
    if(hit){beep(700,.05);show();if(word.split('').every(function(x){return got[nz(x)];})){solved++;tp[0].textContent='محلولة: '+solved;tm=setTimeout(nx,600);}}
    else{bad++;tp[1].textContent='الأخطاء: '+bad+' / 6';beep(180,.12);if(bad>=6){wd.textContent=word;tm=setTimeout(function(){end(solved);},1200);}}});});
  w.appendChild(wd);w.appendChild(kb);r.appendChild(w);nx();return function(){clearTimeout(tm);};
}});
/* higher lower */
add({id:'hilo',name:'أعلى أم أقل',icon:'🃏',cat:'حظ',desc:'خمّن إذا الورقة الجاية أعلى أو أقل. كل تخمين صح يزيد سلسلتك.',better:'high',fmt:function(v){return v+' متتالية';},
mount:function(r,end){
  var cur=1+Math.floor(Math.random()*13),streak=0,tm=0,w=el('div','qg-mid'),tp=topbar(w,'السلسلة: 0',''),cd=el('div',''),row=el('div','qg-row'),up=el('button','qg-btn','⬆️ أعلى'),dn=el('button','qg-btn g','⬇️ أقل');
  var N={1:'A',11:'J',12:'Q',13:'K'};function nm(v){return N[v]||v;}
  cd.style.cssText='width:110px;height:150px;margin:14px auto;border-radius:14px;background:#fff7e0;color:#2a1a00;display:grid;place-items:center;font-size:3rem;font-weight:800;box-shadow:0 0 20px rgba(217,169,54,.4)';
  up.type=dn.type='button';row.appendChild(up);row.appendChild(dn);
  function go(h){var n;do{n=1+Math.floor(Math.random()*13);}while(n===cur);var ok=h?n>cur:n<cur;cd.textContent=nm(n);up.disabled=dn.disabled=true;
    if(ok){streak++;tp[0].textContent='السلسلة: '+streak;beep(800,.1);cur=n;tm=setTimeout(function(){cd.textContent=nm(cur);up.disabled=dn.disabled=false;},700);}
    else{beep(160,.4);tm=setTimeout(function(){end(streak);},900);}}
  up.addEventListener('click',function(){go(true);});dn.addEventListener('click',function(){go(false);});
  cd.textContent=nm(cur);w.appendChild(cd);w.appendChild(row);r.appendChild(w);return function(){clearTimeout(tm);};
}});
})();
