/* Liseuse de l'extrait : un passage à la fois.
   Le nombre de passages est détecté automatiquement dans extrait.html. */
(function () {
  "use strict";
  var liseuse = document.querySelector(".liseuse");
  var passages = Array.from(liseuse.querySelectorAll(".passage"));
  var page = liseuse.querySelector(".page-livre");
  var prec = document.getElementById("precedent");
  var suiv = document.getElementById("suivant");
  var compteur = document.getElementById("compteur");
  var jauge = liseuse.querySelector(".progression i");
  var courant = 0;

  // La mémorisation est facultative (certains navigateurs la bloquent)
  function lire(cle) { try { return localStorage.getItem(cle); } catch (e) { return null; } }
  function garder(cle, v) { try { localStorage.setItem(cle, v); } catch (e) {} }

  function afficher(i, defiler) {
    courant = Math.max(0, Math.min(passages.length - 1, i));
    passages.forEach(function (p, n) { p.hidden = n !== courant; });
    compteur.textContent = "Passage " + (courant + 1) + " sur " + passages.length;
    jauge.style.width = ((courant + 1) / passages.length) * 100 + "%";
    prec.disabled = courant === 0;
    suiv.disabled = courant === passages.length - 1;
    garder("extrait-passage", courant);
    if (defiler) page.scrollIntoView({ block: "start" });
  }

  prec.addEventListener("click", function () { afficher(courant - 1, true); });
  suiv.addEventListener("click", function () { afficher(courant + 1, true); });
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight") afficher(courant + 1, true);
    if (e.key === "ArrowLeft") afficher(courant - 1, true);
  });

  // Glisser le doigt pour tourner la page
  var x = 0, y = 0;
  page.addEventListener("touchstart", function (e) {
    x = e.changedTouches[0].clientX; y = e.changedTouches[0].clientY;
  }, { passive: true });
  page.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) afficher(courant + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  // Taille du texte
  var corps = parseFloat(lire("extrait-corps")) || 1.15;
  function taille(delta) {
    corps = Math.max(1, Math.min(1.5, Math.round((corps + delta) * 100) / 100));
    liseuse.style.setProperty("--corps", corps + "rem");
    garder("extrait-corps", corps);
  }
  document.getElementById("moins").addEventListener("click", function () { taille(-0.1); });
  document.getElementById("plus").addEventListener("click", function () { taille(0.1); });
  taille(0);

  // Lecture de nuit
  var bNuit = document.getElementById("nuit");
  function nuit(actif) {
    liseuse.dataset.nuit = actif ? "oui" : "non";
    bNuit.setAttribute("aria-pressed", String(actif));
    bNuit.textContent = actif ? "Lecture de jour" : "Lecture de nuit";
    garder("extrait-nuit", actif ? "oui" : "non");
  }
  bNuit.addEventListener("click", function () { nuit(liseuse.dataset.nuit !== "oui"); });
  nuit(lire("extrait-nuit") === "oui");

  afficher(parseInt(lire("extrait-passage"), 10) || 0, false);
})();
