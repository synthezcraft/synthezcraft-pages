/* SYNTHEZCRAFT — couche d'effets immersifs partagée par toutes les pages.
   GSAP + ScrollTrigger, synchronisés avec le défilement Lenis du site.
   Effets inspirés de React Bits (reactbits.dev, David Haz, licence MIT + Commons Clause),
   réécrits sans React pour ce site : Click Spark, Magnet, Scroll Reveal, Scroll Velocity,
   Rotating Text, Animated List, Squares, Count Up, Star Border, Circular Text, True Focus,
   Decrypted Text, Electric Border, Glare Hover, Shiny Text, Gradient Text, Noise. */
(()=>{
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
const G=window.gsap,ST=window.ScrollTrigger;
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const mk=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NS="http://www.w3.org/2000/svg";
const isHome=!!document.getElementById("v");
if(G&&ST)G.registerPlugin(ST);

/* ================= contenus ajoutés (présents même sans animation) ================= */

/* Motion graphic : le trajet d'une demande (accueil seulement) */
const STEPS=[["Vous le dites","Une phrase, avec vos mots. Pas de formulaire."],["Le cerveau découpe","Il comprend la demande et la sépare en tâches."],["Les agents s'y mettent","Chacun prend l'outil qu'il lui faut : agenda, fichiers, e-mails."],["Vous gardez la main","Avant d'envoyer, de payer ou de supprimer, il attend votre réponse."]];
const NODES=[["mémoire",-120],["agents",-60],["outils",0],["agenda",60],["fichiers",120],["voix",180]];
const LOG=[["J’ai lu 6 articles sur votre secteur et préparé un résumé.",0],["Brouillon de réponse à Léa prêt. Il attend votre accord.",1],["Deux rendez-vous se chevauchent jeudi à 14 h.",0],["12 factures rangées dans le dossier Comptabilité.",0],["Message à l’équipe prêt à partir : en attente de votre réponse.",1],["Rappel posé pour vendredi à 9 h.",0]];
function coreSvg(){const c=300;let s=`<svg class="fx-core" viewBox="0 0 600 600" role="img" aria-label="Schéma animé : le cerveau relié à la mémoire, aux agents, aux outils, à la voix, à l’agenda et aux fichiers, avec votre accord en dernier">`;
 s+=[96,170,244].map((r,i)=>`<circle class="fx-rg" data-i="${i}" cx="${c}" cy="${c}" r="${r}"/>`).join("");
 NODES.forEach(([n,a],i)=>{const r=a*Math.PI/180,x=c+Math.cos(r)*200,y=c+Math.sin(r)*200;s+=`<line class="fx-ln" pathLength="1" x1="${c}" y1="${c}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`});
 s+=`<line class="fx-ln fx-lk" pathLength="1" x1="${c}" y1="${c}" x2="${c}" y2="556"/>`;
 NODES.forEach(([n,a])=>{const r=a*Math.PI/180,x=c+Math.cos(r)*200,y=c+Math.sin(r)*200;s+=`<g class="fx-nd" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}"><rect x="${(x-48).toFixed(1)}" y="${(y-16).toFixed(1)}" width="96" height="32"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}">${n}</text></g>`});
 s+=`<g class="fx-nd fx-ok"><rect x="${c-66}" y="540" width="132" height="32"/><text x="${c}" y="560">votre accord</text></g>`;
 s+=`<g class="fx-cr"><rect class="fx-cr1" x="${c-46}" y="${c-46}" width="92" height="92"/><rect class="fx-cr2" x="${c-34}" y="${c-34}" width="68" height="68"/><text x="${c}" y="${c+4}">cerveau</text></g>`;
 s+=NODES.map(()=>`<rect class="fx-pk" width="7" height="7" x="300" y="300" style="opacity:0"/>`).join("")+`</svg>`;return s}
function flowSection(){const s=mk("section","fx-flow");s.id="fonctionnement";
 s.innerHTML=`<div class="w"><h2 class="fx-rth">Votre JARVIS <span class="fx-rt" data-w="lit vos e-mails|range votre agenda|classe vos fichiers|vous répond à la voix">lit vos e-mails</span></h2>
<p class="mu fx-fli">Le trajet d’une demande, de votre phrase jusqu’à l’action. Faites défiler pour le suivre.</p>
<div class="fx-fl"><div class="fx-fll"><ol class="fx-steps">${STEPS.map((t,i)=>`<li data-i="${i}"><b>${t[0]}</b><span>${t[1]}</span></li>`).join("")}</ol>
<div class="fx-logw"><p class="fx-logt">Exemple de journal de bord</p><ul class="fx-log"></ul></div></div>
<div class="fx-stage"><canvas class="fx-sq" aria-hidden="true"></canvas>${coreSvg()}</div></div>
<ul class="fx-stats"><li><b data-n="16">16</b><span>pièces dans un JARVIS</span></li><li><b data-n="5">5</b><span>domaines qu’il prend en charge</span></li><li><b data-n="4">4</b><span>forfaits, dont un gratuit</span></li><li><b data-n="0" data-from="9">0</b><span>envoi sans votre réponse</span></li></ul></div>`;return s}

/* section finale : texte circulaire, bordure étoilée, mise au point */
function decorateCta(c){if(c.dataset.fxc)return;c.dataset.fxc=1;
 const w=c.querySelector(".w");const txt="créez votre propre jarvis • une phrase suffit • ";
 const badge=mk("div","fx-circ",`<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="fxcp${Math.random().toString(36).slice(2,7)}" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0"/></defs><text><textPath href="#" textLength="462" lengthAdjust="spacing">${txt}</textPath></text></svg><span aria-hidden="true">✦</span>`);
 const p=badge.querySelector("path"),tp=badge.querySelector("textPath");tp.setAttribute("href","#"+p.id);
 w&&w.appendChild(badge);
 const btn=c.querySelector(".p");if(btn&&!btn.querySelector(".fx-st")){btn.classList.add("fx-star");btn.insertAdjacentHTML("afterbegin",'<i class="fx-st fx-stb" aria-hidden="true"></i><i class="fx-st fx-stt" aria-hidden="true"></i>')}
 const mu=c.querySelector("p.mu");if(mu&&!mu.dataset.fxs){mu.dataset.fxs=1;const words=mu.textContent.trim().split(/\s+/);mu.setAttribute("aria-label",mu.textContent.trim());
  mu.classList.add("fx-tf");mu.innerHTML=words.map(x=>`<span aria-hidden="true">${esc(x)}</span>`).join(" ")+`<i class="fx-tff" aria-hidden="true"><b></b><b></b><b></b><b></b></i>`}}

/* bordure électrique sur la carte de forfait mise en avant */
function electric(){if(!document.getElementById("fx-elf")){const d=mk("div");d.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
 d.innerHTML=`<svg aria-hidden="true"><filter id="fx-elf" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence id="fx-elt" type="fractalNoise" baseFrequency=".03" numOctaves="4" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;document.body.appendChild(d);if(!rm){const tu=d.querySelector("#fx-elt");let sd=1;setInterval(()=>{if(document.querySelector(".fx-eb"))tu.setAttribute("seed",sd=sd%60+1)},110)}}
 $$(".tl.hi").forEach(t=>{if(t.querySelector(".fx-eb"))return;t.append(mk("span","fx-eb"),mk("span","fx-ebg"))})}

function insertContent(){
 if(isHome){const ac=document.getElementById("acces");if(ac&&!document.getElementById("fonctionnement"))ac.before(flowSection())}
 $$(".cta-s").forEach(decorateCta);electric();
 $$(".tp").forEach(t=>t.classList.add("fx-grad"));
}
insertContent();
if(rm){/* mouvement réduit : contenus statiques, journal rempli d'avance */
 $$(".fx-log").forEach(l=>{if(!l.children.length)l.innerHTML=LOG.slice(0,4).map(e=>`<li class="${e[1]?"w":""}">${esc(e[0])}</li>`).join("")});
 if(isHome)new MutationObserver(()=>{insertContent();$$(".fx-log").forEach(l=>{if(!l.children.length)l.innerHTML=LOG.slice(0,4).map(e=>`<li class="${e[1]?"w":""}">${esc(e[0])}</li>`).join("")})}).observe(document.getElementById("v"),{childList:true});
 return}

/* ================= ambiance : grain + halo ================= */
document.body.appendChild(mk("div","fx-grain"));
const glow=mk("div","fx-glow");const sky=document.getElementById("sky");sky?sky.after(glow):document.body.prepend(glow);

/* ================= Click Spark ================= */
(()=>{const cv=mk("canvas","fx-spark");cv.setAttribute("aria-hidden","true");document.body.appendChild(cv);
const cx=cv.getContext("2d");let W=0,H=0,dpr=1,S=[],run=false;
const rs=()=>{dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr};rs();addEventListener("resize",rs);
const loop=now=>{cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
S=S.filter(s=>{const p=(now-s.t)/480;if(p>=1)return false;const e=1-Math.pow(1-p,3),d=e*s.r,l=s.l*(1-e);
cx.strokeStyle=s.c;cx.globalAlpha=1-p*.6;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(s.x+Math.cos(s.a)*d,s.y+Math.sin(s.a)*d);cx.lineTo(s.x+Math.cos(s.a)*(d+l),s.y+Math.sin(s.a)*(d+l));cx.stroke();return true});
cx.globalAlpha=1;if(S.length)requestAnimationFrame(loop);else{run=false;cx.clearRect(0,0,W,H)}};
document.addEventListener("pointerdown",e=>{if(e.button)return;const n=7,t=performance.now();
for(let i=0;i<n;i++)S.push({x:e.clientX,y:e.clientY,a:i/n*Math.PI*2+(Math.random()-.5)*.35,t,r:22+Math.random()*14,l:6+Math.random()*7,c:i%2?"rgba(3,249,137,.8)":"rgba(232,239,230,.7)"});
if(!run){run=true;requestAnimationFrame(loop)}},{passive:true})})();

if(!G)return;

/* ================= halo + Magnet (souris uniquement, curseur normal) ================= */
if(fine){
 const gx=G.quickTo(glow,"x",{duration:1.1,ease:"power3"}),gy=G.quickTo(glow,"y",{duration:1.1,ease:"power3"});
 addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;document.documentElement.classList.add("fx-on");gx(e.clientX);gy(e.clientY)},{passive:true});
 document.documentElement.addEventListener("mouseleave",()=>document.documentElement.classList.remove("fx-on"));
 const MAG="button.p,a.p,a.lk,#hb button,.door";const QM=new WeakMap();let cur=null;
 const qm=el=>{let v=QM.get(el);if(!v){v={x:G.quickTo(el,"x",{duration:.5,ease:"power3"}),y:G.quickTo(el,"y",{duration:.5,ease:"power3"})};QM.set(el,v)}return v};
 const rel=el=>{const v=QM.get(el);if(v){v.x(0);v.y(0)}};
 addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;let t=e.target.closest&&e.target.closest(MAG);if(t&&t.closest(".tc,.comp,.mod"))t=null;
  if(cur&&cur!==t){rel(cur);cur=null}if(!t)return;cur=t;const r=t.getBoundingClientRect(),v=qm(t);
  v.x((e.clientX-(r.left+r.width/2))*.32);v.y((e.clientY-(r.top+r.height/2))*.42)},{passive:true});
}

/* ================= Decrypted Text : les titres de page se déchiffrent au chargement ================= */
const GLY="abcdefghijklmnopqrstuvwxyz";
function decrypt(el){const t=el.textContent;if(!t.trim())return;let f=0;el.setAttribute("aria-label",t);
 const it=setInterval(()=>{f++;el.textContent=[...t].map((c,i)=>c===" "||f>i*.7+3?c:GLY[Math.random()*GLY.length|0]).join("");if(f>t.length*.7+5){clearInterval(it);el.textContent=t}},24)}
$$(".pgw h1").forEach(h=>setTimeout(()=>decrypt(h),180));

/* ================= Rotating Text ================= */
function rotating(el){if(el.dataset.fxr)return;el.dataset.fxr=1;const W=el.dataset.w.split("|");let i=0;
 const paint=w=>{el.innerHTML=[...w].map(c=>`<span class="fx-rc">${c===" "?"&nbsp;":esc(c)}</span>`).join("");el.setAttribute("aria-label",w)};paint(W[0]);
 const next=()=>{if(!el.isConnected)return;const out=$$(".fx-rc",el);G.to(out,{yPercent:-120,opacity:0,duration:.35,ease:"power2.in",stagger:.018,onComplete:()=>{i=(i+1)%W.length;paint(W[i]);G.from($$(".fx-rc",el),{yPercent:120,opacity:0,duration:.6,ease:"back.out(1.6)",stagger:.022})}});setTimeout(next,2800)};
 setTimeout(next,2400)}

/* ================= Animated List : journal de bord ================= */
function animatedList(ul){if(ul.dataset.fxl)return;ul.dataset.fxl=1;let k=0,on=false,tm=0;
 const push=()=>{if(!ul.isConnected)return;if(!on){tm=0;return}const e=LOG[k++%LOG.length],li=mk("li",e[1]?"w":"");li.textContent=e[0];ul.prepend(li);
  G.from(li,{y:-26,opacity:0,scale:.95,duration:.55,ease:"back.out(1.4)"});
  [...ul.children].forEach((x,j)=>G.to(x,{opacity:Math.max(.25,1-j*.2),duration:.4}));
  while(ul.children.length>4){const l=ul.lastElementChild;l.remove()}tm=setTimeout(push,2100)};
 new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!tm)tm=setTimeout(push,300)}).observe(ul)}

/* ================= Squares : grille qui dérive derrière le schéma ================= */
function squares(cv){if(cv.dataset.fxq)return;cv.dataset.fxq=1;const cx=cv.getContext("2d");let W=0,H=0,dpr=1,off=0,on=false,hx=-1,hy=-1;const S=34;
 const rs=()=>{const r=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr};new ResizeObserver(rs).observe(cv);
 cv.parentElement.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();hx=e.clientX-r.left;hy=e.clientY-r.top});cv.parentElement.addEventListener("pointerleave",()=>{hx=hy=-1});
 const draw=()=>{if(!on||!cv.isConnected)return;off=(off+.25)%S;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);cx.lineWidth=1;
  for(let x=-S+off;x<W;x+=S)for(let y=-S+off;y<H;y+=S){const h=hx>=x&&hx<x+S&&hy>=y&&hy<y+S;if(h){cx.fillStyle="rgba(3,249,137,.08)";cx.fillRect(x,y,S,S)}cx.strokeStyle="rgba(3,249,137,.035)";cx.strokeRect(x+.5,y+.5,S,S)}
  const g=cx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*.6);g.addColorStop(0,"rgba(2,4,3,0)");g.addColorStop(1,"rgba(2,4,3,1)");cx.fillStyle=g;cx.fillRect(0,0,W,H);requestAnimationFrame(draw)};
 new IntersectionObserver(e=>{const was=on;on=e[0].isIntersecting;if(on&&!was)requestAnimationFrame(draw)}).observe(cv)}

/* ================= True Focus : un cadre passe de mot en mot ================= */
function trueFocus(p){if(p.dataset.fxf)return;p.dataset.fxf=1;const ws=$$("span",p),fr=p.querySelector(".fx-tff");let i=0,on=false;
 const go=()=>{if(!p.isConnected)return;if(on){ws.forEach((w,j)=>w.classList.toggle("on",j===i));const a=ws[i].getBoundingClientRect(),b=p.getBoundingClientRect();
  G.to(fr,{x:a.left-b.left-5,y:a.top-b.top-3,width:a.width+10,height:a.height+6,opacity:1,duration:.5,ease:"power3.out"});i=(i+1)%ws.length}setTimeout(go,1100)};
 new IntersectionObserver(e=>{on=e[0].isIntersecting}).observe(p);go()}

/* ================= Count Up ================= */
function countUp(b){if(b.dataset.fxu)return;b.dataset.fxu=1;const to=+b.dataset.n,from=b.dataset.from!=null?+b.dataset.from:0,o={v:from};b.textContent=from;
 if(!ST)return void(b.textContent=to);
 ST.create({trigger:b,start:"top 90%",once:true,onEnter:()=>G.to(o,{v:to,duration:1.8,ease:"power2.out",onUpdate:()=>b.textContent=Math.round(o.v)})})}

/* ================= le motion graphic piloté par le défilement ================= */
let packetsOn=false;
function flow(sec){if(sec.dataset.fxm)return;sec.dataset.fxm=1;const svg=sec.querySelector(".fx-core");if(!svg)return;
 const rings=$$(".fx-rg",svg),lines=$$(".fx-ln:not(.fx-lk)",svg),lk=svg.querySelector(".fx-lk"),nodes=$$(".fx-nd:not(.fx-ok)",svg),okN=svg.querySelector(".fx-ok"),core=svg.querySelector(".fx-cr"),pk=$$(".fx-pk",svg),steps=$$(".fx-steps li",sec);
 const lay=n=>{const g=document.createElementNS(NS,"g");g.setAttribute("class","fx-L"+n);return g};const L1=lay(1),L2=lay(2),L3=lay(3);
 rings.forEach(r=>L1.appendChild(r));[...lines,lk,...nodes,okN,...pk].forEach(e=>L2.appendChild(e));L3.appendChild(core);svg.append(L1,L2,L3);
 if(fine){const qs=[[L1,-10],[L2,12],[L3,26]].map(([g,f])=>({f,x:G.quickTo(g,"x",{duration:1,ease:"power3"}),y:G.quickTo(g,"y",{duration:1,ease:"power3"})}));
  sec.addEventListener("pointermove",e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;qs.forEach(q=>{q.x(nx*q.f*2);q.y(ny*q.f*2)})})}
 rings.forEach((r,i)=>G.to(r,{rotation:i%2?-360:360,svgOrigin:"300 300",duration:40+i*18,ease:"none",repeat:-1}));
 G.to(svg.querySelector(".fx-cr1"),{rotation:45,svgOrigin:"300 300",duration:0});
 G.to(svg.querySelector(".fx-cr2"),{rotation:-360,svgOrigin:"300 300",duration:16,ease:"none",repeat:-1});
 const setStep=n=>steps.forEach((s,i)=>{s.classList.toggle("on",i===n);s.classList.toggle("done",i<n)});
 const tl=G.timeline({paused:true});
 tl.addLabel("s0").from(core,{scale:0,svgOrigin:"300 300",duration:1,ease:"back.out(1.7)"}).from(rings,{opacity:0,scale:.6,svgOrigin:"300 300",duration:1,stagger:.15},"<")
   .addLabel("s1").fromTo(lines,{strokeDashoffset:1},{strokeDashoffset:0,duration:1,stagger:.12})
   .addLabel("s2").from(nodes,{opacity:0,scale:.4,transformOrigin:"50% 50%",duration:.8,stagger:.12,ease:"back.out(2)"})
   .addLabel("s3").fromTo(lk,{strokeDashoffset:1},{strokeDashoffset:0,duration:.8}).from(okN,{opacity:0,y:20,duration:.8,ease:"back.out(2)"},"<.3").to({},{duration:.6});
 const prog=p=>{setStep(p<.24?0:p<.5?1:p<.74?2:3);packetsOn=p>.55;okN.classList.toggle("pulse",p>.9)};
 const mm=G.matchMedia();
 mm.add("(min-width:900px)",()=>{const t=ST.create({trigger:sec.querySelector(".fx-fl"),start:"top 80px",end:"+=230%",pin:true,scrub:1,animation:tl,onUpdate:s=>prog(s.progress)});prog(0);return()=>t.kill()});
 mm.add("(max-width:899px)",()=>{const t=ST.create({trigger:svg,start:"top 80%",onEnter:()=>{tl.play();let k=0;const iv=setInterval(()=>{setStep(k++);if(k>3)clearInterval(iv)},900);packetsOn=true}});return()=>t.kill()});
 /* paquets de données qui voyagent entre le cerveau et les modules */
 const P=pk.map((p,i)=>({p,i,t:Math.random()}));let vis=false;
 const run=()=>{if(!vis||!svg.isConnected)return;for(const o of P){const n=nodes[o.i];o.p.style.opacity=packetsOn?"":0;if(!packetsOn)continue;o.t=(o.t+.008+o.i*.0006)%1;const x2=+n.dataset.x,y2=+n.dataset.y,out=o.i%2===0,t=out?o.t:1-o.t;
  o.p.setAttribute("x",(300+(x2-300)*t-3.5).toFixed(1));o.p.setAttribute("y",(300+(y2-300)*t-3.5).toFixed(1))}requestAnimationFrame(run)};
 new IntersectionObserver(e=>{const was=vis;vis=e[0].isIntersecting;if(vis&&!was)requestAnimationFrame(run)}).observe(svg)}

/* ================= défilement : révélations ================= */
if(!ST){$$(".fx-rt").forEach(rotating);$$(".fx-log").forEach(animatedList);$$(".fx-sq").forEach(squares);$$(".fx-tf").forEach(trueFocus);return}
let synced=false;const sync=()=>{const L=window.__lenis;if(synced||!L)return;synced=true;L.on("scroll",ST.update)};sync();
const SKIP=".mh,.zm,.app,.mod,.av,.hv";const ok=el=>!el.closest(SKIP);
function split(el,cls){if(el.dataset.fxs||el.children.length)return null;el.dataset.fxs=1;const txt=el.textContent;
 el.innerHTML=txt.split(/(\s+)/).map(w=>/^\s+$/.test(w)||!w?w:cls==="fx-w"?`<span class="fx-w"><span>${esc(w)}</span></span>`:`<span class="fx-sr">${esc(w)}</span>`).join("");
 return $$(cls==="fx-w"?".fx-w>span":".fx-sr",el)}
function init(){
 sync();insertContent();
 $$(".fx-flow").forEach(flow);$$(".fx-rt").forEach(rotating);$$(".fx-log").forEach(animatedList);$$(".fx-sq").forEach(squares);$$(".fx-tf").forEach(trueFocus);$$(".fx-stats b").forEach(countUp);
 /* titres : chaque mot monte de derrière un masque */
 $$("section h2,.pgw h2").filter(ok).forEach(h=>{const w=split(h,"fx-w");if(!w)return;
  G.from(w,{yPercent:118,rotate:7,opacity:0,duration:1.05,ease:"expo.out",stagger:.055,scrollTrigger:{trigger:h,start:"top 88%",toggleActions:"play none none reverse"}})});
 $$(".fx-rth").filter(h=>!h.dataset.fxh).forEach(h=>{h.dataset.fxh=1;G.from(h,{y:60,opacity:0,duration:1.1,ease:"expo.out",scrollTrigger:{trigger:h,start:"top 88%"}})});
 /* titres de page : ouverture par un rideau */
 $$(".pgw h1").filter(h=>!h.dataset.fxc).forEach(h=>{h.dataset.fxc=1;G.from(h,{clipPath:"inset(0 0 100% 0)",y:30,duration:1.2,ease:"expo.out",delay:.1,clearProps:"clipPath"})});
 /* Scroll Reveal : les mots des textes d'introduction s'allument au fil du défilement */
 $$(".pgw .lede,section:not(.cta-s) .w>p.mu,.two .mu").filter(ok).forEach(p=>{const w=split(p,"fx-sr");if(!w)return;
  G.fromTo(w,{opacity:.12,filter:"blur(4px)"},{opacity:1,filter:"blur(0px)",ease:"none",stagger:.04,scrollTrigger:{trigger:p,start:"top 96%",end:"bottom 78%",scrub:.6}})});
 /* blocs : apparition décalée */
 const B=$$(".dl li,.ok li,.tl,.pzc,.door,.cta2,.more,.sheet,.tabsx button,.xps,.mq,.board,.cta-s .p,.fx-stats li,.fx-logw").filter(e=>ok(e)&&!e.dataset.fxb);
 if(B.length){B.forEach(e=>e.dataset.fxb=1);G.set(B,{opacity:0,y:46,filter:"blur(8px)"});
  ST.batch(B,{start:"top 92%",
   onEnter:b=>G.to(b,{opacity:1,y:0,filter:"blur(0px)",duration:.9,ease:"power3.out",stagger:.08,overwrite:true,clearProps:"filter"}),
   onLeaveBack:b=>G.to(b,{opacity:0,y:46,duration:.4,ease:"power2.in",stagger:.03,overwrite:true})})}
 /* cartes de forfait : elles basculent en arrivant */
 $$(".tilts").filter(t=>ok(t)&&!t.dataset.fxt).forEach(t=>{t.dataset.fxt=1;G.from($$(".tc",t),{rotateX:-38,transformOrigin:"50% 100%",duration:1.2,ease:"expo.out",stagger:.1,clearProps:"transform",scrollTrigger:{trigger:t,start:"top 85%"}})});
 /* lignes de balayage sur les bords de section */
 $$("section").filter(s=>ok(s)&&!s.classList.contains("fx-scan")).forEach(s=>{s.classList.add("fx-scan");ST.create({trigger:s,start:"top 85%",onEnter:()=>s.classList.add("in"),onLeaveBack:()=>s.classList.remove("in")})});
 /* section finale : elle se rapproche pendant qu'on descend */
 $$(".cta-s>.w").filter(w=>!w.dataset.fxz).forEach(w=>{w.dataset.fxz=1;G.fromTo(w,{scale:.88},{scale:1,ease:"none",scrollTrigger:{trigger:w.parentElement,start:"top bottom",end:"center 55%",scrub:1}})});
 /* signature du pied de page : le contour se dessine en entier, puis se remplit */
 $$(".fw").filter(f=>!f.dataset.fxf).forEach(f=>{f.dataset.fxf=1;const p=f.querySelector("path");if(!p)return;p.setAttribute("pathLength","1");f.classList.add("fx-fw");
  G.timeline({scrollTrigger:{trigger:f,start:"top 98%",toggleActions:"play none none reverse"}}).fromTo(p,{strokeDashoffset:1},{strokeDashoffset:0,duration:2.2,ease:"power2.inOut"}).to(p,{fillOpacity:.14,duration:.8},"-=.4")});
 depth();velocity();
}

/* ================= Profondeur : plans de lumière en parallaxe + sections qui avancent vers vous ================= */
const ORB=[[["8%","-10%",.55,"g"],["62%","40%",.35,"t"]],[["70%","-6%",.5,"t"],["-6%","48%",.3,"g"]],[["30%","20%",.45,"g"],["78%","62%",.3,"t"]]];
function depth(){
 $$("section,main.pgw").filter(s=>ok(s)&&!s.dataset.fxd).forEach((s,k)=>{s.dataset.fxd=1;
  const atm=mk("div","fx-atm");atm.setAttribute("aria-hidden","true");
  ORB[k%3].forEach(([x,y,sp,c])=>{const o=mk("div","fx-orb fx-"+c);o.style.left=x;o.style.top=y;o.dataset.sp=sp;atm.appendChild(o)});
  s.prepend(atm);
  $$(".fx-orb",atm).forEach(o=>G.fromTo(o,{yPercent:60*o.dataset.sp,scale:.9},{yPercent:-60*o.dataset.sp,scale:1.1,ease:"none",scrollTrigger:{trigger:s,start:"top bottom",end:"bottom top",scrub:true}}));
  /* le contenu arrive de loin et repart en profondeur (sauf la section épinglée) */
  const w=s.querySelector(":scope>.w");if(!w||s.classList.contains("fx-flow")||s.classList.contains("cta-s"))return;
  G.timeline({scrollTrigger:{trigger:s,start:"top bottom",end:"bottom top",scrub:.8}})
   .fromTo(w,{y:90,scale:.94,transformPerspective:1200,rotateX:6,transformOrigin:"50% 0%"},{y:0,scale:1,rotateX:0,ease:"power2.out",duration:.4})
   .to(w,{duration:.3})
   .to(w,{y:-70,scale:.96,opacity:.45,rotateX:-4,ease:"power1.in",duration:.3});
 });
 /* grands mots fantômes qui glissent plus lentement que la page */
 $$("section h2,.pgw h1").filter(h=>ok(h)&&!h.dataset.fxg&&!h.closest(".cta-s")).forEach(h=>{h.dataset.fxg=1;const sec=h.closest("section,main");if(!sec)return;
  const gh=mk("div","fx-ghost");gh.setAttribute("aria-hidden","true");gh.textContent=(h.getAttribute("aria-label")||h.textContent).trim().split(/\s+/).slice(-1)[0].replace(/[.,]/g,"");
  const atm=sec.querySelector(".fx-atm");if(!atm)return;atm.appendChild(gh);
  G.fromTo(gh,{yPercent:40,xPercent:-6},{yPercent:-80,xPercent:6,ease:"none",scrollTrigger:{trigger:sec,start:"top bottom",end:"bottom top",scrub:true}})});
}

/* ================= Scroll Velocity ================= */
const SV=[];
function velocity(){$$(".cta-s").forEach(c=>{if(c.previousElementSibling&&c.previousElementSibling.classList.contains("fx-sv"))return;
 const t1="cerveau • <b>mémoire</b> • agents • <b>outils</b> • voix • <b>autonomie</b> • consentements • ",t2="créez votre propre jarvis • ";
 const band=mk("div","fx-sv",`<div class="fx-svr">${`<span>${t1}</span>`.repeat(4)}</div><div class="fx-svr">${`<span>${t2}</span>`.repeat(6)}</div>`);
 band.setAttribute("aria-hidden","true");c.before(band);
 const rows=$$(".fx-svr",band).map((r,i)=>({el:r,x:0,dir:i?1:-1,w:0}));const o={band,rows,on:false};SV.push(o);
 new IntersectionObserver(e=>{o.on=e[0].isIntersecting;if(o.on)tick()}).observe(band)})}
let last=scrollY,vel=0,ticking=false;
function tick(){if(ticking)return;ticking=true;requestAnimationFrame(step)}
function step(){ticking=false;const L=window.__lenis,raw=L&&typeof L.velocity==="number"?L.velocity:scrollY-last;last=scrollY;vel+=(raw-vel)*.12;
 let any=false;for(let i=SV.length-1;i>=0;i--){const o=SV[i];if(!o.band.isConnected){SV.splice(i,1);continue}if(!o.on)continue;any=true;
  for(const r of o.rows){if(!r.w)r.w=r.el.firstElementChild.getBoundingClientRect().width;const sp=(1.1+Math.min(Math.abs(vel)*1.6,40))*(vel<-.2?-1:1);
   r.x+=sp*r.dir;if(r.x<=-r.w)r.x+=r.w;if(r.x>0)r.x-=r.w;r.el.style.transform=`translate3d(${r.x}px,0,0) skewX(${Math.max(-14,Math.min(14,-vel*.7)).toFixed(2)}deg)`}}
 if(any)tick()}
addEventListener("resize",()=>SV.forEach(o=>o.rows.forEach(r=>r.w=0)));

/* ================= l'accueil se re-rend : on rebranche les effets ================= */
let to=0,busy=false;const refresh=()=>{if(busy)return;clearTimeout(to);to=setTimeout(()=>{busy=true;ST.getAll().forEach(t=>{const tr=t.trigger;if(tr&&!tr.isConnected)t.kill()});init();ST.refresh();busy=false},80)};
const v=document.getElementById("v");if(v)new MutationObserver(refresh).observe(v,{childList:true});
init();
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>ST.refresh());
addEventListener("load",()=>ST.refresh());
})();
