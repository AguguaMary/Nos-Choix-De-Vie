/* Formulaire de commande : vérification, calcul du total, message WhatsApp.
   Aucune donnée n'est enregistrée : la commande part uniquement quand le
   visiteur appuie sur « Envoyer » dans WhatsApp. */
(function () {
  "use strict";
  var QTE_MAX = 50;
  var form = document.getElementById("formulaire");
  var qte = form.elements.quantite;
  var confirmation = document.getElementById("confirmation");
  var envoyer = document.getElementById("envoyer");
  var bouton = form.querySelector('[type="submit"]');
  bouton.disabled = false;

  function quantite() {
    var n = Number(qte.value);
    return Number.isInteger(n) && n >= 1 && n <= QTE_MAX ? n : 0;
  }
  function calculer() {
    var n = quantite();
    document.getElementById("total").textContent = n ? formatFCFA(n * CONFIG.prix) : "…";
  }
  document.getElementById("moins").addEventListener("click", function () { pas(-1); });
  document.getElementById("plus").addEventListener("click", function () { pas(1); });
  function pas(d) {
    qte.value = Math.max(1, Math.min(QTE_MAX, (Math.floor(Number(qte.value)) || 0) + d));
    qte.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // Une saisie par ligne : on retire les retours à la ligne et espaces en trop
  function propre(nom) { return form.elements[nom].value.replace(/\s+/g, " ").trim(); }

  // Numéro ivoirien à 10 chiffres, ou numéro international commençant par +
  function numeroValide(v) {
    if (!/^[+\d\s().-]+$/.test(v)) return false;
    var c = v.replace(/\D/g, "");
    if (/^(\+|00)\s*225/.test(v)) return /^(00)?2250[157]\d{8}$/.test(c);
    if (/^(\+|00)/.test(v)) return c.length >= 8 && c.length <= 17;
    return /^0[157]\d{8}$/.test(c);
  }

  var regles = {
    nom: function () { return propre("nom").length >= 3 ? "" : "Indiquez votre nom et vos prénoms."; },
    telephone: function () { return numeroValide(propre("telephone")) ? "" : "Indiquez un numéro à 10 chiffres (01, 05 ou 07), ou un numéro étranger commençant par +."; },
    quantite: function () { return quantite() ? "" : "Choisissez entre 1 et " + QTE_MAX + " exemplaires."; },
    commune: function () { return propre("commune") ? "" : "Choisissez votre commune."; },
    quartier: function () { return propre("quartier").length >= 2 ? "" : "Indiquez votre quartier."; },
    reception: function () { return form.querySelector('[name="reception"]:checked') ? "" : "Choisissez la livraison ou le retrait."; }
  };

  function verifier(nom) {
    var message = regles[nom]();
    var zone = document.getElementById("erreur-" + nom);
    zone.textContent = message;
    zone.hidden = !message;
    var champs = form.querySelectorAll('[name="' + nom + '"]');
    champs.forEach(function (c) { c.setAttribute("aria-invalid", String(!!message)); });
    return !message;
  }

  function composer() {
    var n = quantite();
    return [
      "Bonjour, je souhaite précommander « Nos choix de vie », Tome 1 : Le sacrifice.",
      "",
      "Nom et prénoms : " + propre("nom"),
      "Numéro WhatsApp : " + propre("telephone"),
      "Quantité : " + n,
      "Commune : " + propre("commune") + " (Abidjan)",
      "Quartier : " + propre("quartier"),
      "Mode de réception : " + form.querySelector('[name="reception"]:checked').value,
      "Montant total : " + formatFCFA(n * CONFIG.prix).replace(/ /g, " "),
      "",
      "Merci de me communiquer les modalités."
    ].join("\n");
  }

  function numeroAuteure() {
    var c = String(CONFIG.whatsapp || "").replace(/\D/g, "").replace(/^00/, "");
    if (/^0\d{9}$/.test(c)) c = "225" + c;
    return c.length >= 10 && c.length <= 15 ? c : "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var invalides = Object.keys(regles).filter(function (n) { return !verifier(n); });
    if (invalides.length) {
      form.querySelector('[name="' + invalides[0] + '"]').focus();
      confirmation.hidden = true;
      return;
    }
    var message = composer();
    var numero = numeroAuteure();
    document.getElementById("apercu").textContent = message;
    document.getElementById("sans-numero").hidden = !!numero;
    envoyer.hidden = !numero;
    if (numero) envoyer.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(message);
    else envoyer.removeAttribute("href");
    document.getElementById("retour-copie").textContent = "";
    confirmation.hidden = false;
    confirmation.focus({ preventScroll: true });
    confirmation.scrollIntoView({ block: "start" });
  });

  // Toute modification rend l'ancien message caduc
  form.addEventListener("input", function (e) {
    confirmation.hidden = true;
    if (e.target.getAttribute("aria-invalid") === "true") verifier(e.target.name);
    calculer();
  });
  form.addEventListener("change", function (e) {
    confirmation.hidden = true;
    if (e.target.name === "reception" || e.target.name === "commune") verifier(e.target.name);
  });

  envoyer.addEventListener("click", function () {
    document.getElementById("retour-copie").textContent =
      "WhatsApp s’ouvre. Appuyez sur « Envoyer » pour transmettre votre commande.";
  });

  document.getElementById("copier").addEventListener("click", function () {
    var retour = document.getElementById("retour-copie");
    var texte = document.getElementById("apercu").textContent;
    function echec() { retour.textContent = "Copie impossible : sélectionnez le message ci-dessous à la main."; }
    if (!navigator.clipboard) return echec();
    navigator.clipboard.writeText(texte).then(function () { retour.textContent = "Message copié."; }, echec);
  });

  calculer();
})();
