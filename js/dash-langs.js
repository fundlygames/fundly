// Jazykové balíčky dashboardu (es/pl/hu) se načtou jen tomu, kdo ten jazyk má.
// Verze ?v= se převezme z adresy tohoto skriptu. Dřív inline v dashboard.html; samostatně kvůli CSP (audit V3).
(function () {
  var src = (document.currentScript && document.currentScript.src) || "";
  var m = /[?&]v=([^&#]+)/.exec(src);
  var v = m ? "?v=" + m[1] : "";
  ["es", "pl", "hu"].forEach(function (l) { FUNDLY_I18N.lazy(l, "js/i18n-dash-" + l + ".js" + v); });
})();
