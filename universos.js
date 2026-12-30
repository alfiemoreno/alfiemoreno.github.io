(function(){
document.documentElement.classList.add('js');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), sm=t=>t*t*(3-2*t), lerp=(a,b,t)=>a+(b-a)*t;
let lang='es'; try{lang=localStorage.getItem('am-lang')||'es'}catch(e){}

const T={
 es:{n1:'Campañas',n2:'Sobre mí',n3:'Redes',n4:'Contacto',hold:'Mantén presionado',after:'Alfonso Rodríguez Moreno',h1a:'Creativo',h1b:'Concepto y copy',sub:'Monterrey, México',cta1:'Ver campañas',role:'Creativo',uH2:'y cuentas',uTag:'Elige una estrella',social:'sociales',selected:'Publicaciones seleccionadas',closing:'¿Y si la próxima idea la creamos juntos?',copy:'Copiar correo',copied:'Copiado',up:'Volver al inicio ↑'},
 en:{n1:'Campaigns',n2:'About me',n3:'Social',n4:'Contact',hold:'Press and hold',after:'Alfonso Rodríguez Moreno',h1a:'Creative',h1b:'Concept & copy',sub:'Monterrey, Mexico',cta1:'View campaigns',role:'Creative',uH2:'& accounts',uTag:'Select a star',social:'media',selected:'Selected posts',closing:'What if we dream up the next idea together?',copy:'Copy email',copied:'Copied',up:'Back to top ↑'}
};
const creditos={
 harmon:[
 ['Conceptualización de campaña 360° para el Mundial 2026 y el regreso a clases','360° creative concept for the 2026 World Cup and back-to-school season'],
 ['Dirección del taller de Design Thinking','Design Thinking workshop facilitation'],
 ['Conceptualización y redacción del master copy de campaña','Campaign concept and master copy'],
 ['Desarrollo de guiones para el spot y cinco cápsulas','Scripts for the campaign film and five shorts'],
 ['Adaptación de mensajes para tres públicos','Copy adaptation for three audiences']],
 tota:[
 ['Conceptualización del master copy para el lanzamiento de Frijolitos','Master copy concept for the Frijolitos launch'],
 ['Redacción del eslogan de campaña','Campaign tagline development']],
 nascar:[
 ['Conceptualización integral de la campaña para La Costeña USA × NASCAR','Creative concept for La Costeña USA × NASCAR'],
 ['Desarrollo de la línea gráfica y copywriting en inglés','Visual direction and English copywriting'],
 ['Diseño de la dinámica para ganar boletos','Race ticket giveaway concept'],
 ['Coordinación creativa con el equipo de Estados Unidos','Creative coordination with the US team']],
 flavor:[
 ['Naming de equipos para La Costeña FC en colaboración con el equipo creativo','Team naming for La Costeña FC in collaboration with the creative team'],
 ['Diseño de retos y dinámicas de participación','Collaborative development of fan challenges'],
 ['Desarrollo conjunto de la propuesta visual','Collaborative development of the visual concept']],
 tastemakers:[
 ['Creación de la campaña 360° para La Costeña USA','360° campaign development for La Costeña USA'],
 ['Conceptualización del concurso y diseño de la mecánica de participación','Contest concept and entry mechanics'],
 ['Desarrollo de la comunicación para las cinco etapas del concurso','Communications across five stages of the competition']],
 logrand:[
 ['Conceptualización de campañas tácticas y de temporada','Seasonal and tactical campaign concepts'],
 ['Naming de sorteos y creación de personajes','Prize draw naming and character development'],
 ['Conceptualización de activaciones, happenings y photo opportunities','Activation, event and photo opportunity concepts'],
 ['Diseño de experiencias en sala y comunicación de campaña','On-site guest experiences and campaign messaging']],
 redes:[['Estrategia creativa y planeación integral de parrillas de contenido','Creative strategy and end-to-end content calendar planning'],['Conceptualización de contenido para redes sociales','Social content concepts'],['Redacción de publicaciones y carruseles','Post and carousel copywriting']]
};
function bullets(k){return '<ul class="roles">'+creditos[k].map(pair=>'<li>'+pair[en()?1:0]+'</li>').join('')+'</ul>'}
const en=()=>lang==='en', say=(a,b)=>en()?b:a;
const CASES=[
 {id:'harmon',p:[-2.42,.78],t:'Harmon Hall',s:'Ponte la camiseta'},
 {id:'tota',p:[.08,1.41],t:'Doña Tota',s:'Frijolitos'},
 {id:'nascar',p:[2.4,.61],t:'La Costeña × NASCAR',s:'Ignite the Track'},
 {id:'flavor',p:[2.23,-.77],t:'Flavor of the Game',s:'La Costeña USA'},
 {id:'tastemakers',p:[-.03,-1.42],t:'Tastemakers',s:'La Costeña USA'},
 {id:'logrand',p:[-2.34,-.62],t:'Logrand',s:{es:'Mi función',en:'My role'}}
];
const tt=v=>typeof v==='string'?v:v[lang];
let mediaObserver, trackObserver, typeObserver;

/* ================= universo Harmon Hall ================= */
const A='assets/harmon/';
const HH={

 q:{es:'Ponte la camiseta y entrena tu inglés.',en:'Ponte la camiseta y entrena tu inglés.'},
 qk:{es:['entrena','tu','inglés'],en:['entrena','tu','inglés']},
 meta:{es:['Harmon Hall Mundial 2026 + Back to School','Al aire'],en:['Harmon Hall World Cup 2026 + Back to School','On air']},

 scroll:{es:'Sigue bajando',en:'Keep scrolling'},
 top:{es:['Cinco cápsulas','Mexicanismos en traducción literal'],en:['Five shorts','Mexican expressions, translated literally']},
 caps:[
  {w:'The Bread',n:{es:'El Ligue',en:'The Flirt'},img:'c1',s:['sticker5','sticker3'],bg:'#ffff01',fg:'#0b0b0b',wc:'#0b0b0b',
   mx:'Excuse me, gorgeous… what time do you go for <em>the bread</em>?',ex:'Wait… bread?',cta:{es:'Que tu ligue no se quede en la banca.',en:'Don’t leave your crush on the bench.'}},
  {w:'The Sting',n:{es:'El Peligro Culinario',en:'Culinary Danger'},img:'c2',s:['sticker1','sticker6'],bg:'#0b0b0b',fg:'#f6f6f2',wc:'#ffff01',
   mx:'Bro, wacha! That’s salsa <em>stings very hot</em>!',ex:'Stings? Like a bee?!',cta:{es:'Salva a la afición de la salsa que sí pica.',en:'Save the fans from the salsa that actually burns.'}},
  {w:'Little Now',n:{es:'El Ahorita',en:'The Ahorita'},img:'c3',s:['sticker2','sticker4'],bg:'#f6f6f2',fg:'#0b0b0b',wc:'#0b0b0b',
   mx:'Relax friend… we go in, <em>little now</em>.',ex:'Little now? As in a few seconds?',cta:{es:'No los dejes perdidos en el tiempo.',en:'Don’t leave them lost in time.'}},
  {w:'Batteries',n:{es:'Dando Ánimos',en:'Cheering On'},img:'c4',s:['sticker3','sticker5'],bg:'#14e014',fg:'#0b0b0b',wc:'#0b0b0b',
   mx:'Come on dude, focus! <em>Put the batteries</em> on!',ex:'Batteries? Am I a robot?',cta:{es:'Que tus ánimos no se queden en la banca.',en:'Don’t leave your cheering on the bench.'}},
  {w:'Evil of the Pig',n:{es:'El Cansancio',en:'The Food Coma'},img:'c5',s:['sticker6','sticker1'],bg:'#ffff01',fg:'#0b0b0b',wc:'#0b0b0b',
   mx:'Sorry Sarah, I can’t work right now. I have <em>the evil of the pig</em>.',ex:'An evil pig? Is it contagious?!',cta:{es:'Que el inglés no te caiga pesado.',en:'Don’t let English weigh you down.'}}
 ],
 cap:{es:'Cápsula',en:'Capsule'}, snd:{es:'Ver con sonido',en:'Watch with sound'}, sndOff:{es:'Silenciar',en:'Mute'},

 heroT:{es:['Spot','Ponte la camiseta'],en:['Campaign film','Ponte la camiseta']},
 nums:[[1,{es:'spot',en:'film'}],[5,{es:'cápsulas',en:'shorts'}],[3,{es:'públicos',en:'audiences'}]],
 copyH:{es:'Adaptaciones por audiencia',en:'Audience adaptations'},
 aud:{es:['Adultos','Papás de niños','Papás de preadolescentes'],en:['Adults','Parents of kids','Parents of preteens']},
 lines:[
  ['Deja de hablarle a los gringos con puras señas.','Si contestas el teléfono de la oficina y cuelgas por un "hello".','Si tu empresa factura en dólares y tú usas el traductor de Google.'],
  ['Que tu hijo sí sepa gritarle "pásala" al turista en la cascarita.','Enséñale a pedir su Double Bacon Cheeseburger sin apuntar al menú.','Que no te traiga de traductor personal cada que juega Roblox.'],
  ['Imagina toparse a Mr Beast en el mall y quedarse congelado por no saber qué decirle.','Que el niño gringo no lo chamaquee al cambiar la estampa difícil de Messi.','Si el "six-seven" es lo único que tu pre-teen sabe decir en inglés.']],
 tags:['Ponte la camiseta y entrena tu inglés.','Ponle la camiseta y entrena su inglés.','Ponte la camiseta y entrena su inglés.'],
 res:{es:['Harmon Hall','Mundial 2026 y regreso a clases'],en:['Harmon Hall','World Cup 2026 and back to school']}
};
let hhIdx=0, hhAud=0, hhTyper=null, hhBusy=false, hhSlIn=false, hhPlayCap=()=>{}, hhPauseCap=()=>{};
function hhTemplate(i){
  const qWords=HH.q[lang].split(' ').map(w=>`<span class="w${HH.qk[lang].some(k=>w.toLowerCase().includes(k))?' k':''}">${w}</span>`).join(' ');
  const L=HH;
  return `
  <article class="hh" id="u-harmon">
   <div class="hh-open" id="hhOpen">
    <div class="stick">
     <video aria-hidden="true" id="avance" data-src="${A}corte.mp4" poster="${A}hh-HERO.jpg" muted playsinline loop preload="none"></video><div class="hh-q"><span class="lbl">0${i+1} / 0${CASES.length} Harmon Hall</span><p id="hhQ">${qWords}</p></div>
     <div class="hh-flood" id="hhFlood">
      <div class="pitch" aria-hidden="true"></div>
      <div class="hh-meta"><span>${L.meta[lang][0]}</span><span>${L.meta[lang][1]}</span></div>
      <img class="hh-j a" src="${A}jersey.webp" alt="" data-d="1">
      <img class="hh-j b" src="${A}jersey-60.webp" alt="" data-d="-1">
      <img class="hh-emb" id="hhEmb" src="${A}emblema.webp" alt="Ponte la camiseta y entrena tu inglés">
      <img class="hh-st" src="${A}sticker1.webp" alt="" style="left:22%;top:16%;rotate:-10deg">
      <img class="hh-st" src="${A}sticker3.webp" alt="" style="right:26%;bottom:10%;rotate:8deg">
      <img class="hh-st" src="${A}sticker2.webp" alt="" style="left:30%;bottom:8%;rotate:6deg">
      <img class="hh-st" src="${A}sticker4.webp" alt="" style="right:10%;top:44%;rotate:-6deg">
      <span class="hh-hint k-lbl">${L.scroll[lang]}</span>
     </div>
    </div>
   </div>
   <div class="hh-two">
    <h3 class="rv">Ponte la camiseta</h3>
    <div class="rv">${bullets('harmon')}</div>
   </div>
   <div class="hh-hero">
    <div class="hh-hero-h"><span class="k-lbl">${L.heroT[lang][0]} 1:28</span><p class="rv">${L.heroT[lang][1]}</p></div>
    <div class="win big rv"><div class="wbar"><span>_HH_PLC_2026_HERO.mp4</span><i></i></div><div class="wv"><video id="hhHero" controls poster="${A}hh-HERO.jpg" data-src="${A}hh-HERO.mp4" muted playsinline preload="none" aria-label="${L.heroT[lang][0]}"></video><button type="button" class="snd" data-cur>${L.snd[lang]}</button></div></div>
   </div>
   <div class="hh-sl" id="hhSl" tabindex="0" aria-roledescription="carrusel" aria-label="${L.top[lang][0]}">
    ${L.caps.map((c,k)=>`
    <section class="hs${k===hhIdx?' on':''}" style="--bg:${c.bg};--fgc:${c.fg};--wc:${c.wc}" aria-hidden="${k!==hhIdx}">
     <div class="word" data-p="0.35">${c.w}</div>
     <img class="fl s1" data-p="1.3" src="${A}${c.s[0]}.webp" alt="">
     <div class="win" data-p="0.7"><div class="wbar"><span>_HH_PLC_2026_C0${k+1}.mp4</span><i></i></div><div class="wv"><video controls poster="${A}hh-C0${k+1}.jpg" data-src="${A}hh-C0${k+1}.mp4" muted loop playsinline preload="none" aria-label="${c.n[lang]}"></video><button type="button" class="snd" data-cur>${L.snd[lang]}</button></div></div>
     <img class="fl s2" data-p="1.6" src="${A}${c.s[1]}.webp" alt="">
     <div class="chat" data-p="1.1"><div class="bar"><i></i></div><p>${c.mx}</p></div>
     <div class="bub" data-p="1.4">${c.ex}</div>
     <div class="info" data-p="0.5"><span class="k-lbl">${L.cap[lang]} 0${k+1}</span><b>${c.n[lang]}</b><span>${c.cta[lang]}</span></div>
    </section>`).join('')}
    <div class="hh-top"><span>${L.top[lang][0]}</span><span>${L.top[lang][1]}</span></div>
    <div class="hh-ctl">
     <button type="button" id="hhPrev" data-cur aria-label="${lang==='es'?'Cápsula anterior':'Previous capsule'}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3 5 8l5 5"/></svg></button>
     <span class="n" id="hhN">0${hhIdx+1} / 05</span>
     <button type="button" id="hhNext" data-cur aria-label="${lang==='es'?'Siguiente cápsula':'Next capsule'}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3l5 5-5 5"/></svg></button>
    </div>
   </div>
   <div class="hh-proof">
    <div class="hh-nums" id="hhNums">${L.nums.map(([n,l])=>`<div><b data-to="${n}">${n}</b><span>${l[lang]}</span></div>`).join('')}</div>
    <div class="hh-kvs" id="hhKvs" tabindex="0" aria-label="Key visuals">${[1,2,3,4,5,6].map(n=>`<img src="${A}kv${n}.webp" alt="Key visual ${n}" loading="lazy" draggable="false">`).join('')}<img src="${A}fotos.webp" alt="${lang==='es'?'Banco de 20 fotografías':'Bank of 20 photographs'}" loading="lazy" draggable="false" style="aspect-ratio:auto"></div>
    <div class="hh-copy">
     <div><span class="k-lbl" style="color:rgba(246,246,242,.55)">Master copy</span><h3 style="font-size:clamp(32px,3.4vw,56px);margin-top:12px">${L.copyH[lang]}</h3>
      <div class="tabs" id="hhTabs">${L.aud[lang].map((a,k)=>`<button type="button" data-cur aria-pressed="${k===hhAud}">${a}</button>`).join('')}</div></div>
     <p class="copyline" id="hhLine" aria-live="off"></p>
    </div>
    <div class="hh-stk">${[1,2,3,4,5,6].map(n=>`<img src="${A}sticker${n}.webp" alt="Sticker ${n}" loading="lazy">`).join('')}<span class="k-lbl" style="color:rgba(246,246,242,.55)">Sticker pack WhatsApp</span></div>
    <div class="hh-res"><span class="k-lbl" style="color:rgba(246,246,242,.55)">${L.res[lang][0]}</span><strong>${L.res[lang][1]}</strong></div>
   </div>
  </article>`;
}
function hhGo(n){
  const sl=$('#hhSl'); if(!sl||hhBusy) return; const sl_=[...sl.querySelectorAll('.hs')]; const N=sl_.length;
  const to=(n+N)%N; if(to===hhIdx) return; const dir=(n>hhIdx||(hhIdx===N-1&&to===0))&&!(hhIdx===0&&to===N-1)?1:-1;
  const a=sl_[hhIdx], b=sl_[to]; hhBusy=true; a.inert=true; b.inert=false;
  b.classList.add('on'); b.setAttribute('aria-hidden','false'); a.setAttribute('aria-hidden','true');
  const D=RM?0:560, E='cubic-bezier(.7,0,.2,1)';
  b.style.zIndex=2; a.style.zIndex=1;
  const from=dir>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)';
  b.animate([{clipPath:from},{clipPath:'inset(0 0 0 0)'}],{duration:D,easing:E});
  b.querySelectorAll('[data-p]').forEach(el=>{ const k=parseFloat(el.dataset.p); el.animate([{transform:`translateX(${dir*k*38}vw)`},{transform:'translateX(0)'}],{duration:RM?0:D+120,easing:'cubic-bezier(.16,1,.3,1)'}); });
  a.querySelectorAll('[data-p]').forEach(el=>{ const k=parseFloat(el.dataset.p); el.animate([{transform:'translateX(0)'},{transform:`translateX(${-dir*k*14}vw)`}],{duration:D,easing:E}); });
  setTimeout(()=>{ a.classList.remove('on'); a.style.zIndex=''; b.style.zIndex=''; hhBusy=false; },D);
  const av=a.querySelector('video'); if(av){ av.pause(); av.muted=true; } a.querySelector('.snd') && (a.querySelector('.snd').textContent=HH.snd[lang]);
  hhIdx=to; $('#hhN').textContent='0'+(to+1)+' / 05'; hhPlayCap();
}
function hhType(){
  const el=$('#hhLine'); if(!el) return; clearTimeout(hhTyper);
  if(RM){el.textContent=HH.lines[hhAud][0]+' '+HH.tags[hhAud];return}let li=0;
  const run=()=>{ const txt=HH.lines[hhAud][li%3], tag=HH.tags[hhAud]; let c=0;
    const step=()=>{ c++; el.innerHTML=txt.slice(0,c)+'<span class="caret"></span>'+(c>=txt.length?`<span class="tag">${tag}</span>`:'');
      if(c<txt.length) hhTyper=setTimeout(step,RM?0:26); else hhTyper=setTimeout(()=>{li++; run();},2600); };
    step(); };
  run();
}
function initHH(){
  const sl=$('#hhSl'); if(!sl) return;
  $('#hhPrev').onclick=()=>hhGo(hhIdx-1); $('#hhNext').onclick=()=>hhGo(hhIdx+1);
  sl.onkeydown=e=>{ if(e.key==='ArrowRight'){hhGo(hhIdx+1);e.preventDefault();} if(e.key==='ArrowLeft'){hhGo(hhIdx-1);e.preventDefault();} };
  let x0=null; sl.onpointerdown=e=>{x0=e.target.closest(".wv")?null:e.clientX}; sl.onpointerup=e=>{ if(x0===null) return; const d=e.clientX-x0; if(Math.abs(d)>50) hhGo(hhIdx+(d<0?1:-1)); x0=null; };
  $$('#hhTabs button').forEach((b,k)=>b.onclick=()=>{ hhAud=k; $$('#hhTabs button').forEach((x,j)=>x.setAttribute('aria-pressed',j===k)); hhType(); });
  initMedia();
  // arrastre de KVs
  const s=$('#hhKvs'); let d=false,xs=0,s0=0,v=0,lx=0;
  s.onpointerdown=e=>{d=true;xs=lx=e.clientX;s0=s.scrollLeft;s.classList.add('drag');s.setPointerCapture(e.pointerId)};
  s.onpointermove=e=>{ if(!d) return; v=e.clientX-lx; lx=e.clientX; s.scrollLeft=s0-(e.clientX-xs); };
  s.onpointerup=s.onpointercancel=()=>{ if(!d) return; d=false; s.classList.remove('drag'); (function g(){ v*=.92; s.scrollLeft-=v; if(Math.abs(v)>.5) requestAnimationFrame(g); })(); };
}
function initMedia(){
 mediaObserver?.disconnect();
 const start=v=>{ if(!v.src)v.src=v.dataset.src; if(!RM && !v.dataset.stopped)v.play().catch(()=>{}); };
 const stop=v=>{v.pause(); v.muted=true};
 const clips=$$('#hhSl video');
 hhPlayCap=()=>{ if(hhSlIn)start(clips[hhIdx]); };
 mediaObserver=new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting:visible})=>{
  if(v.id==='hhSl'){hhSlIn=visible; if(visible)hhPlayCap();else clips.forEach(stop)}
  else if(visible)start(v);else stop(v);
 }),{threshold:.19});
 mediaObserver.observe($('#hhSl'));mediaObserver.observe($('#hhHero'));mediaObserver.observe($('#avance'));
 $$('.wv video').forEach(v=>{
   v.src=v.dataset.src;
   v.onpause=()=>{if(!v.muted && !v.ended)v.dataset.stopped='1'};
   v.onplay=()=>{delete v.dataset.stopped};
   v.onvolumechange=()=>{v.parentElement.querySelector('.snd').hidden=!v.muted};
   v.parentElement.querySelector('.snd').onclick=()=>{
     $$('.wv video').forEach(o=>{if(o!==v)o.muted=true});
     v.currentTime=0; v.muted=false; v.play().catch(()=>{v.muted=true});
   };
 });
 typeObserver?.disconnect();
 typeObserver=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)hhType();else clearTimeout(hhTyper)});
 typeObserver.observe($('#hhLine'));
}

