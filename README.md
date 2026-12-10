# Nos choix de vie : site officiel

Site statique (HTML, CSS, JavaScript). Aucun abonnement, aucun serveur.

## Organisation

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil |
| `livre.html` | Résumé, thèmes, Anthony, informations, prix |
| `extrait.html` | Liseuse (début du chapitre 1) |
| `auteure.html` | Photo, biographie, univers, œuvres, mot de l'auteure, réseaux |
| `commander.html` | Formulaire et message WhatsApp |
| `404.html` | Page introuvable |
| `js/config.js` | **Votre numéro, le prix, vos réseaux** |
| `css/style.css` | Apparence |
| `assets/` | Images et polices |

## 1. Avant de publier : `js/config.js`

```js
whatsapp: "225XXXXXXXXXX",   // 225 + vos 10 chiffres
reseaux: { Instagram: "https://...", TikTok: "https://...", LinkedIn: "https://..." }
```

Tant que `whatsapp` est vide, le site affiche une alerte et aucune commande ne peut partir.
Un réseau laissé vide s'affiche « à venir » (supprimez sa ligne pour le retirer).

## 2. Publier sur GitHub Pages

1. Créez un compte sur https://github.com.
2. Bouton **+** puis **New repository**. Nom : `nos-choix-de-vie`. Choisissez **Public**, puis **Create repository**.
3. Décompressez l'archive sur un ordinateur.
4. Sur la page du dépôt, cliquez **uploading an existing file**. Glissez **le contenu** du dossier
   (les fichiers `.html` et les dossiers `css`, `js`, `assets`), pas le dossier lui-même. Puis **Commit changes**.
5. **Settings** > **Pages**. Source : **Deploy from a branch**. Branch : `main`, dossier `/ (root)`. **Save**.
6. Après quelques minutes, le site est à l'adresse `https://VOTRE-NOM.github.io/nos-choix-de-vie/`.

**N'ajoutez jamais le manuscrit (PDF, Word, texte) dans ce dépôt : il est public.**

## 3. Après publication : l'aperçu WhatsApp

Dans les six fichiers `.html`, remplacez `VOTRE-NOM` par votre identifiant GitHub
(crayon « Edit » sur GitHub, ou « Rechercher et remplacer » dans un éditeur).
Sans cela, aucune image n'apparaît quand le lien est partagé.

Si le dépôt porte un autre nom, remplacez aussi `nos-choix-de-vie` dans les adresses
et dans la ligne `<base href="/nos-choix-de-vie/">` de `404.html`.

## 4. Tester

Sur votre téléphone : passez une commande d'essai et vérifiez que WhatsApp ouvre **votre**
conversation avec le message complet. Refaites l'essai depuis un lien ouvert dans Instagram et TikTok.

## Modifier les contenus

- **Textes** : directement dans les fichiers `.html`.
- **Extrait** : dans `extrait.html`, chaque bloc `<section class="passage">` est une page de la liseuse.
  Le compteur s'adapte seul. Le début de l'extrait est aussi repris sur `index.html`.
- **Photo / couverture** : remplacez les fichiers de `assets/img/` en gardant les mêmes noms.
  `partage.jpg` (1200 × 630) est l'image affichée lors d'un partage.
- **Prix** : `js/config.js`, puis les mentions écrites « 4 000 FCFA » dans les balises `description`.

## Limites du système de commande

- **Rien n'est enregistré.** Le site prépare un message ; la commande n'existe que si le client
  appuie sur « Envoyer » dans WhatsApp. Le site ne peut pas savoir s'il l'a fait.
- Pas de paiement en ligne, pas de gestion de stock, pas de liste automatique des commandes :
  tenez un tableau à partir des messages reçus.
- Le client peut modifier le message avant l'envoi : **vérifiez le montant** (quantité × prix).
- La restriction à Abidjan repose sur la liste des communes ; elle ne géolocalise personne.
- Les navigateurs intégrés d'Instagram ou TikTok bloquent parfois l'ouverture de WhatsApp.
  Le bouton « Copier le message » sert de secours : le client le colle dans une conversation avec vous.
  Affichez donc aussi votre numéro sur vos publications.
- Votre numéro est visible par toute personne qui consulte le code : un numéro professionnel est conseillé.
- L'extrait publié peut être copié. Seules les pages que vous acceptez d'offrir doivent y figurer.

Polices Literata et Noto Serif Display sous licence libre SIL OFL (voir `assets/fonts/`).
