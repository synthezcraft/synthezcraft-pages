/* Export des données du client : conversations, mémoire, réglages, achats.
   Deux formats : une page lisible hors ligne (.html) et un fichier complet pour machines (.json).
   Les conversations privées sont déchiffrées ici, dans le navigateur, seulement si le coffre est ouvert.
   Les secrets (mots de passe, numéros) restent masqués, sauf si le client coche la case. */

S.exp = { busy: false, msg: "", err: "", sec: false };

function dataV() {
  const x = S.exp;
  return `<div class="mc nset" style="margin-top:22px" id="mes-donnees"><h3>Tes données</h3>
<p class="mu nlead">Elles t’appartiennent. Télécharge tout ce que SYNTHEZCRAFT garde sur toi : conversations, mémoire de tes JARVIS, réglages, actions, achats et usage.</p>
<label class="pvk"><input type="checkbox" data-a="expsec"${x.sec ? " checked" : ""}> montrer mes secrets en clair (mots de passe, numéros de carte)</label>
<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="p" data-a="dexp" data-f="html"${x.busy ? " disabled" : ""}>${x.busy ? "préparation…" : "télécharger, version lisible"}</button><button data-a="dexp" data-f="json"${x.busy ? " disabled" : ""}>version complète (JSON)</button></div>
${x.err ? `<p class="er" role="alert">${esc(x.err)}</p>` : ""}${x.msg ? `<p style="color:var(--g);margin:12px 0 0" role="status">${esc(x.msg)}</p>` : ""}
<p class="mu" style="margin:12px 0 0;font-size:12px">Le fichier se garde sur ton appareil : ne le laisse pas traîner sur un ordinateur partagé. Les fichiers créés par tes JARVIS sont listés, tu les télécharges un par un dans l’onglet « fichiers ».</p></div>`;
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  if (b.dataset.a === "expsec") S.exp.sec = !!b.checked;
  else if (b.dataset.a === "dexp") exportData(b.dataset.f);
  else if (b.dataset.a === "goexp") { S.tab = 4; draw(); setTimeout(() => { const el = document.getElementById("mes-donnees"); el && el.scrollIntoView({ behavior: "smooth", block: "center" }) }, 60) }
});

async function exportData(fmt) {
  const x = S.exp;
  if (x.busy) return;
  x.busy = true; x.err = ""; x.msg = ""; draw();
  try {
    const { data, error } = await sb.rpc("request_my_data_export");
    if (error || !data || !data.ok) {
      x.err = data && data.error === "export_rate_limited" ? "Tu as déjà fait 5 exports cette heure. Réessaie un peu plus tard." : "Export impossible pour le moment. Réessaie.";
      return;
    }
    const priv = (data.private_conversations_locked | 0) + data.conversations.filter(c => c.private).length;
    if (priv && !PV.dk) {
      if (confirm(`Tu as ${priv} conversation${priv > 1 ? "s" : ""} privée${priv > 1 ? "s" : ""}. ${priv > 1 ? "Les" : "La"} déverrouiller pour ${priv > 1 ? "les " : "l’"}inclure dans l’export ?\n\nAnnuler = exporter sans elles.`)) {
        x.busy = false; draw(); openPv({ exp: fmt }); return;
      }
      data.conversations = data.conversations.filter(c => !c.private);
      data.memory.episodes = data.memory.episodes.filter(ep => data.conversations.some(c => c.id === ep.conversation_id));
      data.private_conversations_locked = priv; data.private_included = false;
    }
    for (const c of data.conversations) {
      if (!c.private) continue;
      if (c.title) c.title = await pvDec(c.title);
      for (const m of c.messages) m.content = await pvDec(m.content);
    }
    if (!x.sec) for (const f of data.memory.facts) if (f.secret) { f.statement = maskS(f.statement); f.masked = true }
    data.secrets_shown = !!x.sec;
    const day = new Date().toISOString().slice(0, 10);
    if (fmt === "json") dlFile(`synthezcraft-mes-donnees-${day}.json`, JSON.stringify(data, null, 2), "application/json");
    else dlFile(`synthezcraft-mes-donnees-${day}.html`, exportHtml(data), "text/html");
    const n = data.conversations.length, f = data.memory.facts.length;
    x.msg = `Téléchargé : ${n} conversation${n > 1 ? "s" : ""}, ${f} souvenir${f > 1 ? "s" : ""}.` + (data.private_conversations_locked ? " Conversations privées non incluses." : "");
  } catch (e) {
    x.err = "Export impossible pour le moment. Réessaie.";
  } finally { x.busy = false; draw() }
}

