/* Fonctions communes à toutes les pages */
(function () {
  "use strict";

  // 4000 -> "4 000 FCFA" (espace insécable)
  window.formatFCFA = function (n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA";
  };

  // Menu mobile
  var bascule = document.querySelector(".bascule");
  var nav = document.getElementById("navigation");
  function fermer() {
    nav.classList.remove("ouvert");
    bascule.setAttribute("aria-expanded", "false");
    bascule.textContent = "Menu";
  }
  bascule.addEventListener("click", function () {
    var ouvert = nav.classList.toggle("ouvert");
    bascule.setAttribute("aria-expanded", String(ouvert));
    bascule.textContent = ouvert ? "Fermer" : "Menu";
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("ouvert")) { fermer(); bascule.focus(); }
  });

  // Prix repris depuis config.js
  document.querySelectorAll("[data-prix]").forEach(function (el) {
    el.textContent = formatFCFA(CONFIG.prix);
  });

  // Réseaux sociaux : lien réel, ou emplacement clairement signalé
  document.querySelectorAll("[data-reseaux]").forEach(function (liste) {
    liste.textContent = "";
    Object.keys(CONFIG.reseaux).forEach(function (nom) {
      var li = document.createElement("li");
      var url = (CONFIG.reseaux[nom] || "").trim();
      var el = document.createElement(url ? "a" : "span");
      if (url) {
        el.href = url; el.target = "_blank"; el.rel = "noopener";
        el.textContent = nom;
      } else {
        el.className = "a-completer";
        el.textContent = nom + " : à venir";
      }
      li.appendChild(el);
      liste.appendChild(li);
    });
  });

  // La barre de commande mobile s'efface quand un autre bouton de commande est visible
  var barre = document.querySelector(".barre-commande");
  if (barre && "IntersectionObserver" in window) {
    var cibles = document.querySelectorAll("[data-commande], .pied");
    var visibles = new Set();
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) visibles.add(e.target); else visibles.delete(e.target);
      });
      barre.classList.toggle("cachee", visibles.size > 0);
    });
    cibles.forEach(function (c) { obs.observe(c); });
  }
})();
