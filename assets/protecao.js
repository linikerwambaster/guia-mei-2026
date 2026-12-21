(function () {
  var campo = function (e) { var t = e.target; return t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName); };
  document.addEventListener("contextmenu", function (e) { if (!campo(e)) e.preventDefault(); });
  document.addEventListener("dragstart", function (e) { e.preventDefault(); });
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase(), c = e.ctrlKey || e.metaKey;
    var bloqueia = e.keyCode === 123 ||
      (c && e.shiftKey && (k === "i" || k === "j" || k === "c" || k === "k")) ||
      (c && (k === "u" || k === "s")) ||
      (e.metaKey && e.altKey && (k === "i" || k === "u" || k === "j"));
    if (bloqueia) { e.preventDefault(); e.stopPropagation(); return false; }
  }, true);
})();

(function () {
  var st = document.createElement("style");
  st.textContent = "@media print{html,body{display:none!important}}html.sem-print body{visibility:hidden!important}";
  document.head.appendChild(st);
  function apaga() {
    document.documentElement.classList.add("sem-print");
    try { navigator.clipboard && navigator.clipboard.writeText(" "); } catch (e) {}
    setTimeout(function () { document.documentElement.classList.remove("sem-print"); }, 1500);
  }
  document.addEventListener("keyup", function (e) { if (e.key === "PrintScreen" || e.keyCode === 44) apaga(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "PrintScreen" || e.keyCode === 44) apaga();
    if ((e.ctrlKey || e.metaKey) && (e.key || "").toLowerCase() === "p") { e.preventDefault(); apaga(); }
  }, true);
})();
