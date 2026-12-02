/* Яндекс.Метрика: счётчик 98669617 + цели по кликам на маркетплейсы и контакты */
(function (m, e, t, r, i, k, a) {
  m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
  m[i].l = 1 * new Date();
  for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
  k = e.createElement(t); a = e.getElementsByTagName(t)[0];
  k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
})(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

ym(98669617, "init", {
  clickmap: true,
  trackLinks: true,
  accurateTrackBounce: true,
  webvisor: false
});

/* Цели. Имена должны совпадать с целями, созданными в Метрике (тип «JavaScript-событие»). */
document.addEventListener("click", function (ev) {
  var a = ev.target && ev.target.closest ? ev.target.closest("a") : null;
  if (!a) return;
  var h = a.getAttribute("href") || "";
  var goal = "";
  if (/ozon\.ru/i.test(h)) goal = "click_ozon";
  else if (/wildberries\.ru/i.test(h)) goal = "click_wb";
  else if (/wa\.me|whatsapp/i.test(h)) goal = "click_whatsapp";
  else if (/^tel:/i.test(h)) goal = "click_phone";
  if (goal && typeof window.ym === "function") window.ym(98669617, "reachGoal", goal);
}, true);