function hhFrame(){
  const op=$('#hhOpen'); if(!op) return; const r=op.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return;
  const p=clamp(-r.top/Math.max(1,r.height-innerHeight));
  const ws=$('#hhQ').children, on=Math.ceil((.5+.5*clamp(p/.22))*ws.length);
  for(let i=0;i<ws.length;i++) ws[i].classList.toggle('on',i<on);
  const f=sm(clamp((p-.36)/.22)); $('#hhFlood').style.clipPath=`circle(${f*150}% at 50% 56%)`;
  const e=sm(clamp((p-.5)/.14)); const emb=$('#hhEmb'); emb.style.opacity=e; emb.style.transform=`scale(${2.2-1.2*e}) rotate(${(1-e)*-8}deg)`;
  $$('#hhFlood .hh-j').forEach(j=>{ const k=sm(clamp((p-.56)/.2)), dd=+j.dataset.d; j.style.transform=`translate3d(${(1-k)*dd*-60}vw,${(p-.7)*-120}px,0) rotate(${(1-k)*dd*-30 + dd*-6}deg)`; });
  $$('#hhFlood .hh-st').forEach((st,i)=>{ const k=clamp((p-.64-i*.05)/.1); st.style.scale=k<=0?0:(k<1?(1-Math.pow(1-k,3))*1.08:1); st.style.translate=`0 ${(p-.8)*-200*(i%2?1:-1)}px`; });
}

