/* SYNTHEZCRAFT : JARVIS sur le site d'un client.
   À coller sur le site : <script src="https://synthezcraft.github.io/synthezcraft-pages/widget.js" data-jarvis="wj_…" async></script>
   Option : data-position="left" pour placer l'orbe à gauche.
   Le script n'ajoute qu'un cadre (iframe) servi par synthezcraft.github.io : rien du site hôte n'est lu ni modifié. */
(function () {
  var s = document.currentScript;
  var k = s && s.getAttribute("data-jarvis");
  if (!k || !/^wj_[0-9a-f]{24}$/.test(k) || window.__szWidget) return;
  window.__szWidget = 1;
  var src = new URL("widget.html", s.src);
  var origin = src.origin;
  var left = s.getAttribute("data-position") === "left";
  var f = document.createElement("iframe");
  f.src = src.href + "#k=" + k;
  f.title = "Assistant du site";
  f.setAttribute("allow", "microphone; autoplay");
  var base = "position:fixed;bottom:4px;" + (left ? "left" : "right") + ":4px;border:0;background:transparent;color-scheme:light;z-index:2147483000;max-width:100vw;max-height:100vh;";
  var closed = base + "width:84px;height:84px;";
  f.src += left ? "&left=1" : "";
  f.setAttribute("style", closed);
  function size(open) {
    if (!open) { f.setAttribute("style", closed); return; }
    var small = window.innerWidth < 520;
    f.contentWindow.postMessage({ szw: "mode", full: small, left: left }, origin);
    f.setAttribute("style", small
      ? "position:fixed;inset:0;width:100vw;height:100dvh;border:0;background:transparent;color-scheme:light;z-index:2147483000;"
      : base + "width:416px;height:min(636px,calc(100vh - 8px));");
  }
  window.addEventListener("message", function (e) {
    if (e.source !== f.contentWindow || e.origin !== origin) return;
    var d = e.data || {};
    if (d.szw === "open") size(true);
    else if (d.szw === "close") size(false);
    else if (d.szw === "hide") f.style.display = "none";
  });
  function add() { document.body.appendChild(f); }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
