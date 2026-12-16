/* SYNTHEZCRAFT — effets et contenus partagés par les pages du site.
   Composants 21st.dev adaptés : Spotlight, Marquee, Pricing Plan Tilt, Interactive Grid, Scramble. */
(()=>{
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Fond : champ d’étoiles de KOSMIC SHIFT (accélère au défilement, suit la souris) */
(()=>{const cv=document.getElementById("sky");if(!cv)return;const cx=cv.getContext("2d"),rmo=matchMedia("(prefers-reduced-motion:reduce)").matches,F=460,P=[];let W,H,mx=0,my=0,boost=rmo?0:30,vel=0,last=scrollY;const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener("resize",rs);
const mk=(p,z)=>{p.x=(Math.random()-.5)*2400;p.y=(Math.random()-.5)*2400;p.z=z||1000;p.g=Math.random()<.07;return p};for(let i=0;i<240;i++)P.push(mk({},Math.random()*1000+1));
addEventListener("pointermove",e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5},{passive:true});
const frame=()=>{const d=scrollY-last;last=scrollY;vel+=(Math.min(Math.abs(d)*.5,40)-vel)*.1;if(boost>0)boost*=.965;if(boost<.05)boost=0;
cx.fillStyle=rmo?"#020403":"rgba(2,4,3,.3)";cx.fillRect(0,0,W,H);const sp=rmo?0:.32+boost*.12+vel*.1,ox=W/2+mx*140,oy=H/2+my*140;
for(const p of P){const pz=p.z;p.z-=sp;const a=Math.max(0,1-p.z/1000),sx=p.x/p.z*F+ox,sy=p.y/p.z*F+oy;if(p.z<1||sx<-50||sx>W+50||sy<-50||sy>H+50){mk(p);continue}
cx.lineWidth=a*1.8+.3;cx.strokeStyle=p.g?"rgba(3,249,137,"+(a*.6)+")":"rgba(232,239,230,"+a*.55+")";cx.beginPath();if(sp>3){cx.moveTo(p.x/pz*F+ox,p.y/pz*F+oy);cx.lineTo(sx,sy)}else{cx.moveTo(sx,sy);cx.lineTo(sx+.6,sy+.6)}cx.stroke()}
if(!rmo)requestAnimationFrame(frame)};frame()})();
(()=>{let f=0;const L=e=>e.target.closest&&e.target.closest(".tl");
document.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;const l=L(e);if(!l)return;const c=l.firstElementChild,b=l.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;l.classList.add("mv");cancelAnimationFrame(f);f=requestAnimationFrame(()=>{c.style.setProperty("--ry",((x-.5)*26).toFixed(1)+"deg");c.style.setProperty("--rx",((.5-y)*22).toFixed(1)+"deg");c.style.setProperty("--lf","34px");c.style.setProperty("--gx",(x*100).toFixed(1)+"%");c.style.setProperty("--gy",(y*100).toFixed(1)+"%")})},{passive:true});
document.addEventListener("pointerout",e=>{const l=L(e);if(!l||(e.relatedTarget&&l.contains(e.relatedTarget)))return;l.classList.remove("mv");const c=l.firstElementChild;c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg");c.style.setProperty("--lf","0px")});
document.addEventListener("click",e=>{const l=L(e);if(!l||e.target.closest("button"))return;const on=l.classList.contains("sel");document.querySelectorAll(".tl").forEach(x=>{x.classList.remove("sel");x.classList.toggle("dim",!on&&x!==l)});if(!on)l.classList.add("sel")})})();
/* 21st.dev : Spotlight et Marquee glissable (délégation, la page se re-rend) */
(()=>{let f=0;document.addEventListener("pointermove",e=>{if(e.pointerType==="touch"||!e.target.closest)return;const c=e.target.closest(".board,.plan,.x");if(!c)return;cancelAnimationFrame(f);f=requestAnimationFrame(()=>{const r=c.getBoundingClientRect();c.style.setProperty("--sx",e.clientX-r.left+"px");c.style.setProperty("--sy",e.clientY-r.top+"px")})},{passive:true});
let d=null,mv=0,m=null;document.addEventListener("pointerdown",e=>{m=e.target.closest&&e.target.closest(".mq");if(!m||e.button)return;d={x:e.clientX,id:e.pointerId};mv=0});
document.addEventListener("pointermove",e=>{if(!d||!m)return;const dx=e.clientX-d.x;if(!mv){if(Math.abs(dx)<5)return;mv=1;m.setPointerCapture(d.id);m.classList.add("drag")}const t=m.firstElementChild,a=t.getAnimations()[0];if(a){const L=t.getBoundingClientRect().width/2,P=a.effect.getComputedTiming().duration;a.currentTime=(((+a.currentTime-dx/L*P)%P)+P)%P}d.x=e.clientX});
const end=()=>{if(m)m.classList.remove("drag");d=null};document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end)})();
const IC={web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/>',files:'<path d="M3 6h7l2 2h9v11H3z"/>',voice:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const CAPS={web:"Recherche Web",mail:"E-mails et messages",cal:"Agenda",files:"Fichiers",auto:"Automatisations",buy:"Achats",voice:"Mode vocal"};
const RISK=["mail","files","buy","cal","auto"];
const TL2={web:["Recherche Web","Lecture de pages"],mail:["Rédaction de messages","Envoi de messages","Lecture de la boîte"],cal:["Lecture de l’agenda","Création d’événements"],files:["Lecture de fichiers","Classement","Suppression"],auto:["Routines planifiées","Rappels"],buy:["Comparateur de prix","Paiement"],voice:["Écoute","Synthèse vocale"]};
const ERR={daily_cap_reached:"Limite d’appels du jour atteinte pour ton forfait. Réessaie demain ou passe au forfait supérieur.",quota_exceeded:"Quota mensuel atteint pour ton forfait.",rate_limited:"Le cerveau est très sollicité. Réessaie dans quelques secondes.",decision_not_configured:"Le cerveau n’est pas encore configuré.",provider_auth:"Le cerveau est momentanément indisponible.",invalid_model_output:"Réponse invalide : réessaie.",decision_disabled:"Le cerveau est désactivé pour le moment.",unauthorized:"Session expirée : reconnecte-toi.",forbidden:"Accès réservé aux administrateurs.",billing_not_configured:"Le paiement n’est pas encore disponible.",offline:"Service indisponible."};
let SES=null,S={view:"land",tab:0,plans:[],me:null,quota:null,admin:false,hist:[],analysis:null,bp:null,warn:[],stage:"idle",busy:false,err:"",off:{},consent:{},mine:[],open:{},selftest:null,saved:""};
let M={mode:"up"};


/* ===== Vitrine : composants d'un JARVIS, plan d'exemple, permissions, forfaits ===== */
const EX=[
{k:"Agenda vocal",short:"agenda et e-mails à la voix",agents:["planificateur","rédacteur"],tools:["agenda","e-mails","voix"],ui:"voix + mobile",mem:"préférences et habitudes d’horaires",auto:"moyenne : envois confirmés",dep:"hébergé"},
{k:"Veille sectorielle",short:"actu de mon secteur chaque matin",agents:["chercheur","synthétiseur"],tools:["recherche web","lecture de pages","rappels"],ui:"tableau de bord",mem:"sujets suivis et sources fiables",auto:"élevée : lecture seule",dep:"hébergé"},
{k:"Classeur de fichiers",short:"classer mes documents",agents:["archiviste","chercheur"],tools:["fichiers","recherche"],ui:"web",mem:"index des documents",auto:"faible : suppression confirmée",dep:"hébergé"}];
const FALLBACK=[{id:"free",name:"Free",price_cents:0,tool_limit:3,sort:0},{id:"starter",name:"Starter",price_cents:0,tool_limit:5,sort:1},{id:"pro",name:"Pro",price_cents:0,tool_limit:15,sort:2},{id:"max",name:"Max",price_cents:0,tool_limit:null,sort:3}];
const LV=["de base","standard","avancée","maximale"];
const limTxt=p=>p.tool_limit==null?"outils illimités":p.tool_limit+" outils max";
const priceTxt=p=>p.price_cents>0?(p.price_cents/100).toLocaleString("fr-FR",{minimumFractionDigits:p.price_cents%100?2:0})+" $":p.id==="free"?"0 $":"—";
const PN=[["Recherche Web","web","Il cherche, lit et résume l’actualité, avec les sources. Il ne modifie rien."],["E-mails","mail","Il rédige vos messages. Rien ne part tant que vous n’avez pas dit oui."],["Agenda","cal","Il range votre planning et signale les conflits. Chaque événement créé est à confirmer."],["Fichiers","files","Il classe, retrouve et résume vos documents. Il demande avant de supprimer."],["Voix","voice","Vous lui parlez, il répond. Le micro n’écoute que quand vous l’activez."]];
function sheet(i){if(!$("#sheet"))return;const e=EX[i],W=640,cols=[["besoin",[e.short]],["cerveau",["décide"]],["agents",e.agents],["outils",e.tools],["interface",[e.ui]]],cx=c=>64+c*128,bw=108,bh=32,pos=[];
let rects="",lines="";cols.forEach((c,ci)=>{const n=c[1].length,tot=n*bh+(n-1)*14,y0=110-tot/2;pos[ci]=c[1].map((t,k)=>({x:cx(ci),y:y0+k*(bh+14)+bh/2,t}));
c[1].forEach((t,k)=>{const p=pos[ci][k];rects+=`<rect class="${ci===1?"k":""}" x="${p.x-bw/2}" y="${p.y-bh/2}" width="${bw}" height="${bh}"/><text x="${p.x}" y="${p.y+3}">${esc(t.length>16?t.slice(0,15)+"…":t)}</text>`});rects+=`<text class="cap" x="${cx(ci)}" y="20">${c[0]}</text>`});
for(let ci=0;ci<4;ci++)pos[ci].forEach(a=>pos[ci+1].forEach(b=>{const m=(a.x+b.x)/2;lines+=`<path class="dl" style="--c:${ci}" pathLength="1" d="M${a.x+bw/2} ${a.y}C${m} ${a.y} ${m} ${b.y} ${b.x-bw/2} ${b.y}"/>`}));
$("#sheet").innerHTML=`<svg id="psvg" viewBox="0 0 ${W} 220" role="img" aria-label="Schéma du plan : ${esc(e.k)}">${lines}${rects}</svg><dl class="dd"><dt>mémoire</dt><dd>${esc(e.mem)}</dd><dt>autonomie</dt><dd>${esc(e.auto)}</dd><dt>interface</dt><dd>${esc(e.ui)}</dd><dt>déploiement</dt><dd>${esc(e.dep)}</dd></dl>`}
const GL="01<>/\\_+-=#█▓░$%&@?!*";
function glitch(el){if(el._g)return;el._g=1;const sp=el.querySelectorAll(".ch"),orig=[...sp].map(x=>x.textContent),t=el.dataset.t||(el.dataset.t=el.textContent);let f=0;
const it=setInterval(()=>{f++;if(sp.length)sp.forEach((x,i)=>{x.textContent=f>8+i*1.6||orig[i].trim()===""?orig[i]:GL[Math.random()*GL.length|0]});else el.textContent=[...t].map((c,i)=>c===" "||f>8+i*1.2?c:GL[Math.random()*GL.length|0]).join("");
if(f>12+(sp.length||t.length)*1.6){clearInterval(it);if(sp.length)sp.forEach((x,i)=>x.textContent=orig[i]);else el.textContent=t;el._g=0}},38)}
document.addEventListener("pointerover",e=>{const h=e.target.closest("#h1,[data-g]");if(h&&!calm)glitch(h)});
function onScroll(){const h=document.documentElement;$("#pg").style.width=(scrollY/Math.max(1,h.scrollHeight-innerHeight)*100)+"%"}
addEventListener("scroll",onScroll,{passive:true});
function igrid(host,cell){if(!host)return;const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");svg.setAttribute("class","ig");svg.setAttribute("aria-hidden","true");host.prepend(svg);let cols=0,rows=0,cells=[],act=-1;
const build=()=>{const r=svg.getBoundingClientRect();cols=Math.ceil(r.width/cell);rows=Math.ceil(r.height/cell);svg.textContent="";cells=[];act=-1;for(let i=0;i<cols*rows;i++){const c=document.createElementNS(NS,"rect");c.setAttribute("x",(i%cols)*cell);c.setAttribute("y",Math.floor(i/cols)*cell);c.setAttribute("width",cell);c.setAttribute("height",cell);svg.appendChild(c);cells.push(c)}};
new ResizeObserver(build).observe(svg);
host.addEventListener("pointermove",e=>{const b=svg.getBoundingClientRect(),col=Math.floor((e.clientX-b.left)/cell),row=Math.floor((e.clientY-b.top)/cell),i=col>=0&&row>=0&&col<cols&&row<rows?row*cols+col:-1;if(i===act)return;if(act>=0&&cells[act])cells[act].classList.remove("a");act=i;if(i>=0&&cells[i])cells[i].classList.add("a")});
host.addEventListener("pointerleave",()=>{if(act>=0&&cells[act])cells[act].classList.remove("a");act=-1})}
function setXp(x){$$(".xp").forEach(p=>{p.classList.toggle("on",p===x);p.setAttribute("aria-expanded",p===x)})}
document.addEventListener("pointerover",e=>{const x=e.target.closest(".xp");if(x&&!x.classList.contains("on")&&matchMedia("(hover:hover) and (min-width:1025px)").matches)setXp(x)});
document.addEventListener("click",e=>{const x=e.target.closest(".xp");if(x)setXp(x)});
document.addEventListener("focusin",e=>{const x=e.target.closest&&e.target.closest(".xp");if(x)setXp(x)});
function dockfx(){const d=$("#dock");if(!d)return;const ks=$$(".dk",d);let base=[];d.classList.add("idle");
d.addEventListener("pointerenter",e=>{if(e.pointerType!=="mouse")return;d.classList.remove("idle");ks.forEach(k=>{k.style.width=k.style.height=""});base=ks.map(k=>{const r=k.getBoundingClientRect();return r.left+r.width/2})});
d.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||!base.length)return;ks.forEach((k,i)=>{const dx=e.clientX-base[i],s=1+1.1*Math.exp(-(dx*dx)/(2*50*50));k.style.width=k.style.height=(44*s)+"px"})});
d.addEventListener("pointerleave",()=>{ks.forEach(k=>{k.style.width=k.style.height=""});d.classList.add("idle")})}
/* --- mise en route de la page --- */
if(window.Lenis)window.__lenis=new Lenis({autoRaf:true,lerp:.09,allowNestedScroll:true});
const xps=$("#xps");
if(xps)xps.innerHTML=PN.map((p,i)=>`<button class="xp${i?"":" on"}" aria-expanded="${!i}"><span class="vl">${p[0]}</span><span class="bd">${ic(p[1])}<span><h3>${p[0]}</h3><p>${p[2]}</p></span></span></button>`).join("");
const tabs=$("#tabsx");
if(tabs){tabs.innerHTML=EX.map((e,i)=>`<button role="tab" data-a="ex" data-i="${i}" class="${i?"":"on"}" aria-selected="${!i}">${e.k}</button>`).join("");
 sheet(0);
 document.addEventListener("click",e=>{const b=e.target.closest('[data-a="ex"]');if(!b)return;$$('[data-a="ex"]').forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b)});sheet(+b.dataset.i)})}