/* ================= universo La Costeña × NASCAR ================= */
const NA='assets/nascar/';
const NS={
 meta:{es:['La Costeña® × NASCAR','Texas Motor Speedway 4 may 2025'],en:['La Costeña® × NASCAR','Texas Motor Speedway May 4, 2025']},

 ins:{es:'La Costeña USA × NASCAR',en:'La Costeña USA × NASCAR'},
 top:{es:'12 piezas en 4 fases',en:'12 pieces in 4 phases'},
 hint:{es:'Arrastra o usa las flechas',en:'Drag or use the arrows'},
 phN:['Strong teasing','Reinforced teasing','Dinámica','Landing D-Day'],
 posts:[
  ['p1-story',1,'Story teaser','Get ready to ignite the track.'],
  ['p1-post',1,'Announcement','La Costeña is proud to join NASCAR as an official sponsor for our upcoming events in TMS on 5/4/25.'],
  ['p2-master',2,'Master countdown','Countdown to IGNITE THE TRACK.'],
  ['p2-buckle',2,'Stay tuned','Stay tuned — things are heating up as we get closer to the big race.'],
  ['p3-giveaway',3,'Giveaway','WIN GRANDSTAND TICKETS to Texas Motor Speedway!'],
  ['p3-double',3,'Double ticket','Win a double ticket! Show us how you engineer flavor with La Costeña.'],
  ['p3-nachos',3,'Snack idea 1 Pit Stop Crew','Fuel your race day with flavor! Load your nachos with La Costeña® Nacho Jalapeños.'],
  ['p3-burrito',3,'Snack idea 2 Pit Stop Crew','Start your engines… and your appetite!'],
  ['p4-dminus1',4,'D-1','The wait is OVER! Tomorrow, La Costeña and NASCAR join forces to set the track on FIRE.'],
  ['p4-story',4,'D-1 story','Tomorrow, we spice up the track.'],
  ['p4-findus',4,'Find us here!','Come experience the perfect pit stop for foodies and fans alike.'],
  ['p4-thanks',4,'Thanks for joining us!','From the track to your table, your energy kept our Pit Stop Crew going strong.']
 ],
 ratio:{'p1-story':720/1280,'p4-story':720/1280,'p2-master':1400/788},

 explo:{es:'Exploraciones de línea gráfica',en:'Art direction explorations'},
 res:{es:['Resultado','Patrocinio oficial en Texas Motor Speedway, 4 de mayo de 2025'],en:['Result','Official sponsorship at Texas Motor Speedway, May 4, 2025']}
};
let nasP=0, nasT=0, nasIdx=-1, nasCards=[], nasAuto=0, nasIn=false, nasLast=0;
function nasTemplate(i){
  const L=NS;
  return `
  <article class="nas" id="u-nascar">
   <div class="nas-open" id="nasOpen">
    <div class="stick">
     <div class="nas-lines" aria-hidden="true"></div>
     <div class="nas-red" id="nasRed" aria-hidden="true"></div>
     <div class="nas-meta"><span class="k-lbl">0${i+1} / 0${CASES.length} ${L.meta[lang][0]}</span><span class="k-lbl">${L.meta[lang][1]}</span></div>
     <h3 class="nas-title" id="nasTitle"><span class="a">Ignite</span><span class="b">the track</span></h3>
     <p class="nas-ins" id="nasIns">${L.ins[lang]}</p>
     <div class="nas-logos"><img src="${NA}logo-lc.webp" alt="La Costeña"><img class="nl" src="${NA}logo-nascar.webp" alt="NASCAR"></div>
     <div class="nas-check" id="nasCheck" aria-hidden="true"></div>
    </div>
   </div>
   <div class="nas-trk">
    <div class="nas-stage" id="nasStage" tabindex="0" aria-roledescription="carrusel" aria-label="${L.top[lang]}">
     ${L.posts.map(([f,ph,t],k)=>`<div class="nas-card" data-k="${k}"><img src="${NA}${f}.webp" alt="${t}" draggable="false" loading="lazy"></div>`).join('')}
     <span class="nas-top k-lbl">${L.top[lang]}</span>
     <div class="nas-ph"><small id="nasPhS">Phase</small><b id="nasPhB">Phase 1</b></div>
    </div>
    <aside class="nas-rail">
     <div class="nas-swap" id="nasInfo"></div>
     <div>
      <div class="nas-dots" id="nasDots">${L.posts.map(()=>'<i></i>').join('')}</div>
      <div class="ctl" style="margin-top:16px">
       <button type="button" id="nasPrev" data-cur aria-label="${lang==='es'?'Pieza anterior':'Previous piece'}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3 5 8l5 5"/></svg></button>
       <button type="button" id="nasNext" data-cur aria-label="${lang==='es'?'Siguiente pieza':'Next piece'}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3l5 5-5 5"/></svg></button>
       <span class="n" id="nasN">01 / 12</span>
      </div>
      <p class="k-lbl" style="margin-top:12px">${L.hint[lang]}</p>
     </div>
    </aside>
   </div>
   <div class="nas-proof">
    <div class="raceCredits rv"><h3>Ignite the Track</h3>${bullets('nascar')}</div>
    <div class="nas-explo">${[1,2].map(n=>`<figure class="rv"><img width="1100" height="727" src="${NA}explo-${n}.webp" alt="${L.explo[lang]} ${n}" loading="lazy"><figcaption class="k-lbl">${L.explo[lang]} 0${n}</figcaption></figure>`).join('')}</div>
    <div class="nas-res"><span class="k-lbl">${L.res[lang][0]}</span><strong>${L.res[lang][1]} <a href="https://www.instagram.com/_mexicorico/" target="_blank" rel="noopener">@_mexicorico ↗</a></strong></div>
   </div>
  </article>`;
}
// tabla de profundidad (de la referencia): d = -1 sale por el frente, d = 5 llega desde la bruma
const NKX=[1.15,.64,.43,.31,.22,.15,.1],NKF=[1.08,.9,.8,.73,.68,.64,.61],NKH=[1.0,.68,.5,.38,.29,.22,.17],NKB=[0,0,1.5,4,7,11,16],NKO=[1,1,1,1,.86,.5,0];
function initNAS(){
  const st=$('#nasStage'); if(!st) return;
  nasCards=[...st.querySelectorAll('.nas-card')].map(e=>{ const f=NS.posts[+e.dataset.k][0]; return {e,r:NS.ratio[f]||820/1002,f:'',o:''}; });
  nasIdx=-1; nasT=Math.round(nasT); nasP=nasT;
  $('#nasPrev').onclick=()=>{ nasT=Math.round(nasT)-1; nasAuto=performance.now()+9000; };
  $('#nasNext').onclick=()=>{ nasT=Math.round(nasT)+1; nasAuto=performance.now()+9000; };
  st.onkeydown=e=>{ if(e.key==='ArrowRight'){nasT=Math.round(nasT)+1;e.preventDefault();} if(e.key==='ArrowLeft'){nasT=Math.round(nasT)-1;e.preventDefault();} nasAuto=performance.now()+9000; };
  let down=false,sx=0,s0=0,mv=0;
  st.onpointerdown=e=>{ down=true; sx=e.clientX; s0=nasT; mv=0; st.setPointerCapture(e.pointerId); st.classList.add('drag'); };
  st.onpointermove=e=>{ if(!down) return; const dx=e.clientX-sx; mv=Math.max(mv,Math.abs(dx)); nasT=s0+dx/Math.max(150,st.clientWidth*.22); };
  st.onpointerup=st.onpointercancel=e=>{ if(!down) return; down=false; st.classList.remove('drag'); nasAuto=performance.now()+9000;
    if(mv<6){ const hit=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.classList&&x.classList.contains('nas-card')); if(hit){ const N=nasCards.length; let d=((+hit.dataset.k-Math.round(nasT))%N+N)%N; if(d>0) nasT=Math.round(nasT)+d; } }
    nasT=Math.round(nasT); };
  trackObserver?.disconnect(); trackObserver=new IntersectionObserver(es=>{ nasIn=es[0].isIntersecting; },{threshold:.4});trackObserver.observe(st);
  nasAuto=performance.now()+4000;
}
function nasFrame(now){
  // entrada
  const op=$('#nasOpen'); if(op){ const r=op.getBoundingClientRect();
    if(r.bottom>0&&r.top<innerHeight){ const p=RM?.85:clamp(.23+.77*(-r.top/Math.max(1,r.height-innerHeight)));
      $('#nasRed').style.clipPath=`inset(0 ${(1-sm(clamp(p/.35)))*100}% 0 0)`;
      const t=$('#nasTitle'); t.children[0].style.transform=`translateX(${(1-sm(clamp((p-.12)/.3)))*110}vw)`; t.children[1].style.transform=`translateX(${(1-sm(clamp((p-.2)/.3)))*120}vw)`;
      $('#nasCheck').style.backgroundPositionX=`${-p*2400}px`; $('#nasIns').style.opacity=sm(clamp((p-.55)/.15)); } }
  // pista
  const st=$('#nasStage'); if(!st||!nasCards.length) return;
  const dt=Math.min(50,now-(nasLast||now)); nasLast=now;
  if(!RM && nasIn && now>nasAuto){ nasT=Math.round(nasT)+1; nasAuto=now+3400; }
  nasP = RM ? nasT : nasP+(nasT-nasP)*(1-Math.exp(-dt*.0072)); if(Math.abs(nasT-nasP)<.0004) nasP=nasT;
  const W=st.clientWidth,H=st.clientHeight,N=nasCards.length, base=H;
  const r=st.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return;
  nasCards.forEach((m,i)=>{ let d=((i-nasP)%N+N)%N; if(d>N-1) d-=N; if(d>5.5){ m.e.style.opacity=0; m.o='0'; return; }
    const k=clamp(d+1,0,6),a=Math.floor(k),b=Math.min(6,a+1),t=k-a,mix=A=>A[a]+(A[b]-A[a])*t;
    let h=mix(NKH)*H, w=h*m.r; const mw=W*(W<700?.62:.7)*mix(NKH)/.68; if(w>mw){ w=mw; h=w/m.r; }
    const s=h/base, x=mix(NKX)*W-w/2, y=mix(NKF)*H-h;
    m.e.style.width=(base*m.r)+'px'; m.e.style.height=base+'px';
    m.e.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`;
    const bl=mix(NKB)/Math.max(s,.05), fs=bl<.3?'none':`blur(${bl.toFixed(1)}px)`, o=mix(NKO).toFixed(3);
    if(fs!==m.f){m.f=fs;m.e.style.filter=fs} if(o!==m.o){m.o=o;m.e.style.opacity=o}
    m.e.style.zIndex=100-Math.round(d*10); });
  const idx=((Math.round(nasP)%N)+N)%N;
  if(idx!==nasIdx){ nasIdx=idx; const [f,ph,t,c]=NS.posts[idx]; const info=$('#nasInfo');
    info.classList.add('out'); setTimeout(()=>{ info.innerHTML=`<p class="ph">Phase ${ph}</p><span class="k-lbl">${NS.phN[ph-1]}</span><h4>${t}</h4><p class="co">“${c}”</p>`; info.classList.remove('out'); },RM?0:180);
    $('#nasPhB').textContent='Phase '+ph; $('#nasPhS').textContent=NS.phN[ph-1];
    $('#nasN').textContent=String(idx+1).padStart(2,'0')+' / '+N;
    [...$('#nasDots').children].forEach((d,j)=>d.classList.toggle('on',j<=idx)); }
}

/* ================= universo Flavor of the Game ================= */
const FA='assets/flavor/';
const FG={
 teams:[
  {id:'savory',n:'Savory Squad',prod:{es:'Frijoles',en:'Beans'},bg:'#e6883c',tx:'#1c1c1c',ink:'#1c1c1c',acc:'#ffe3c4',nick:{es:'Los intensos',en:'The intense ones'},

   tr:{es:['Se involucran emocionalmente en cada partido','No se levantan de la pantalla','Buscan comidas que no los distraigan'],en:['Emotionally invested in every match','Never leave the screen','Want food that doesn’t distract them']}},
  {id:'spice',n:'Spice Alliance',prod:{es:'Jalapeño',en:'Jalapeño'},bg:'#2e6b40',ink:'#10261a',acc:'#9be8b0',nick:{es:'Los compas',en:'The crew'},

   tr:{es:['Disfrutan cocinar en grupo','Prefieren recetas que rindan y se compartan','La comida es excusa para convivir'],en:['Love cooking together','Prefer recipes that stretch and get shared','Food is an excuse to hang out']}},
  {id:'salsa',n:'Salsa United',prod:{es:'Salsa',en:'Salsa'},bg:'#e9c93a',ink:'#1c1c1c',acc:'#fcf151',tx:'#1c1c1c',nick:{es:'Los celebradores',en:'The celebrators'},

   tr:{es:['Celebran cada jugada, no solo el resultado','Aman compartir, pasar platos y probar de todo','El ambiente importa tanto como el marcador'],en:['Celebrate every play, not just the score','Love sharing plates and trying everything','The vibe matters as much as the score']}},
  {id:'smoke',n:'Smoke Force',prod:{es:'Chipotle',en:'Chipotle'},bg:'#512c32',ink:'#1c1c1c',acc:'#ecc4cc',nick:{es:'Los supersticiosos',en:'The superstitious'},

   tr:{es:['Creen en las cábalas','Portan siempre su amuleto o la playera de la victoria','No cambian su rutina de snacks para no mover la suerte'],en:['Believe in rituals','Always wear their charm or the winning jersey','Won’t change their snack routine so as not to jinx it']}}
 ],

 pick:{es:'Toca un escudo para elegir equipo',en:'Tap a badge to pick your team'},
 club:'La Costeña FC (Food Club)',


 res:{es:['Producción','Equipo de La Costeña'],en:['Production','La Costeña team']},
 photo:{es:'Fotografía de campaña',en:'Campaign photography'}
};
let fgTeam=0;
function fotgTemplate(i){
  const L=FG,T0=L.teams[fgTeam];
  return `
  <article class="fg" id="u-flavor" style="--fg-bg:${T0.bg};--fg-ink:${T0.ink};--fg-acc:${T0.acc};--fg-tx:${T0.tx||'#fff8ef'}">
   <div class="fg-bg" aria-hidden="true"></div>
   <div class="fg-in">
    <div style="position:relative;display:flex;justify-content:space-between;gap:16px;margin-bottom:6vh"><span class="k-lbl">0${i+1} / 0${CASES.length} La Costeña</span><span class="k-lbl">${L.club}</span></div>
    <div class="fg-head"><img class="logo rv" src="${FA}final/logo-lockup.svg" alt="La Costeña Flavor of the Game"><div class="recipe rv"><h3>${say('Cuatro productos. Cuatro equipos.','Four products. Four teams.')}</h3>
    <p>${say('El brief pedía impulsar por separado las ventas de frijoles, jalapeños, salsa y chipotle. Para el Mundial, creamos una liga de futbol en la que cada producto tenía su propio equipo.', 'The brief called for separate sales pushes for beans, jalapeños, salsa and chipotle. For the World Cup, we created a football league with a team for each product.')}</p></div></div>
    <div class="shelf" id="fgShelf">${L.teams.map((t,k)=>`
     <button type="button" class="badge-c" data-k="${k}" data-cur aria-pressed="false" aria-label="${t.n}">
      <span class="f"><img src="${FA}final/badge-${t.id}.svg" alt="${t.n}"><span class="prod">${t.prod[lang]}</span></span>
      <span class="b" style="background:${t.ink}"><span class="nick">«${t.nick[lang]}»</span><h4 style="color:${t.acc}">${t.n}</h4><ul>${t.tr[lang].map(x=>`<li>${x}</li>`).join('')}</ul></span>
     </button>`).join('')}</div>
    <div class="fg-pick"><span class="k-lbl">${L.pick[lang]}</span></div>
    <div class="fg-show">
     <div class="fg-phone" id="fgPhone">${L.teams.map((t,k)=>`<div class="ph" style="opacity:${k===fgTeam?1:0}"><img src="${FA}final/st-${t.id}.webp" alt="${t.n} story" loading="lazy">${t.id!=='savory'?`<img class="bd" src="${FA}final/badge-${t.id}.svg" alt="">`:''}</div>`).join('')}</div>
     <div><span class="k-lbl" id="fgNick">«${T0.nick[lang]}»</span><h3 id="fgName">${T0.n}</h3><p class="tag" id="fgWho">${T0.prod[lang]}</p>
      <p class="juego">${say('Cada aficionado elegía un equipo y cocinaba con el producto que lo representaba. Los puntos obtenidos en los concursos de recetas y los retos de cocina definían a los ganadores.', 'Fans picked a team and competed in the kitchen. They earned points by completing challenges with their team’s ingredient. Recipe contests and cooking challenges decided the winners.')}</p></div>
    </div>
    <div class="fg-credits">
    <figure class="fg-photo rv"><img width="1000" height="1792" src="${FA}final/foto-cocina.webp" alt="${L.photo[lang]}" loading="lazy"><figcaption class="k-lbl">${L.photo[lang]} La Costeña</figcaption></figure>
    <div class="rv">${bullets('flavor')}</div></div>
    <div class="fg-res"><span class="k-lbl">${L.res[lang][0]}</span><strong>${L.res[lang][1]}</strong></div>
   </div>
  </article>`;
}
function setTeam(k){
  fgTeam=k; const t=FG.teams[k], a=$('#u-flavor'); if(!a) return;
  a.style.setProperty('--fg-bg',t.bg); a.style.setProperty('--fg-ink',t.ink); a.style.setProperty('--fg-acc',t.acc); a.style.setProperty('--fg-tx',t.tx||'#fff8ef');
  [...$('#fgPhone').children].forEach((im,j)=>im.style.opacity=j===k?1:0);
  $('#fgNick').textContent='«'+t.nick[lang]+'»'; $('#fgName').textContent=t.n; $('#fgWho').textContent=t.prod[lang];
}
function initFOTG(){
  const sh=$('#fgShelf'); if(!sh) return;
  sh.querySelectorAll('.badge-c').forEach(b=>b.onclick=()=>{ const k=+b.dataset.k, was=b.getAttribute('aria-pressed')==='true';
    sh.querySelectorAll('.badge-c').forEach(o=>o.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed',String(!was)); setTeam(k); });
}

const TA='assets/tastemakers/';
function tmTemplate(i){
 const steps=say([
   ['Registro','Inscripción en el sitio del concurso.'],
   ['Receta','Preparación de un plato con productos La Costeña.'],
   ['Video','Publicación en Instagram o TikTok con la etiqueta @_mexicorico.'],
   ['Participación','El repost de la marca confirmaba la entrada al concurso.']
 ],[
   ['Sign up','Register on the challenge website.'],
   ['Cook','Create a recipe featuring La Costeña products.'],
   ['Film','Share it on Instagram or TikTok and tag @_mexicorico.'],
   ['Qualify','A repost by the brand confirmed the entry.']
 ]);
 return `<article class="tm" id="u-tastemakers">
 <div class="tm-hero">
  <div class="meta"><span class="k-lbl">05 / 06 La Costeña USA</span><span class="k-lbl">Tastemakers Challenge</span></div>
  <img class="tl rv" src="${TA}logo.webp" alt="Tastemakers Challenge">
  <h3 class="rv">${say('De la <span class="hl">cocina</span> al <span class="rd">feed.</span>','From the <span class="hl">kitchen</span> to the <span class="rd">feed.</span>')}</h3>
  <p class="sub rv">${say('Para encontrar nuevos creadores de contenido gastronómico, convertimos una receta casera en una audición. La convocatoria se abrió a cualquiera que cocinara con La Costeña y pudiera grabarlo con su celular.', 'How do you find the next generation of food creators? We turned a home recipe into an audition for La Costeña.')}</p>
 </div>
 <div class="tm-arc" id="tmArc">
  ${[1,2,3,4,5,6,7].map(n=>`<button class="tm-card" type="button" data-n="${n}" aria-label="${say('Ampliar historia','Enlarge story')} ${n}"><img src="${TA}st-${n}.webp" alt="" loading="lazy" draggable="false"></button>`).join('')}
 </div>
 <div class="tm-steps">${steps.map(([b,p],k)=>`<div class="rv"><b>0${k+1}</b><strong>${b}</strong><p>${p}</p></div>`).join('')}</div>
 <div class="tm-75">
  <p class="big">75<small>${say('días de concurso','days of competition')}</small></p>
  <p class="winners rv">${say('Premios cada dos semanas y una final con jurado.','Prizes every two weeks and a final round decided by a jury.')}</p>
  <div class="tm-posts" id="tmPosts" tabindex="0" aria-label="Tastemakers Challenge">${[1,2,3,4,5,6,7].map(n=>`<img src="${TA}post-${n}.webp" alt="Tastemakers ${n}" loading="lazy" draggable="false">`).join('')}</div>
 </div>
 <div class="tm-proof rv"><h4>Tastemakers<br>Challenge</h4>${bullets('tastemakers')}</div>
 </article>`;
}
function tmShow(n){
 const k=(n+7)%7;
 present(`<div id="tmLight"><img src="${TA}st-${k+1}.webp" alt="Tastemakers ${k+1}"><div class="slideBtns"><button id="prevPost" aria-label="${say('Anterior','Previous')}">←</button><span>0${k+1} / 07</span><button id="nextPost" aria-label="${say('Siguiente','Next')}">→</button></div></div>`);
 $('#prevPost').onclick=()=>tmShow(k-1);$('#nextPost').onclick=()=>tmShow(k+1);
}
function initTM(){
  $$('.tm-card').forEach((b,k)=>b.onclick=()=>tmShow(k));
  const s=$('#tmPosts'); if(!s) return; let d=false,xs=0,s0=0,v=0,lx=0;
  s.onpointerdown=e=>{d=true;xs=lx=e.clientX;s0=s.scrollLeft;s.setPointerCapture(e.pointerId)};
  s.onpointermove=e=>{ if(!d) return; v=e.clientX-lx; lx=e.clientX; s.scrollLeft=s0-(e.clientX-xs); };
  s.onpointerup=s.onpointercancel=()=>{ if(!d) return; d=false; (function g(){ v*=.92; s.scrollLeft-=v; if(Math.abs(v)>.5) requestAnimationFrame(g); })(); };
}
function tmFrame(){
  const arc=$('#tmArc'); if(!arc) return; const r=arc.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return;
  const p=clamp((innerHeight-r.top)/(innerHeight+r.height)); // 0 → 1 mientras cruza la pantalla
  const spread=RM?9:lerp(3,innerWidth<640?8:11,sm(clamp((p-.1)/.5))), cards=arc.children, n=7, t=performance.now()/1000;
  for(let k=0;k<n;k++){ const c=cards[k]; const a=(k-(n-1)/2)*spread; const bob=RM?0:Math.sin(t*1.1+k)*4;
    c.style.transform=`translateX(-50%) rotate(${a.toFixed(2)}deg) translateY(${bob.toFixed(1)}px)`; c.style.zIndex=10-Math.abs(k-3); }
}

const profile=$('.portraitScene'),film=$('.portraitFilm'),about=$('#sobre');
// El idioma del retrato es independiente de la navegación y de los efectos de la foto.
const bios={
 es:{
  title:['¡Hola!','Soy Alfie Moreno.'],alt:'Retrato de Alfonso Rodríguez Moreno',
  career:['Llevo más de diez años en la industria creativa. Empecé en la ','ilustración',', pasé al ','diseño gráfico',' y hoy creo nombres de marca y conceptos para ','campañas','.'],
  lead:'Soy extrovertido y disfruto liderar equipos creativos. En mis talleres de Design Thinking, abro la conversación, conecto las ideas del equipo y guío la elección del concepto que vamos a presentar.',
  languages:['Hablo ','español',', ','inglés',', ','coreano',' y un poco de ','francés','.']
 },
 en:{
  title:['Hello!','I’m Alfie Moreno.'],alt:'Portrait of Alfonso Rodríguez Moreno',
  career:['I’ve worked in the creative industry for over a decade. I started in ','illustration',', moved into ','graphic design',' and now name brands and develop concepts for ','campaigns','.'],
  lead:'I’m outgoing and I love leading creative teams. In my design thinking workshops, I get the conversation going, connect the team’s ideas and help us decide which concept to pitch.',
  languages:['I speak ','Spanish',', ','English',', ','Korean',' and a little ','French','.']
 },
 ko:{
  title:['안녕하세요!','알피 모레노입니다.'],alt:'알폰소 로드리게스 모레노의 인물 사진',
  career:['크리에이티브 업계에서 일한 지 10년이 넘었습니다. ','일러스트', '로 시작해 ','그래픽 디자인','을 거쳐 지금은 브랜드 이름을 짓고 광고 ','캠페인','의 콘셉트를 기획합니다.'],
  lead:'저는 외향적이고 크리에이티브 팀을 이끄는 걸 좋아합니다. 디자인 씽킹 워크숍을 진행할 때는 자유롭게 의견을 나눌 수 있도록 대화를 이끌고, 팀원들의 아이디어를 연결해 함께 제안할 콘셉트를 정합니다.',
  languages:['저는 ','스페인어',', ','영어',', ','한국어','를 구사하고 ','프랑스어','도 조금 합니다.']
 },
 fr:{
  title:['Bonjour !','Je suis Alfie Moreno.'],alt:'Portrait d’Alfonso Rodríguez Moreno',
  career:['Je travaille dans la création depuis plus de dix ans. J’ai commencé par l’','illustration',', puis le ','graphisme','. Aujourd’hui, je crée des noms de marque et des concepts de ','campagne','.'],
  lead:'Je suis extraverti et j’aime diriger des équipes créatives. Dans mes ateliers de design thinking, je lance la discussion, je fais le lien entre les idées de chacun et j’aide l’équipe à choisir le concept à présenter.',
  languages:['Je parle ','espagnol',', ','anglais',', ','coréen',' et un peu ','français','.']
 }
};
let focusMode='',still=null,lock=-2,scrollState=0,moveX=0,moveY=0,smoothX=0,smoothY=0;
let languageTimer;
// Las traducciones conservan los botones, el foco del teclado y los gestos táctiles.
function inlineWords(selector,modes){
 const line=$(selector),nodes=[document.createTextNode('')];
 for(const mode of modes){
  const word=document.createElement('button');
  word.type='button';word.className='ink';word.dataset.mode=mode;
  nodes.push(word,document.createTextNode(''));
 }
 line.append(...nodes);
 return parts=>parts.forEach((s,i)=>{nodes[i].textContent=s});
}
const careerWords=inlineWords('#career',['ink','print','campaign']);
const languageWords=inlineWords('#languages',['es','en','ko','fr']);
const looks=$$('#career button'),languages=$$('#languages button');
function translateBio(code){
 clearTimeout(languageTimer);
 if(about.lang===code)return;
 const text=bios[code],animate=!!about.lang&&!RM;
 about.lang=code;
 $('#bio').lang=code;
 $('#greeting').textContent=text.title[0];$('#intro').textContent=text.title[1];
 film.querySelector('img').alt=text.alt;
 careerWords(text.career);$('#leadership').textContent=text.lead;languageWords(text.languages);
 for(const button of languages)button.setAttribute('aria-pressed',String(button.dataset.mode===code));
 if(animate){
  for(const el of [$('#bio'),$('#career'),$('#leadership')]){
   el.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:270,easing:'cubic-bezier(.23,1,.32,1)'});
  }
 }
}
function setLook(mode){
 profile.dataset.tint=mode;
 for(const b of looks){
  b.setAttribute('aria-pressed',String(still===b.dataset.mode));
  b.classList.toggle('lit',b.dataset.mode===mode);
 }
}
function bioHTML(){
 translateBio(lang);
 still=null;focusMode='';lock=-2;setLook('normal');
}
for(const b of languages){
 const code=b.dataset.mode;
 const choose=()=>{
  translateBio(code);
  still=null;focusMode='';lock=scrollState;setLook(code);
 };
 // Un cambio de renglón no debe disparar el siguiente idioma bajo el cursor.
 b.onpointermove=e=>{
  if(e.pointerType!=='mouse'||!FINE||e.buttons||(!e.movementX&&!e.movementY))return;
  clearTimeout(languageTimer);
  if(about.lang!==code)languageTimer=setTimeout(choose,115);
 };
 b.onpointerleave=b.onpointerdown=()=>clearTimeout(languageTimer);
 b.onclick=choose;
}
for(const b of looks){
 b.onpointerenter=ev=>{if(ev.pointerType==='mouse'){focusMode=b.dataset.mode;setLook(focusMode)}};
 b.onpointerleave=()=>{focusMode='';setLook(still||about.lang)};
 b.onclick=()=>{const m=b.dataset.mode;still=still===m?null:m;lock=scrollState;setLook(still||about.lang)};
 b.onfocus=()=>{if(b.matches(':focus-visible')){focusMode=b.dataset.mode;setLook(focusMode)}};
 b.onblur=()=>{focusMode='';setLook(still||about.lang)};
}
profile.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||RM)return;
 moveX=e.clientX/innerWidth-.5;moveY=e.clientY/innerHeight-.5;
});
profile.addEventListener('pointerleave',()=>{moveX=moveY=0});
profile.addEventListener('click',e=>{if(!e.target.closest('.ink')){still=null;focusMode='';lock=scrollState;setLook('normal')}});
function aboutFrame(){
 const r=about.getBoundingClientRect(); if(r.bottom<=0||r.top>=innerHeight||RM)return;
 const t=clamp(-r.top/Math.max(1,r.height-innerHeight));
 const k=t<.09?0:t<.34?1:t<.58?2:t<.84?3:0;
 if(k!==scrollState){
  scrollState=k;
  if(lock!==k){still=null;lock=-2}
  if(!focusMode&&!still)setLook(['normal','ink','print','campaign'][k]);
 }
 smoothX+=(moveX-smoothX)*.064;smoothY+=(moveY-smoothY)*.064;
 film.style.transform=`translate3d(${-smoothX*2.4}%,${-smoothY*1.7}%,0) scale(${1.028+t*.082})`;
}

function totaTemplate(){
 return `<article id="u-tota"><div class="stick">
 <div class="mexaCopy">
 <p class="lbl">02 / 06 Doña Tota ${say('Lanzamiento de sabor','Flavor launch')}</p>
 <h3>Frijolitos</h3>
 <div class="sazon">El alma del sazón<br><span id="mex">mexa</span></div>
 ${bullets('tota')}
 </div>
 <button class="artwork" data-cur aria-label="${say('Ampliar arte de Frijolitos','Enlarge Frijolitos artwork')}"><img width="1005" height="1600" src="assets/frijolitos.jpg" loading="lazy" alt="Frijolitos. El alma del sazón mexa."/><span>＋</span></button>
 </div></article>`;
}
function lograndTemplate(){
 return `<article id="u-logrand" class="pad"><div class="rv"><p class="lbl">06 / 06 ${say('Creativo de la cuenta','Account creative')}</p><h3>Logrand</h3></div>
 <div class="rv">${bullets('logrand')}</div></article>`;
}
const dlg=$('#visor');
function present(html){
 $('#contenido').innerHTML=html; if(!dlg.open){dlg.showModal();lenis?.stop()}
}
$('#cerrar').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.onclose=()=>{lenis?.start();$('#contenido').replaceChildren();$('#contenido').ontouchstart=$('#contenido').ontouchend=null};
const socialNames=[
 ['Hollywood Arts en U-ERRE','Hollywood Arts at U-ERRE'],['¿Qué cambió en el campus?','Spot the difference'],['Jaguar for Good'],['Generación U-ERRE','The U-ERRE generation'],
 ['Inglés al 80 %','80% fluent'],['Reheat your nachos'],['Di Yes en Inglés'],['On the bus, in the car'],['Autorregulación','Self-regulation'],['Formas de decir familia','Ways to say family'],['Ponle nombre a lo que sientes','Name that feeling'],['Jugar en equipo','Teamwork'],['Acreditación FIMPES','FIMPES accreditation'],['8 de marzo','March 8'],['Aprendizaje continuo','Continuous learning'],['Invertir en talento','Investing in talent'],['Sazón de a tostón'],['Bien servidota'],['Combos familiares','Family combos']
];
function socialName(i){return socialNames[i][en()?1:0]||socialNames[i][0]||'Facebook'}
function stats(p){
 if(p.reactions!=null)return `<span class="stats">${p.reactions} ${say('reacciones','reactions')}</span>`;
 return typeof p.likes==='number'?`<span class="stats">${p.likes} ${say('Me gusta','likes')}<span class="statGap"></span>${p.comments} ${(p.comments===1?say('comentario','comment'):say('comentarios','comments'))}</span>`:''}
const external=p=>`<a class="original" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.video?say('Ver con audio en Instagram','Watch with sound on Instagram'):say('Ver original','View post')} ↗</a>`;
let filter='*';
function sociales(){
 const platforms=['*','Instagram','LinkedIn','Facebook'];
 $('#filtros').innerHTML=platforms.map(f=>`<button data-filter="${f}" aria-pressed="${f===filter}">${f==='*'?say('Todo','All'):f}</button>`).join('');
 $$('#filtros button').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;sociales();$('#filtros [aria-pressed=true]').focus({preventScroll:true})});
 $('#galeria').innerHTML=posts.map((p,i)=>{
   if(filter!=='*'&&filter!==p.platform)return '';
   if(!p.media.length)return `<div class="fbLink"><span>Facebook ${say('Foto','Photo')} 0${i-5}</span>${external(p)}</div>`;
   return `<button type="button" class="post" data-post="${i}" data-cur style="--delay:${(i%3)*70}ms"><span class="visual"><img src="${p.media[0]}" alt="${socialName(i)}" loading="lazy"><i>${p.media.length>1?'1 / '+p.media.length:p.video?'▶ VIDEO':p.platform}</i></span>
   <span class="pie"><b>${p.brand}</b>${stats(p)}</span></button>`;
 }).join('');
 $$('.post').forEach(b=>{
  const i=+b.dataset.post,p=posts[i];b.onclick=()=>showPost(i,0);
  if(!FINE||RM||!p.video)return;
  const end=()=>{const video=b.querySelector('video');if(video){video.pause();video.remove()}};
  b.addEventListener('pointerenter',()=>{
   if(dlg.open)return;
   const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.src=p.video;
   v.setAttribute('aria-hidden','true');b.querySelector('.visual').append(v);v.play().catch(end);
  });
  b.addEventListener('pointerleave',end);b.addEventListener('click',end);
 });bindCursorTargets();
}
function showPost(i,j){
 const p=posts[i],n=p.media.length,idx=(j+n)%n;
 const visual=p.video?`<video poster="${p.media[idx]}" src="${p.video}" controls muted playsinline ${RM?'':'autoplay loop'} aria-label="${socialName(i)}"></video>`:`<img src="${p.media[idx]}" alt="${socialName(i)}">`;
 present(`<div class="socialView">${visual}<div>
  <p class="lbl">${p.brand} ${p.platform}</p><h3>${socialName(i)}</h3>
  ${stats(p)}${n>1?`<div class="slideBtns"><button id="prevPost" aria-label="${say('Anterior','Previous')}">←</button><span>${idx+1} / ${n}</span><button id="nextPost" aria-label="${say('Siguiente','Next')}">→</button></div>`:''}
  ${external(p)}</div></div>`);
 if(n>1){
 const step=d=>{showPost(i,idx+d);$(d>0?'#nextPost':'#prevPost').focus({preventScroll:true})};
 $('#prevPost').onclick=()=>step(-1);$('#nextPost').onclick=()=>step(1);
 let x;$('#contenido').ontouchstart=e=>x=e.touches[0].clientX;
 $('#contenido').ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50)step(dx>0?-1:1)};
 }
}
dlg.onkeydown=e=>{if(e.key==='ArrowRight')$('#nextPost')?.click();if(e.key==='ArrowLeft')$('#prevPost')?.click()};

/* ================= render ================= */
function render(){
  document.documentElement.lang=lang;
  $$('[data-i18n]').forEach(el=>{const v=T[lang][el.dataset.i18n]; if(typeof v==='string') el.textContent=v;});
  $('#l-es').setAttribute('aria-pressed',lang==='es'); $('#l-en').setAttribute('aria-pressed',lang==='en');
  $('#socialRoles').innerHTML=bullets('redes');
  // índice + etiquetas
  $('#idx').innerHTML=CASES.map((c,i)=>`<a href="#u-${c.id}" data-cur><b>0${i+1}</b>${tt(c.t)}</a>`).join('');
  $('#tags').innerHTML=CASES.map((c,i)=>`<a class="tagu" href="#u-${c.id}" data-k="${i}" data-cur><span class="t">${tt(c.t)}</span><span class="s">${tt(c.s)}</span></a>`).join('');
  // casos
  const L=T[lang];
 $('#casos').innerHTML=[hhTemplate(0),totaTemplate(),nasTemplate(2),fotgTemplate(3),tmTemplate(4),lograndTemplate()].join('');
 $$('.hs').forEach(s=>s.inert=!s.classList.contains('on'));
 $('.artwork').onclick=()=>present('<img src="assets/frijolitos.jpg" alt="Frijolitos. El alma del sazón mexa.">');
 $('#contenido').ontouchstart=$('#contenido').ontouchend=null;
 $('.artwork').setAttribute('aria-label',say('Ampliar pieza','Enlarge artwork'));
 $('#menuBtn').setAttribute('aria-label',say('Menú','Menu'));$('#spark').setAttribute('aria-label',say('Encender la chispa','Light the spark'));
 $('#cerrar').setAttribute('aria-label',say('Cerrar','Close'));
 mediaObserver?.disconnect();hhSlIn=false;hhBusy=false;
 bioHTML();initHH();initNAS();initFOTG();initTM();sociales();
 observeReveals();bindCursorTargets();bindAnchors();
}

/* ================= reveals, cursor, anclas ================= */
let io;
function observeReveals(){
  if(RM){ $$('.rv').forEach(e=>e.classList.add('in')); return; }
  io && io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.15});
  $$('.rv:not(.in)').forEach(e=>io.observe(e));
}
const cur=$('#cur'); let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
function bindCursorTargets(){ if(!FINE||RM) return; $$('[data-cur]').forEach(el=>{ if(el._c) return; el._c=1; el.addEventListener('pointerenter',()=>cur.classList.add('big')); el.addEventListener('pointerleave',()=>cur.classList.remove('big')); }); }
addEventListener('pointermove',e=>{ mx=e.clientX; my=e.clientY; if(FINE) cur.classList.add('on'); },{passive:true});

/* ================= scroll suave ================= */
let lenis=null;
if(window.Lenis && !RM){ try{ lenis=new Lenis({lerp:.085,smoothWheel:true,wheelMultiplier:.9}); }catch(e){ lenis=null; } }
function goTo(sel,immediate=false){
 const el=$(sel); if(!el)return;
 const target=el.getBoundingClientRect().top+scrollY;
 let y=target;
 if(sel==='#universos'||sel==='#campanas')y=target+($('#universos').offsetHeight-innerHeight)*.48;
 if(sel==='#u-tota')y=target+(el.offsetHeight-innerHeight)*.54;
 if(sel==='#u-harmon')y=target+($('#hhOpen').offsetHeight-innerHeight)*.25;
 if(sel==='#u-nascar')y=target+($('#nasOpen').offsetHeight-innerHeight)*.76;
 if(sel==='#contacto')y=target+(el.offsetHeight-innerHeight)*.85;
 if(lenis)lenis.scrollTo(y,{immediate,duration:Math.min(1.3,.42+Math.abs(y-scrollY)/4000),easing:t=>1-Math.pow(1-t,4),
   onComplete:()=>{if(immediate)return;const change=el.getBoundingClientRect().top+scrollY-target;
    if(Math.abs(change)>2&&Math.abs(scrollY-y)<3)lenis.scrollTo(y+change,{duration:.2})}
 });
 else window.scrollTo({top:y,behavior:immediate||RM?'instant':'smooth'});
}
function bindAnchors(){
 $$('a[href^="#"]').forEach(a=>{if(a._a)return;a._a=1;
 a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();closeMenu();
 if(location.hash!==a.hash)history.pushState(null,'',a.hash);goTo(a.hash)};
 });
}
function hashJump(){ lenis?.resize();const h=location.hash||'#hero'; if(/^#[a-z-]+$/.test(h))goTo(h,true); }
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('popstate',()=>requestAnimationFrame(hashJump));
addEventListener('hashchange',()=>requestAnimationFrame(hashJump));

/* ================= motor de partículas ================= */
const canvas=$('#gl'); let gl=null;
function initGL(){
  if(!window.THREE){ document.documentElement.classList.add('nogl'); return; }
  try{
  const THREE=window.THREE, mobile=innerWidth<760, N=mobile?18000:65000;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setClearColor(0x050505,1); renderer.setSize(innerWidth,innerHeight,false);
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(35,innerWidth/innerHeight,.1,100); camera.position.set(0,0,7);
  const pos=new Float32Array(N*3), B=new Float32Array(N*3), D=new Float32Array(N*3), R=new Float32Array(N*4), CL=new Float32Array(N);
  const gs=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
  for(let i=0;i<N;i++){
    // galaxia: tres brazos + núcleo
    let r,a,y;
    if(Math.random()<.16){ r=Math.abs(gs())*.28; a=Math.random()*6.283; y=gs()*.12; }
    else{ const arm=i%3; r=Math.pow(Math.random(),.62)*2.5; a=arm/3*6.283+r*1.85+gs()*.22*(1.25-r/2.5); y=gs()*.05*(1.3-r/2.5); }
    pos[i*3]=Math.cos(a)*r; pos[i*3+1]=y; pos[i*3+2]=Math.sin(a)*r;
    // constelación: núcleo, seis cúmulos y filamentos
    const q=Math.random(); let cl, bx,by,bz;
    if(q<.18){ cl=20; bx=gs()*.32; by=gs()*.24; bz=gs()*.32; }
    else if(q<.30){ const k=i%CASES.length, t=Math.random(); cl=21; bx=lerp(0,CASES[k].p[0],t)+gs()*.025; by=lerp(0,CASES[k].p[1],t)+gs()*.025; bz=gs()*.04; }
    else { const k=i%CASES.length; cl=k; bx=CASES[k].p[0]+gs()*.2; by=CASES[k].p[1]+gs()*.2; bz=gs()*.2; }
    B[i*3]=bx; B[i*3+1]=by; B[i*3+2]=bz; CL[i]=cl;
    // chispa
    const th=Math.random()*6.283, ph=Math.acos(2*Math.random()-1), rr=Math.random()<.72?Math.pow(Math.random(),2)*.045:.03+Math.pow(Math.random(),3)*.42;
    D[i*3]=Math.sin(ph)*Math.cos(th)*rr; D[i*3+1]=Math.sin(ph)*Math.sin(th)*rr; D[i*3+2]=Math.cos(ph)*rr;
    R[i*4]=Math.random(); R[i*4+1]=Math.random(); R[i*4+2]=Math.random(); R[i*4+3]=Math.random();
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  geo.setAttribute('aB',new THREE.BufferAttribute(B,3));
  geo.setAttribute('aD',new THREE.BufferAttribute(D,3));
  geo.setAttribute('aR',new THREE.BufferAttribute(R,4));
  geo.setAttribute('aCl',new THREE.BufferAttribute(CL,1));
  const U={uTime:{value:0},uExplode:{value:0},uMorph:{value:0},uCharge:{value:0},uFade:{value:1},uHover:{value:-1},
    uMouse:{value:new THREE.Vector2(9,9)},uOff:{value:0},uAspect:{value:innerWidth/innerHeight},uPR:{value:renderer.getPixelRatio()},
    uSX:{value:1},uSY:{value:1},uGS:{value:1},uWarm:{value:new THREE.Color(0xffd9a8)}};
  const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:`
    uniform float uTime,uExplode,uMorph,uCharge,uFade,uHover,uAspect,uPR,uSX,uSY,uGS,uOff; uniform vec2 uMouse;
    attribute vec3 aB; attribute vec3 aD; attribute vec4 aR; attribute float aCl;
    varying float vA; varying float vR; varying float vHot;
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    void main(){
      vec3 g=position*uGS;
      g.xz=rot(uTime*.045)*g.xz;
      g.yz=rot(-.62)*g.yz;
      g+=.025*vec3(sin(uTime*.7+aR.x*20.),cos(uTime*.6+aR.y*20.),sin(uTime*.5+aR.z*20.));
      vec3 b=aB; b.x*=uSX; b.y*=uSY;
      b+=.03*vec3(sin(uTime*.9+aR.y*30.),cos(uTime*.8+aR.x*30.),sin(uTime*.7+aR.w*30.));
      float m=smoothstep(0.,1.,clamp(uMorph*1.3-aR.z*.3,0.,1.));
      vec3 shape=mix(g,b,m);
      float e=clamp(uExplode*1.4-aR.x*.4,0.,1.); e=1.-pow(1.-e,3.);
      vec3 sp=aD*(1.+uCharge*2.2+.35*sin(uTime*(3.+uCharge*30.)+aR.y*40.));
      vec3 p=mix(sp,shape,e);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_Position.y+=uOff*gl_Position.w;
      vec2 ndc=gl_Position.xy/gl_Position.w; vec2 d=ndc-uMouse; d.x*=uAspect; float dist=length(d);
      float push=(1.-smoothstep(0.,.32,dist))*.11*e;
      vec2 dir=dist>1e-4?d/dist:vec2(0.); dir.x/=uAspect;
      gl_Position.xy+=dir*push*gl_Position.w;
      float hot=(abs(aCl-uHover)<.5)?1.:0.; vHot=hot*m;
      float size=mix(.7,1.6,aR.w)*(1.+vHot*1.2)*mix(1.9,1.,e)*(1.+uCharge*.6*(1.-e));
      gl_PointSize=size*uPR*(9./-mv.z);
      vA=mix(.25,.75,aR.y)*uFade*mix(.05+uCharge*.05,1.,e); vR=aR.z;
    }`,
  fragmentShader:`
    uniform vec3 uWarm; varying float vA; varying float vR; varying float vHot;
    void main(){
      vec2 c=gl_PointCoord-.5; float d=length(c); if(d>.5) discard;
      float a=(1.-smoothstep(0.,.5,d)); a*=a;
      vec3 col=mix(vec3(.5),vec3(1.),pow(vR,2.5));
      col=mix(col,uWarm,clamp(pow(vR,14.)*.9+vHot*.7,0.,1.));
      gl_FragColor=vec4(col*a*vA*(1.+vHot*1.5),1.);
    }`});
  const points=new THREE.Points(geo,mat); points.frustumCulled=false; scene.add(points);
  function size(){
    const w=innerWidth,h=innerHeight,asp=w/h; renderer.setSize(w,h,false); camera.aspect=asp; camera.updateProjectionMatrix();
    U.uAspect.value=asp; U.uPR.value=renderer.getPixelRatio();
    const halfW=Math.tan(17.5*Math.PI/180)*7*asp;
    U.uSX.value=Math.min(1,halfW*.29); U.uSY.value=asp<1?.74:.86; U.uGS.value=Math.min(1,halfW/2.4);
  }
  size(); addEventListener('resize',size);
  gl={renderer,scene,camera,U};
  }catch(err){ document.documentElement.classList.add('nogl'); gl=null; }
}

const spk=$('#spark'),prog=$('#sparkProg'),hint=$('#sparkHint'),orbit=$('#orbit'),movie=$('#corona');
let charge=0, holding=false, burst=0, burstT=-1,lastT=0,startTime=0;
function ignite(){
 if(burstT>=0)return;
 holding=false; charge=0;
 if(RM){goTo('#sobre');return}
 burstT=performance.now();
 setTimeout(()=>{if(scrollY<innerHeight*.6)goTo('#sobre')},880);
}
spk.onpointerdown=e=>{if(e.button===0){startTime=performance.now();holding=true;spk.setPointerCapture(e.pointerId)}};
spk.onpointercancel=()=>{holding=false};
spk.onpointerup=()=>{holding=false};
spk.onclick=ignite;
spk.oncontextmenu=e=>e.preventDefault();
if(!RM){
 movie.src='assets/corona.mp4';
 new IntersectionObserver(entries=>{if(entries[0].isIntersecting)movie.play().catch(()=>{});else movie.pause()}).observe($('#hero'));
}
let ctx;
function fallback(now){
 if(ctx===undefined)ctx=canvas.getContext('2d');
 if(!ctx)return;
 const w=innerWidth,h=innerHeight;
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 ctx.clearRect(0,0,w,h);
 if(!S.ex)return;
 const t=RM?0:now*.00009;
 for(let i=0;i<1350;i++){
  const a=i*137.506,r=(i%289)/289,star=CASES[i%CASES.length],k=S.mo;
  const ox=Math.cos(a+t+r*6),oy=Math.sin(a+t+r*6);
  ctx.fillStyle=i%6?'#fff':'#ffdda9';ctx.globalAlpha=.66*S.fa*S.ex;
  const x=w/2+S.ex*((1-k)*ox*r*Math.min(w*.5,h*.68)+k*(w*star.p[0]*.14+Math.cos(a)*r*55));
  const y=h/2+S.ex*((1-k)*oy*r*h*.38+k*(-h*star.p[1]*.18+Math.sin(a)*r*42));
  ctx.fillRect(x,y,1,1);
 }
}

/* ================= lectura de scroll ================= */
const vh=()=>innerHeight;
function stickyP(el){ const r=el.getBoundingClientRect(); return clamp(-r.top/Math.max(1,r.height-vh())); }
let S={ex:0,mo:0,fa:1,camZ:7}, sNdcStore=.29;
let hover=-1;

function frame(now){
  const dt=Math.min(64,now-(lastT||now)); lastT=now;
  lenis && lenis.raf(now);
  // chispa
 if(holding){charge=clamp((now-startTime)/890);if(charge===1)ignite()}
 else charge=Math.max(0,charge-dt/380);
 prog.style.strokeDashoffset=502*(1-charge);
 if(hint.textContent!==T[lang].hold)hint.textContent=T[lang].hold;
 if(burstT>=0){burst=clamp((now-burstT)/1030);if(scrollY<5&&now-burstT>2000){burst=0;burstT=-1}}

  const hp=stickyP($('#hero'));
  const up=stickyP($('#universos'));
  const casosTop=$('#casos').getBoundingClientRect().top, contR=$('#contacto').getBoundingClientRect();
  const cp=clamp(-contR.top/Math.max(1,contR.height-vh()));
  $('#contacto').classList.toggle('signed',RM||cp>.65);
  // Al asomarse el pie, la chispa sigue en el centro de la sonrisa.
  const footerOffset=Math.min(0,contR.bottom-innerHeight);
  canvas.style.transform=footerOffset?'translateY('+footerOffset+'px)':'';
  const heroEx=Math.max(sm(clamp(hp/.75)), burst);
  const collapse=1-sm(clamp((cp-.15)/.55));
  const exT=Math.min(heroEx,collapse);
 const moT=sm(clamp((vh()*.94-$('#universos').getBoundingClientRect().top)/(vh()*.98)))*(1-sm(clamp(1-contR.top/vh())));

  const inCases=casosTop<vh()*.55 && contR.top>vh()*.35;
  const faT=inCases?.2:1;
  const camT=7-1.1*sm(clamp((hp-.35)/.65))*(1-moT)+0;
  S.ex+= (exT-S.ex)*.08; S.mo+=(moT-S.mo)*.07; S.fa+=(faT-S.fa)*.06; S.camZ+=(camT-S.camZ)*.05;

 const out=Math.max(hp,burst*.6),visible=1-sm(clamp(out/.4));
 const ui=$('#heroUI'), after=$('#heroAfter');
 ui.style.opacity=visible;ui.style.pointerEvents=visible<.2?'none':'auto';
 ui.style.transform=RM?'none':`translateY(${-out*110}px)`;
 spk.style.opacity=hint.style.opacity=1-sm(clamp(out/.22));
 spk.style.pointerEvents=out>.22?'none':'auto';
 orbit.style.opacity=1-sm(clamp(out/.6));
 orbit.style.transform=RM?'translate(-50%,-50%)':`translate(-50%,-50%) scale(${1+out*2.9+charge*.48}) rotate(${charge*14+out*12}deg)`;
 after.style.opacity=sm(clamp((out-.32)/.22))*(1-sm(clamp((hp-.81)/.19)));
 after.style.transform=`translateY(calc(-50% + ${RM?0:(1-out)*40}px))`;
 if(inCases!==canvas.hidden)canvas.hidden=inCases;
 const t=$('#u-tota'),tr=t.getBoundingClientRect();
 if(tr.top<innerHeight&&tr.bottom>0){
 const f=RM?1:sm(clamp((stickyP(t)-.12)/.36));$('#mex').classList.toggle('cut',f>.46);
 const art=t.querySelector('.artwork');art.style.transform=`perspective(1300px) rotateY(${(1-f)*-28}deg) rotateZ(${-6+f*10}deg) scale(${.9+f*.1})`;
 }
  aboutFrame();hhFrame();nasFrame(now);tmFrame(); 
  // cursor
  cx+=(mx-cx)*.22; cy+=(my-cy)*.22; cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;
  // partículas
  const covered=about.getBoundingClientRect().top<0 && about.getBoundingClientRect().bottom>=innerHeight;
  if(!gl&&!inCases&&!covered)fallback(now);if(gl&&!inCases&&!covered){
    const U=gl.U; U.uTime.value=RM?0:now/1000; U.uExplode.value=S.ex; U.uMorph.value=S.mo; U.uFade.value=S.fa; U.uCharge.value=charge*(1-burst);
    const ndx=(mx/innerWidth)*2-1, ndy=-(my/innerHeight)*2+1;
    U.uMouse.value.set(FINE&&!RM?ndx:9,FINE&&!RM?ndy:9);
    const cam=gl.camera; cam.position.x+=((FINE&&!RM?ndx*.35:0)-cam.position.x)*.04; cam.position.y+=((FINE&&!RM?ndy*.22:0)-cam.position.y)*.04; cam.position.z=S.camZ; cam.lookAt(0,0,0);
    U.uHover.value=hover;
    const sr=spk.getBoundingClientRect(), sNdc=1-2*((sr.top+sr.height/2+hp*0)/innerHeight);
    const anchorK=cp>0?0:1-Math.max(sm(clamp(hp/.5)),burst);
    U.uOff.value=(hp>.2?sNdcStore:(sNdcStore=sNdc))*anchorK;

    gl.renderer.render(gl.scene,cam);
    const vis=true;
    const tags=$('#tags').children; const v=new THREE.Vector3();
    for(let i=0;i<tags.length;i++){
      v.set(CASES[i].p[0]*U.uSX.value,CASES[i].p[1]*U.uSY.value,0).project(cam);
      let x=(v.x+1)/2*innerWidth, y=(1-v.y)/2*innerHeight; x=clamp(x,80,innerWidth-80);
      tags[i].style.transform=`translate(-50%,-30%) translate(${x}px,${y}px)`;
      tags[i].style.opacity=vis?1:0; tags[i].classList.toggle('live',vis);
    }
  }
  requestAnimationFrame(frame);
}
$('#tags').addEventListener('pointerover',e=>{ const a=e.target.closest('.tagu'); hover=a?+a.dataset.k:-1; });
$('#tags').addEventListener('pointerout',e=>{ if(!e.relatedTarget||!e.relatedTarget.closest||!e.relatedTarget.closest('.tagu')) hover=-1; });

const nav=$('.nav'),mb=$('#menuBtn');
function closeMenu(){nav.classList.remove('expanded');mb.setAttribute('aria-expanded','false')}
mb.onclick=()=>{const on=nav.classList.toggle('expanded');mb.setAttribute('aria-expanded',String(on))};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
$('#mail').onclick=async function(){
 try{await navigator.clipboard.writeText('alfiemorenodesign@gmail.com');this.textContent=T[lang].copied;setTimeout(()=>this.textContent=T[lang].copy,1200)}
 catch(e){const r=document.createRange();r.selectNodeContents($('.contact a'));getSelection().removeAllRanges();getSelection().addRange(r)}
};
function setLang(l){
 if(lang===l){if(about.lang!==l)bioHTML();return}lang=l;
 try{localStorage.setItem('am-lang',l)}catch{}
 const anchor=[...$$('main section[id],main article,#contacto,#hhSl,.hh-hero')].reverse().find(e=>e.getBoundingClientRect().top<innerHeight*.38);
 const y=anchor?.getBoundingClientRect().top;
 $$('video:not(#corona)').forEach(v=>v.pause());
 render();
 if(anchor){lenis?.resize();const pos=scrollY+$(anchor.id?'#'+anchor.id:'.hh-hero').getBoundingClientRect().top-y;
 if(lenis)lenis.scrollTo(pos,{immediate:true});else window.scrollTo(0,pos)}
}
$('#l-es').onclick=()=>setLang('es');$('#l-en').onclick=()=>setLang('en');
if(lang!=='en')lang='es';
render();initGL();requestAnimationFrame(frame);
const signal=$('#signal');
function openTitles(){
 signal.classList.add('out');document.body.classList.add('ready');$('#h1').classList.add('in');
}
if(location.hash||RM){signal.remove();openTitles();requestAnimationFrame(hashJump);document.fonts.ready.then(()=>requestAnimationFrame(hashJump))}
else {
 const target='ALFIE MORENO',pool='ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+/<>알피모레노두★';
 let f=0;const timer=setInterval(()=>{f++;
 $('#code').textContent=target.split('').map((c,i)=>c===' '?' ':i<f*.71?c:pool[Math.random()*pool.length|0]).join('');
 if(f===18){clearInterval(timer);setTimeout(openTitles,170)}},42);
 signal.onclick=openTitles;
}
})();