function dlFile(name, text, type) {
  const u = URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" })), l = document.createElement("a");
  l.href = u; l.download = name; document.body.appendChild(l); l.click(); l.remove();
  setTimeout(() => URL.revokeObjectURL(u), 4000);
}

/* ===== Page lisible : un carnet d'archive sombre, une colonne par JARVIS ===== */
function exportHtml(d) {
  const h = esc, when = t => t ? new Date(t).toLocaleString("fr-FR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
  const day = t => new Date(t).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const usd = v => Number(v || 0).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " $";
  const acc = d.account || {}, J = d.jarvis || [], byJ = id => J.find(j => j.id === id);
  const catFr = { profil: "profil", personne: "personnes", projet: "projets", preference: "préférences", date: "dates", autre: "autre" };
  const FR = { executed: "fait", done: "fait", proposed: "proposé", pending: "en attente", confirmed: "confirmé", cancelled: "annulé", canceled: "annulé", failed: "échoué", rejected: "refusé", active: "actif", trialing: "essai", past_due: "paiement en retard", paused: "en pause", shared: "profil commun", separate: "séparée par JARVIS", approved: "remboursé", pending_approval: "en cours" }, fr = v => FR[v] || v || "";
  const para = t => h(t).replace(/\n/g, "<br>");

  const conv = c => {
    let last = "";
    const msgs = c.messages.filter(m => m.role === "user" || m.role === "assistant").map(m => {
      const dd = new Date(m.at).toDateString(), sep = dd !== last ? `<div class="day">${h(day(m.at))}</div>` : "";
      last = dd;
      return `${sep}<div class="m ${m.role === "user" ? "u" : "j"}"><span class="who">${m.role === "user" ? "toi" : h((byJ(c.jarvis_id) || {}).name || "JARVIS")}</span><p>${para(m.content)}</p><time>${new Date(m.at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</time></div>`;
    }).join("");
    return `<details class="cv"><summary><b>${h(c.title || "Sans titre")}</b>${c.private ? `<i class="pv">privée</i>` : ""}<span>${h(when(c.created_at))} · ${c.messages.length} message${c.messages.length > 1 ? "s" : ""}</span></summary><div class="th">${msgs || `<p class="mu">Aucun message.</p>`}</div></details>`;
  };

  const facts = list => {
    if (!list.length) return `<p class="mu">Rien de retenu.</p>`;
    const now = list.filter(f => !f.valid_to), past = list.filter(f => f.valid_to);
    const groups = {};
    now.forEach(f => (groups[f.category] = groups[f.category] || []).push(f));
    const row = f => `<li><span>${h(f.statement)}</span>${f.secret ? `<i>secret${f.masked ? " · masqué" : ""}</i>` : ""}${f.sensitive ? `<i>sensible</i>` : ""}${f.pinned ? `<i>épinglé</i>` : ""}<small>${f.valid_to ? "vrai du " + h(when(f.valid_from)) + " au " + h(when(f.valid_to)) : "depuis le " + h(when(f.valid_from))}${f.author === "client" ? " · écrit par toi" : ""}</small></li>`;
    return Object.keys(groups).map(k => `<h4>${h(catFr[k] || k)}</h4><ul class="fx">${groups[k].map(row).join("")}</ul>`).join("")
      + (past.length ? `<details class="past"><summary>souvenirs remplacés (${past.length})</summary><ul class="fx">${past.map(row).join("")}</ul></details>` : "");
  };

  const shared = d.memory.facts.filter(f => !f.jarvis_id);
  const orphan = d.conversations.filter(c => !byJ(c.jarvis_id));
  const jBlock = j => {
    const cs = d.conversations.filter(c => c.jarvis_id === j.id).reverse(), fs = d.memory.facts.filter(f => f.jarvis_id === j.id);
    const acts = d.actions.filter(a => a.jarvis_id === j.id);
    return `<section class="jv" id="j-${h(j.id)}"><header><div class="orb" aria-hidden="true"></div><div><h2>${h(j.name)}</h2><p>${h(j.mission || "")}</p></div></header>
<div class="cols"><div><h3>conversations <small>${cs.length}</small></h3>${cs.map(conv).join("") || `<p class="mu">Aucune conversation.</p>`}</div>
<div><h3>ce qu’il sait de toi <small>${fs.length}</small></h3>${facts(fs)}
<h3>réglages</h3><dl>${[["créé le", when(j.created_at)], ["ton", j.tone], ["autonomie", j.autonomy], ["consignes à toi", j.custom_instructions]].filter(r => r[1]).map(r => `<dt>${h(r[0])}</dt><dd>${para(r[1])}</dd>`).join("")}
<dt>outils</dt><dd>${(j.tools || []).filter(t => t.enabled).map(t => h(t.tool)).join(", ") || "aucun"}</dd></dl>
${acts.length ? `<h3>actions <small>${acts.length}</small></h3><ul class="ac">${acts.slice().reverse().map(a => `<li><b>${h(a.description || a.tool)}</b><span>${h(fr(a.status))} · ${h(when(a.created_at))}</span></li>`).join("")}</ul>` : ""}</div></div></section>`;
  };

  const tbl = (head, rows) => rows.length ? `<table><thead><tr>${head.map(x => `<th>${h(x)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${h(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : `<p class="mu">Rien.</p>`;
  const b = d.billing || {}, usageByMonth = {};
  (d.usage || []).forEach(u => { const k = String(u.at).slice(0, 7); const v = usageByMonth[k] = usageByMonth[k] || { n: 0, t: 0, b: 0 }; v.n++; v.t += (u.tokens_in || 0) + (u.tokens_out || 0); v.b += Number(u.billed_usd || 0) });

  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mes données SYNTHEZCRAFT · ${h(new Date(d.exported_at).toLocaleDateString("fr-FR"))}</title>
<style>
:root{--bg:#0c0e0f;--pa:#14171a;--li:#23282c;--tx:#e8ece9;--mu:#8b948f;--g:#4ee39a;--j:#1a2420}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:15px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
.w{max-width:1180px;margin:0 auto;padding:48px 24px 80px}
.mono,small,time,.day,.who,summary span,th,dt,.st span{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;letter-spacing:.02em}
.hero{display:grid;grid-template-columns:1fr auto;gap:24px;align-items:end;border-bottom:1px solid var(--li);padding-bottom:28px}
.hero h1{font-size:clamp(30px,5vw,52px);line-height:1;margin:0 0 10px;font-weight:650;letter-spacing:-.02em}.hero h1 em{color:var(--g);font-style:normal}
.hero p{margin:0;color:var(--mu);max-width:56ch}.st{display:flex;gap:22px;flex-wrap:wrap}.st div{text-align:right}.st b{display:block;font-size:28px;font-weight:600}.st span{font-size:11px;color:var(--mu);text-transform:uppercase}
.note{margin:22px 0 0;padding:12px 16px;border-left:2px solid var(--g);background:var(--pa);color:var(--mu);font-size:14px}
nav{display:flex;gap:8px;flex-wrap:wrap;margin:28px 0 8px}nav a{color:var(--tx);text-decoration:none;border:1px solid var(--li);border-radius:999px;padding:6px 14px;font-size:14px}nav a:hover{border-color:var(--g)}
.jv{margin-top:56px}.jv header{display:flex;gap:18px;align-items:center;margin-bottom:22px}.jv h2{margin:0;font-size:30px;letter-spacing:-.01em}.jv header p{margin:2px 0 0;color:var(--mu);max-width:70ch}
.orb{width:54px;height:54px;flex:none;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d8ffe9 0,var(--g) 22%,#0f5a3a 60%,transparent 72%);box-shadow:0 0 34px -6px var(--g)}
.cols{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:36px}@media(max-width:820px){.cols,.hero{grid-template-columns:1fr}.st div{text-align:left}}
h3{font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:var(--mu);margin:0 0 12px;font-weight:600}h3 small{color:var(--g);margin-left:6px}.cols>div>h3:not(:first-child){margin-top:30px}
h4{margin:16px 0 6px;font-size:14px;color:var(--g);font-weight:600}
.cv{border:1px solid var(--li);border-radius:14px;margin-bottom:10px;background:var(--pa)}.cv summary{cursor:pointer;padding:14px 16px;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;list-style:none}.cv summary::-webkit-details-marker{display:none}
.cv summary span{margin-left:auto;font-size:12px;color:var(--mu)}.cv[open] summary{border-bottom:1px solid var(--li)}
.pv,.fx i{font-style:normal;font-size:11px;border:1px solid var(--li);border-radius:999px;padding:1px 8px;color:var(--mu);margin-left:6px}
.th{padding:14px 16px 18px;display:flex;flex-direction:column;gap:10px}.day{align-self:center;font-size:11px;color:var(--mu);text-transform:uppercase;margin:8px 0 2px}
.m{max-width:82%;padding:10px 14px;border-radius:16px;position:relative}.m p{margin:0;white-space:normal;overflow-wrap:anywhere}.m .who{display:block;font-size:11px;color:var(--mu);margin-bottom:2px}.m time{display:block;font-size:10px;color:var(--mu);margin-top:4px;text-align:right}
.m.u{align-self:flex-end;background:#20262a;border-bottom-right-radius:4px}.m.j{align-self:flex-start;background:var(--j);border:1px solid #24382e;border-bottom-left-radius:4px}.m.j .who{color:var(--g)}
.fx{list-style:none;margin:0;padding:0}.fx li{padding:8px 0;border-bottom:1px dashed var(--li)}.fx small{display:block;color:var(--mu);font-size:11px;margin-top:2px}
.past summary{cursor:pointer;color:var(--mu);font-size:13px;margin-top:14px}
dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0;font-size:14px}dt{color:var(--mu);font-size:12px;padding-top:2px}dd{margin:0}
.ac{list-style:none;margin:0;padding:0;font-size:14px}.ac li{padding:7px 0;border-bottom:1px dashed var(--li)}.ac span{display:block;color:var(--mu);font-size:12px}
.blk{margin-top:64px;border-top:1px solid var(--li);padding-top:28px}.blk h2{font-size:22px;margin:0 0 16px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px}
table{width:100%;border-collapse:collapse;font-size:13px}th{text-align:left;font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:500;padding:6px 8px;border-bottom:1px solid var(--li)}td{padding:7px 8px;border-bottom:1px solid var(--li)}
.mu{color:var(--mu)}footer{margin-top:64px;color:var(--mu);font-size:12px}
@media print{:root{--bg:#fff;--pa:#fff;--li:#ccc;--tx:#000;--mu:#555;--g:#0a7a48;--j:#f1f7f3}details{display:block}details>*{display:block!important}.orb{box-shadow:none}.cv{break-inside:avoid-page}}
</style></head><body><div class="w">
<div class="hero"><div><h1>Tes données, <em>${h(acc.display_name || "toi")}</em></h1><p>Tout ce que SYNTHEZCRAFT garde sur toi, au ${h(when(d.exported_at))}. Ce fichier s’ouvre sans internet.</p></div>
<div class="st"><div><b>${J.length}</b><span>JARVIS</span></div><div><b>${d.conversations.length}</b><span>conversations</span></div><div><b>${d.memory.facts.length}</b><span>souvenirs</span></div></div></div>
${d.private_conversations_locked ? `<p class="note">${d.private_conversations_locked} conversation${d.private_conversations_locked > 1 ? "s" : ""} privée${d.private_conversations_locked > 1 ? "s" : ""} non incluse${d.private_conversations_locked > 1 ? "s" : ""} : déverrouille-les sur le site puis refais l’export pour les avoir.</p>` : ""}
${d.memory.facts.some(f => f.masked) ? `<p class="note">Tes secrets (mots de passe, numéros) sont masqués. Coche « montrer mes secrets en clair » avant l’export pour les voir.</p>` : ""}
<nav>${J.map(j => `<a href="#j-${h(j.id)}">${h(j.name)}</a>`).join("")}${shared.length ? `<a href="#commun">profil commun</a>` : ""}<a href="#compte">compte et achats</a></nav>
${J.map(jBlock).join("")}
${shared.length ? `<section class="blk" id="commun"><h2>Profil commun à tous tes JARVIS</h2>${facts(shared)}</section>` : ""}
${orphan.length ? `<section class="blk"><h2>Autres conversations</h2>${orphan.map(conv).join("")}</section>` : ""}
<section class="blk" id="compte"><h2>Compte et achats</h2><div class="grid">
<div><h3>compte</h3><dl>${[["nom", acc.display_name], ["e-mail", acc.email], ["forfait", acc.plan], ["inscrit le", when(acc.created_at)], ["conditions acceptées", acc.terms_version ? acc.terms_version + " (" + when(acc.terms_accepted_at) + ")" : ""], ["mémoire", fr(acc.memory_scope)]].filter(r => r[1]).map(r => `<dt>${h(r[0])}</dt><dd>${h(r[1])}</dd>`).join("")}</dl>
<h3 style="margin-top:26px">services branchés</h3>${tbl(["service", "état", "depuis"], (d.connected_services || []).map(s => [s.service, fr(s.status), when(s.created_at)]))}
<h3 style="margin-top:26px">tes clés et modèles</h3>${tbl(["fournisseur", "clé", "depuis"], (d.own_api_keys || []).map(k => [k.provider || k.custom_model, k.key_hint || "", when(k.created_at)]))}</div>
<div><h3>abonnements</h3>${tbl(["forfait", "état", "fin de période"], (b.subscriptions || []).map(s => [s.plan, fr(s.status), when(s.current_period_end)]))}
<h3 style="margin-top:26px">achats</h3>${tbl(["date", "article", "prix", "remboursement"], (b.purchases || []).filter(p => p.completed_at).map(p => [when(p.completed_at), p.credits ? Number(p.credits).toLocaleString("fr-FR") + " crédits" : p.item, usd(p.price_usd), fr(p.refund_status)]))}
<h3 style="margin-top:26px">usage par mois</h3>${tbl(["mois", "appels", "jetons", "facturé"], Object.keys(usageByMonth).sort().reverse().map(k => [k, usageByMonth[k].n, usageByMonth[k].t.toLocaleString("fr-FR"), usd(usageByMonth[k].b)]))}</div>
<div><h3>fichiers créés</h3>${tbl(["nom", "créé le", "expire le"], (d.files || []).map(f => [f.name, when(f.created_at), when(f.expires_at)]))}</div>
</div></section>
<footer>Export SYNTHEZCRAFT, format ${h(d.format)}. La version complète pour machines (JSON) se télécharge depuis l’onglet « réglages » du site. Les clés API ne sont jamais exportées, seulement leur indice.</footer>
</div></body></html>`;
}
