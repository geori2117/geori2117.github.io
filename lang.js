/* Sélecteur de langue FR / EN.
   - Français par défaut.
   - Le choix est mémorisé dans le navigateur (localStorage).
   - Un lien peut forcer la langue : page.html?lang=en
   Le script en ligne dans <head> applique déjà la langue avant l'affichage
   (pas de clignotement) ; ce fichier gère les boutons et le titre. */
(function () {
  var root = document.documentElement;

  function save(lang) {
    try { localStorage.setItem("site-lang", lang); } catch (e) { /* navigation privée : on ignore */ }
  }

  function apply(lang) {
    if (lang !== "en") lang = "fr";
    root.setAttribute("data-ui", lang);
    root.setAttribute("lang", lang);
    var t = root.getAttribute("data-title-" + lang);
    if (t) document.title = t;
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-set-lang]") : null;
    if (!btn) return;
    var lang = btn.getAttribute("data-set-lang");
    save(lang);
    apply(lang);
  });

  apply(root.getAttribute("data-ui") || "fr");
})();
