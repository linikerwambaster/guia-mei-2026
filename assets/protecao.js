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