const tl=$("#tilts");
if(tl)tl.innerHTML=FALLBACK.map((p,i)=>`<li class="tl${p.id==="pro"?" hi":""}"><div class="tc"><span class="ring" aria-hidden="true"></span><h3>${esc(p.name)}</h3><p class="tp">${priceTxt(p)}</p><ul><li>${p.tool_limit==null?"outils illimités":p.tool_limit+" outils par JARVIS"}</li><li>puissance ${LV[p.sort]}</li>${p.id==="free"?"<li>modèles open source</li><li>compte obligatoire</li>":""}</ul><a class="p" href="index.html#creer">choisir ${esc(p.name)}</a></div></li>`).join("");
/* forfaits.html : 21st.dev, section « Pricing » de Screen Studio (screen.studio), réécrite sans React aux couleurs du site */
const pz=$("#pzs");
if(pz){const CK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
 pz.innerHTML=FALLBACK.map(p=>{const hi=p.id==="pro",it=[p.tool_limit==null?"outils illimités":p.tool_limit+" outils par JARVIS","puissance "+LV[p.sort],...(p.id==="free"?["modèles open source"]:[]),"mêmes accès et confirmations","mêmes façons de lui parler"];
 return`<li class="pzc${hi?" hi":""}"><div class="pz-t"><h3>${esc(p.name)}</h3>${p.id==="free"?'<span class="pz-b">avec un compte</span>':""}</div><p class="pz-p">${priceTxt(p)}${p.price_cents>0?"<span>/mois</span>":""}</p><ul>${it.map(t=>`<li>${CK}<span>${esc(t)}</span></li>`).join("")}</ul><div class="pz-w"><a class="pz-a${hi?" pri":""}" href="index.html#creer"><span class="pz-bg" aria-hidden="true"></span><span class="pz-tx">choisir ${esc(p.name)}</span></a></div></li>`}).join("");
 /* le fond du bouton suit légèrement le curseur, comme sur l'original */
 if(!calm)$$(".pz-a",pz).forEach(a=>{const bg=a.firstChild;a.addEventListener("pointermove",e=>{const r=a.getBoundingClientRect();bg.style.transform=`translate(${4*(e.clientX-r.x)/r.width-2}px,${4*(e.clientY-r.y)/r.height-2}px)`});a.addEventListener("pointerleave",()=>{bg.style.transform=""})})}
$$("[data-grid]").forEach(h=>igrid(h,56));
onScroll();dockfx();

})();
