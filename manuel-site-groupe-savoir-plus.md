# Manuel de développement — Site web Groupe Savoir Plus

**Pour qui :** débutant en développement web
**Type de projet :** site statique (HTML / CSS / JavaScript)
**Éditeur :** Visual Studio Code
**Hébergeur prévu :** Netlify
**Paiement :** KkiaPay (à intégrer en fin de parcours)

---

## Comment utiliser ce manuel

Ce manuel est **progressif** : chaque chapitre s'appuie sur le précédent. Ne saute pas d'étape, même si une partie te semble évidente.

Trois conventions à connaître :

| Symbole | Signification |
|---|---|
| 🎯 | Objectif du chapitre — ce que tu sauras faire à la fin |
| ⚠️ | Erreur fréquente — lis attentivement, ça t'évitera de perdre du temps |
| ✅ | Check-list — coche mentalement avant de passer à la suite |

Les blocs comme celui-ci sont des **commandes à taper dans le terminal** :

```
une-commande-à-copier
```

Tu peux les copier-coller telles quelles, sauf indication contraire.

---

## Vue d'ensemble du parcours

Voici le chemin complet, du dossier sur ton ordinateur jusqu'au site visité par de vraies personnes :

```
   ┌─────────────────────────────────────────────────┐
   │  PHASE 1 — COMPRENDRE                           │
   │  Ch. 1  Structure du projet                     │
   │  Ch. 2  Rôle de chaque fichier                  │
   └─────────────────────────────────────────────────┘
                        ↓
   ┌─────────────────────────────────────────────────┐
   │  PHASE 2 — TRAVAILLER EN LOCAL                  │
   │  Ch. 3  Installer l'environnement               │
   │  Ch. 4  Lancer l'aperçu en direct               │
   │  Ch. 5  Modifier textes, images, couleurs       │
   └─────────────────────────────────────────────────┘
                        ↓
   ┌─────────────────────────────────────────────────┐
   │  PHASE 3 — SÉCURISER SON TRAVAIL                │
   │  Ch. 6  Git : le filet de sécurité              │
   │  Ch. 7  Compléter les pages avec Claude Code    │
   └─────────────────────────────────────────────────┘
                        ↓
   ┌─────────────────────────────────────────────────┐
   │  PHASE 4 — PUBLIER                              │
   │  Ch. 8  Tester avant publication                │
   │  Ch. 9  Déployer sur Netlify                    │
   └─────────────────────────────────────────────────┘
                        ↓
   ┌─────────────────────────────────────────────────┐
   │  PHASE 5 — ENRICHIR                             │
   │  Ch. 10 Intégrer KkiaPay (paiement)             │
   │  Ch. 11 Optimiser (SEO, vitesse, mobile)        │
   │  Ch. 12 Vérifications finales & maintenance     │
   └─────────────────────────────────────────────────┘
```

**Durée réaliste pour un débutant :** compte 2 à 3 jours de travail réparti, pas 2 heures. C'est normal.

---

# PHASE 1 — COMPRENDRE

## Chapitre 1 — La structure de ton projet

🎯 **Objectif :** savoir où se trouve quoi, et ne plus avoir peur d'ouvrir un dossier.

### 1.1 Ouvrir le projet correctement

Dans VS Code : menu **Fichier → Ouvrir le dossier** (et non « Ouvrir un fichier »), puis sélectionne le dossier **racine** de ton site.

⚠️ **Erreur fréquente n°1 :** ouvrir un seul fichier au lieu du dossier. Résultat : les extensions comme Live Server ne fonctionnent pas correctement et les liens entre pages cassent. Ouvre **toujours le dossier entier**.

Tu sais que c'est bon si, dans la barre latérale gauche (l'**Explorateur**, icône en haut à gauche), tu vois l'arborescence de tous tes fichiers.

### 1.2 À quoi ressemble un site statique

Ton projet devrait ressembler à peu près à ceci :

```
mon-site/
│
├── index.html          ← LA PAGE D'ACCUEIL (nom obligatoire)
├── about.html          ← une autre page (nom libre)
├── don.html            ← ta page "Faire un don"
│
├── css/
│   └── style.css       ← toutes les couleurs, tailles, mises en page
│
├── js/
│   └── script.js       ← les comportements (menus, animations, paiement)
│
├── images/             ← toutes tes photos et logos
│   ├── logo.png
│   ├── equipe.jpg
│   └── ...
│
└── README.md           ← notes sur le projet (facultatif)
```

Les noms peuvent varier (`assets/` au lieu de `images/`, `styles/` au lieu de `css/`). Ce qui compte, c'est la **logique** : un fichier par page, un dossier par type de ressource.

⚠️ **Le fichier `index.html` est spécial.** C'est le seul dont le nom est imposé : les hébergeurs comme Netlify cherchent automatiquement ce fichier pour afficher la page d'accueil. Ne le renomme jamais.

### 1.3 Explorer ton propre projet

Prends 5 minutes maintenant pour faire ça :

1. Dans l'Explorateur de VS Code, clique sur chaque dossier pour le déplier.
2. Note sur un papier la liste de tes pages `.html`.
3. Repère où sont tes images.

Cette carte mentale te fera gagner des heures plus tard.

✅ **Check-list chapitre 1**
- [ ] Le projet est ouvert en tant que **dossier** dans VS Code
- [ ] J'ai identifié mon fichier `index.html`
- [ ] Je sais dans quel dossier sont mes images
- [ ] J'ai la liste de mes pages HTML

---

## Chapitre 2 — À quoi sert chaque type de fichier

🎯 **Objectif :** comprendre la différence entre HTML, CSS et JavaScript — et savoir lequel modifier selon ce que tu veux changer.

### 2.1 L'analogie de la maison

C'est l'image la plus simple pour retenir :

```
  ┌──────────────────────────────────────────────┐
  │  HTML  =  LA STRUCTURE                       │
  │  Les murs, les portes, les fenêtres.         │
  │  → Le CONTENU : textes, images, boutons      │
  └──────────────────────────────────────────────┘

  ┌──────────────────────────────────────────────┐
  │  CSS   =  LA DÉCORATION                      │
  │  La peinture, le carrelage, les meubles.     │
  │  → L'APPARENCE : couleurs, tailles, espaces  │
  └──────────────────────────────────────────────┘

  ┌──────────────────────────────────────────────┐
  │  JS    =  L'ÉLECTRICITÉ                      │
  │  Les interrupteurs, la sonnette.             │
  │  → LES ACTIONS : ce qui bouge, ce qui réagit │
  └──────────────────────────────────────────────┘
```

**La règle pratique à retenir :**

| Je veux changer... | J'ouvre... |
|---|---|
| Un texte, un titre, un paragraphe | le fichier `.html` de la page concernée |
| Une image | le `.html` (pour changer laquelle) ou le dossier `images/` |
| Une couleur, une taille, un espacement | le fichier `.css` |
| Un lien vers une autre page | le `.html` |
| Un comportement (menu qui s'ouvre, bouton de paiement) | le fichier `.js` |

### 2.2 Lire du HTML sans paniquer

Le HTML fonctionne par **balises**, qui vont presque toujours par paire : une ouvrante, une fermante.

```html
<h1>Groupe Savoir Plus</h1>
 ↑                      ↑
 ouvrante          fermante (avec un /)
```

Tout ce qui est **entre** les deux balises, c'est le contenu que tu peux modifier librement.

Les balises que tu rencontreras le plus :

| Balise | Rôle | Exemple |
|---|---|---|
| `<h1>` à `<h6>` | Titres, du plus gros au plus petit | `<h1>Nos services</h1>` |
| `<p>` | Un paragraphe de texte | `<p>Notre ONG accompagne...</p>` |
| `<a>` | Un lien | `<a href="don.html">Faire un don</a>` |
| `<img>` | Une image | `<img src="images/equipe.jpg" alt="Notre équipe">` |
| `<div>` | Une boîte qui regroupe des éléments | `<div class="carte">...</div>` |
| `<button>` | Un bouton cliquable | `<button>Envoyer</button>` |

⚠️ **Erreur fréquente n°2 :** supprimer une balise fermante par accident. Si ta page s'affiche « en vrac » après une modification, c'est souvent ça. Vérifie que chaque `<balise>` a bien sa `</balise>`.

### 2.3 Le lien entre HTML et CSS : les classes

C'est LE concept qui débloque tout. Dans le HTML, tu verras souvent :

```html
<div class="carte-don">...</div>
```

Ce `class="carte-don"` est une **étiquette**. Dans le fichier CSS, on retrouve cette étiquette précédée d'un point :

```css
.carte-don {
  background-color: #1a2b5f;
  border-radius: 12px;
  padding: 20px;
}
```

Traduction en français : « tous les éléments étiquetés `carte-don` auront un fond bleu marine, des coins arrondis de 12 pixels, et 20 pixels d'espace intérieur ».

**Donc :** pour changer l'apparence d'un élément, tu repères sa `class` dans le HTML, puis tu cherches cette même classe dans le CSS.

### 2.4 Décoder les couleurs

Les couleurs s'écrivent souvent en **hexadécimal** : un `#` suivi de 6 caractères.

```
#1a2b5f   →  bleu marine (ta couleur principale)
#e0a83c   →  doré / jaune (ta couleur d'accent)
#ffffff   →  blanc
#000000   →  noir
```

Tu n'as pas besoin de comprendre le calcul. Astuce : dans VS Code, un petit carré de couleur apparaît à gauche de chaque code — **clique dessus**, un sélecteur de couleur s'ouvre et tu choisis visuellement.

✅ **Check-list chapitre 2**
- [ ] Je sais que HTML = contenu, CSS = apparence, JS = actions
- [ ] Je sais reconnaître une balise ouvrante et fermante
- [ ] Je comprends le lien entre `class="x"` en HTML et `.x` en CSS
- [ ] Je sais qu'un clic sur le carré de couleur ouvre un sélecteur

---

# PHASE 2 — TRAVAILLER EN LOCAL

## Chapitre 3 — Installer et configurer l'environnement

🎯 **Objectif :** avoir un VS Code confortable, qui t'aide au lieu de te laisser seul face au code.

### 3.1 Vérifier que Node.js et Git sont bien là

Tu m'as dit les avoir installés — vérifions-le, ça prend 10 secondes.

Ouvre le terminal dans VS Code : menu **Terminal → Nouveau terminal** (ou raccourci `Ctrl + ù`).

Tape :

```
node --version
```

**Ce que ça fait :** demande à Node.js de dire quelle version il est.
**Réponse attendue :** quelque chose comme `v20.11.0`.

Puis :

```
git --version
```

**Réponse attendue :** quelque chose comme `git version 2.43.0`.

⚠️ **Si tu obtiens une erreur du type `n'est pas reconnu`** : le programme est installé mais Windows ne le trouve pas. Solution la plus simple : **redémarre VS Code complètement** (ferme-le, rouvre-le). Dans 90 % des cas, ça règle le problème. Sinon, réinstalle depuis `nodejs.org` et `git-scm.com` en laissant les options par défaut.

### 3.2 Les 4 extensions à installer

Dans VS Code, clique sur l'icône **Extensions** dans la barre latérale gauche (ou `Ctrl + Shift + X`). Cherche et installe :

| Extension | Auteur | À quoi ça sert |
|---|---|---|
| **Live Server** | Ritwick Dey | Aperçu du site en direct — **indispensable** |
| **Prettier** | Prettier | Remet ton code en forme proprement, automatiquement |
| **Auto Rename Tag** | Jun Han | Si tu renommes `<div>`, ça renomme `</div>` tout seul |
| **French Language Pack** | Microsoft | Met VS Code en français (facultatif mais confortable) |

Pour chacune : tape le nom, clique sur le résultat, puis sur le bouton bleu **Install**.

### 3.3 Réglage confort : la sauvegarde automatique

Ça t'évitera l'erreur la plus frustrante du débutant (« je modifie mais rien ne change… » — parce que le fichier n'était pas sauvegardé).

Menu **Fichier → Enregistrement automatique** (Auto Save). Coche-le.

⚠️ **Contrepartie à connaître :** avec la sauvegarde automatique, tes erreurs sont aussi sauvegardées immédiatement. C'est justement pour ça que le chapitre 6 (Git) est important.

### 3.4 Réglage confort : le formatage automatique

1. `Ctrl + Shift + P` → tape « Preferences: Open Settings (UI) » → Entrée
2. Dans la barre de recherche des paramètres, tape « format on save »
3. Coche **Editor: Format On Save**

Résultat : à chaque sauvegarde, ton code est réindenté proprement. Un code bien indenté est un code où tu repères tes erreurs.

✅ **Check-list chapitre 3**
- [ ] `node --version` et `git --version` répondent correctement
- [ ] Live Server est installé
- [ ] Prettier est installé
- [ ] La sauvegarde automatique est activée
- [ ] Le formatage à la sauvegarde est activé

---

## Chapitre 4 — Lancer le projet et voir le rendu en direct

🎯 **Objectif :** voir ton site dans le navigateur, et le voir se mettre à jour tout seul quand tu modifies le code.

### 4.1 Démarrer Live Server

1. Dans l'Explorateur, **clic droit sur `index.html`**
2. Choisis **« Open with Live Server »**
3. Ton navigateur s'ouvre automatiquement sur une adresse du type :
   ```
   http://127.0.0.1:5500/index.html
   ```

Décryptage de cette adresse, pour ne pas être perdu :

| Morceau | Signification |
|---|---|
| `127.0.0.1` ou `localhost` | « mon propre ordinateur » |
| `5500` | le numéro de la porte utilisée (le *port*) |
| `index.html` | la page affichée |

**Point important :** cette adresse n'existe que sur ton ordinateur. Personne d'autre au monde ne peut la voir. Ce n'est pas encore « en ligne » — c'est un brouillon privé.

### 4.2 La boucle de travail

C'est le cœur de ton quotidien de développeur :

```
   ┌──────────────────┐
   │  1. Je modifie   │
   │     le code      │
   └────────┬─────────┘
            ↓
   ┌──────────────────┐
   │  2. Ctrl + S     │
   │     (sauvegarde) │
   └────────┬─────────┘
            ↓
   ┌──────────────────┐
   │  3. Le navigateur│
   │     se rafraîchit│
   │     TOUT SEUL    │
   └────────┬─────────┘
            ↓
   ┌──────────────────┐
   │  4. Je regarde   │
   │     le résultat  │
   └────────┬─────────┘
            │
            └──→ retour en 1
```

### 4.3 Organiser ton écran

Le confort de travail change complètement ta vitesse d'apprentissage :

```
 ┌───────────────────────┬───────────────────────┐
 │                       │                       │
 │      VS CODE          │      NAVIGATEUR       │
 │      (le code)        │      (le rendu)       │
 │                       │                       │
 │   <h1>Titre</h1>      │      Titre            │
 │                       │                       │
 └───────────────────────┴───────────────────────┘
```

Sous Windows : sélectionne la fenêtre VS Code et fais **`Touche Windows + flèche gauche`**, puis le navigateur et **`Touche Windows + flèche droite`**.

### 4.4 Arrêter Live Server

En bas à droite de VS Code, tu verras **« Port : 5500 »**. Clique dessus pour arrêter le serveur. Ou ferme simplement VS Code.

### 4.5 Dépannage Live Server

| Problème | Cause probable | Solution |
|---|---|---|
| Rien ne s'ouvre | Tu as ouvert un fichier, pas le dossier | Fichier → Ouvrir le dossier |
| La page est blanche | Mauvais fichier ouvert | Clic droit sur `index.html` précisément |
| Les images ne s'affichent pas | Chemin d'accès erroné | Voir chapitre 5.2 |
| Ça ne se rafraîchit plus | Live Server planté | Clique sur « Port : 5500 » puis relance |
| Le style a disparu | Le lien vers le CSS est cassé | Vérifie la ligne `<link rel="stylesheet" href="...">` |

✅ **Check-list chapitre 4**
- [ ] Mon site s'affiche dans le navigateur via Live Server
- [ ] Quand je modifie un texte et je sauvegarde, le navigateur se met à jour
- [ ] VS Code et le navigateur sont côte à côte sur mon écran
- [ ] Je sais que `localhost` = visible uniquement par moi

---

## Chapitre 5 — Modifier contenus, images, couleurs et pages

🎯 **Objectif :** être autonome pour changer n'importe quel élément visible de ton site.

### 5.1 Modifier un texte

C'est le plus simple. Deux méthodes :

**Méthode A — la recherche (recommandée) :**
1. `Ctrl + Shift + F` (recherche dans tout le projet)
2. Tape le texte que tu vois sur ton site, par exemple `Nos publications récentes`
3. VS Code te montre le fichier et la ligne exacte
4. Clique sur le résultat, modifie le texte entre les balises, `Ctrl + S`

**Méthode B — l'inspection :**
1. Dans le navigateur, clic droit sur le texte → **Inspecter**
2. Le code correspondant s'affiche en surbrillance
3. Tu repères le nom de la balise et de la classe, puis tu la retrouves dans VS Code

💡 La méthode A est plus rapide au début. La méthode B est celle des professionnels — apprends-la progressivement.

### 5.2 Remplacer une image

Une image en HTML s'écrit :

```html
<img src="images/ancienne-photo.jpg" alt="Description de l'image">
```

Trois éléments à comprendre :

- `src` = **où** se trouve l'image (le chemin)
- `alt` = **description** pour les personnes malvoyantes et pour Google — à remplir sérieusement
- `images/` = le dossier

**Procédure complète :**

1. Copie ta nouvelle image dans le dossier `images/` de ton projet
2. Nomme-la **sans espaces ni accents** : `atelier-formation-2026.jpg` et non `Atelier Formation été.jpg`
3. Dans le HTML, remplace le nom dans `src`
4. Mets à jour le `alt` pour décrire la nouvelle image
5. `Ctrl + S`

⚠️ **Erreur fréquente n°3 — les chemins d'accès.** Si ton image ne s'affiche pas :

| Écriture | Signification |
|---|---|
| `images/photo.jpg` | dossier `images` situé **à côté** du fichier HTML |
| `../images/photo.jpg` | remonte d'un dossier, puis va dans `images` |
| `/images/photo.jpg` | part de la racine du site |

Et attention : sur le web, **la casse compte**. `Photo.JPG` n'est pas `photo.jpg`. Ça marche parfois sur Windows en local et casse une fois en ligne — piège classique.

⚠️ **Poids des images.** Une photo d'appareil ou de téléphone pèse souvent 4 à 8 Mo. C'est énorme pour un site : la page mettra 10 secondes à charger sur une connexion mobile. **Avant d'ajouter une image, compresse-la** sur `squoosh.app` ou `tinypng.com` (gratuits). Vise moins de 300 Ko par image.

### 5.3 Changer une couleur

1. Repère l'élément dans le navigateur → clic droit → **Inspecter**
2. Note sa `class` (par exemple `bouton-don`)
3. Dans VS Code : `Ctrl + Shift + F`, cherche `.bouton-don`
4. Modifie la valeur :
   ```css
   .bouton-don {
     background-color: #e0a83c;
   }
   ```
   (clique sur le petit carré de couleur pour ouvrir le sélecteur visuel)

💡 **Bonne pratique :** beaucoup de projets définissent leurs couleurs **une seule fois** en haut du CSS, sous forme de variables :

```css
:root {
  --couleur-principale: #1a2b5f;
  --couleur-accent: #e0a83c;
}
```

Si tu vois ça dans ton fichier, modifie **là** : la couleur changera partout sur le site d'un coup. C'est beaucoup plus propre que de la modifier à 40 endroits.

### 5.4 Comprendre les liens entre pages

```html
<a href="don.html">Faire un don</a>
```

- `href` = la page de destination
- Le texte entre les balises = ce que le visiteur lit

Pour un lien externe (LinkedIn, par exemple) :

```html
<a href="https://www.linkedin.com/company/..." target="_blank" rel="noopener">
  Suivre sur LinkedIn
</a>
```

`target="_blank"` ouvre dans un nouvel onglet — recommandé pour les liens externes, pour ne pas faire quitter ton site.

### 5.5 Ajouter une nouvelle page

La méthode la plus sûre pour un débutant : **partir d'une page existante**.

1. Clic droit sur une page proche de ce que tu veux → **Copier**, puis **Coller**
2. Renomme la copie (ex. `contact.html`) — sans espaces ni accents
3. Ouvre-la et modifie le contenu de la partie centrale
4. **Important :** ajoute le lien vers cette nouvelle page dans le menu de **toutes** les autres pages

⚠️ **Erreur fréquente n°4 :** créer la page mais oublier de l'ajouter au menu. Résultat : la page existe mais personne ne peut la trouver.

✅ **Check-list chapitre 5**
- [ ] J'ai modifié un texte et vu le changement dans le navigateur
- [ ] J'ai remplacé une image, avec un nom sans espace ni accent
- [ ] J'ai compressé mes images avant de les ajouter
- [ ] J'ai rempli les attributs `alt` de mes images
- [ ] J'ai modifié une couleur
- [ ] Toutes mes pages sont accessibles depuis le menu

---

# PHASE 3 — SÉCURISER SON TRAVAIL

## Chapitre 6 — Git : ton filet de sécurité

🎯 **Objectif :** ne plus jamais perdre ton travail, et pouvoir revenir en arrière quand une modification casse tout.

### 6.1 Pourquoi Git est indispensable pour toi

Imagine : tu passes 3 heures à modifier ton site, puis une manipulation casse la mise en page. Sans Git, tu es bloqué. Avec Git, une commande et tu retrouves l'état d'avant.

L'image la plus juste : **Git, ce sont des points de sauvegarde dans un jeu vidéo.**

```
  Début  ──●──────●──────●──────● ← où tu en es
           │      │      │
           │      │      └── "ajout page contact"
           │      └───────── "nouvelles images équipe"
           └──────────────── "import du projet"

  Tu peux revenir à n'importe quel point ●
```

C'est **encore plus important pour toi** parce que tu vas faire travailler Claude Code sur ton projet (chapitre 7). Si le résultat ne te plaît pas, Git te permet d'annuler d'un coup.

### 6.2 Configurer Git (une seule fois dans ta vie)

Dans le terminal VS Code :

```
git config --global user.name "Ton Nom"
```

```
git config --global user.email "ton.email@exemple.com"
```

**Ce que ça fait :** Git signe chaque sauvegarde avec ton nom. Utilise le même email que celui de ton futur compte GitHub.

### 6.3 Initialiser Git sur ton projet

Assure-toi d'être dans le dossier du projet, puis :

```
git init
```
**Ce que ça fait :** crée un dossier caché `.git` qui va mémoriser tout l'historique. À faire **une seule fois** par projet.

```
git add .
```
**Ce que ça fait :** prépare **tous** les fichiers modifiés pour la sauvegarde. Le point signifie « tout ».

```
git commit -m "Import initial du site depuis Claude Design"
```
**Ce que ça fait :** crée le point de sauvegarde. Le texte entre guillemets est ton étiquette — écris-la clairement, elle t'aidera à t'y retrouver.

### 6.4 Ton rituel quotidien

À chaque fois que tu termines quelque chose qui marche :

```
git add .
git commit -m "Description de ce que j'ai fait"
```

**Bonnes étiquettes de commit :**
- `"Ajout de la page contact"`
- `"Remplacement des photos de l'accueil"`
- `"Correction du menu sur mobile"`

**Mauvaises étiquettes :**
- `"modif"`, `"test"`, `"aaa"` — dans deux semaines, tu ne sauras plus ce que c'était

💡 **Règle simple :** un commit **à chaque fois que ton site fonctionne**. Jamais au milieu d'une modification en cours.

### 6.5 Les commandes de secours

Voir où tu en es :
```
git status
```

Voir l'historique de tes sauvegardes :
```
git log --oneline
```

**Annuler tes modifications non sauvegardées** (retour au dernier commit) :
```
git restore .
```
⚠️ Attention : cette commande **efface** définitivement les modifications faites depuis le dernier commit. Ne l'utilise que si tu es sûr de vouloir tout annuler.

### 6.6 Créer le fichier `.gitignore`

Certains fichiers ne doivent jamais être sauvegardés dans Git (fichiers système, mots de passe…).

Crée un fichier nommé exactement `.gitignore` à la racine (avec le point au début), et mets-y :

```
.DS_Store
Thumbs.db
node_modules/
.env
*.log
```

⚠️ **Le plus important : `.env`.** C'est le fichier où on met les clés secrètes. Il ne doit **jamais** partir sur GitHub. Retiens ce nom, il reviendra au chapitre 10.

### 6.7 Envoyer ton projet sur GitHub

GitHub, c'est le « coffre-fort en ligne » de ton code. Deux avantages : ton travail est sauvegardé même si ton ordinateur meurt, et **Netlify pourra publier ton site automatiquement**.

1. Crée un compte gratuit sur `github.com`
2. Clique sur **New repository** (nouveau dépôt)
3. Nom : `site-groupe-savoir-plus`, laisse en **Public** ou **Private** au choix
4. **Ne coche rien** (pas de README, pas de .gitignore — tu les as déjà)
5. GitHub t'affiche des commandes. Copie celles de la section « …or push an existing repository » :

```
git remote add origin https://github.com/TON-COMPTE/site-groupe-savoir-plus.git
git branch -M main
git push -u origin main
```

**Ce que ça fait :** relie ton dossier local au dépôt GitHub, puis y envoie tout ton code.

Ensuite, à chaque nouvelle modification, il suffira de :

```
git add .
git commit -m "Ma modification"
git push
```

✅ **Check-list chapitre 6**
- [ ] `git config` fait avec mon nom et mon email
- [ ] `git init` puis premier `git commit` réalisés
- [ ] Le fichier `.gitignore` existe et contient `.env`
- [ ] Mon code est visible sur GitHub
- [ ] Je connais le trio `git add .` / `git commit -m "..."` / `git push`

---

## Chapitre 7 — Compléter les autres pages avec Claude Code

🎯 **Objectif :** utiliser l'IA pour remplir les pages restantes, sans perdre le contrôle de ton site.

### 7.1 Le bon moment — c'est maintenant

Tu avais raison dans ton intuition : ce prompt s'utilise **après** l'import dans VS Code, et **après** avoir mis Git en place. Ordre exact :

```
  Import VS Code  →  Git configuré  →  Commit de sauvegarde  →  Claude Code
                                              ↑
                                    Ton point de retour si
                                    le résultat ne te plaît pas
```

**Avant de lancer Claude Code, fais impérativement :**

```
git add .
git commit -m "Sauvegarde avant génération des pages par Claude Code"
```

### 7.2 Le prompt à utiliser

```
Contexte : site statique HTML/CSS/JS pour « Groupe Savoir Plus », 
une ONG béninoise au service du savoir, de la jeunesse et du 
développement durable. La page d'accueil (index.html) est terminée : 
elle contient de vraies images et des textes validés dans les sections 
« Nos activités », « Nos services », « Actualité » et « Nos publications 
récentes ». Les autres pages sont encore vides ou incomplètes.

Objectif : compléter les autres pages en cohérence avec l'accueil.

Consignes :
1. Lis d'abord index.html pour repérer les images utilisées, la structure 
   HTML, les classes CSS et le ton éditorial.
2. Réutilise EXACTEMENT les mêmes fichiers d'images que l'accueil (mêmes 
   chemins). Ne télécharge et ne génère aucune nouvelle image.
3. Réutilise les mêmes classes CSS et les mêmes composants que l'accueil 
   pour garder une cohérence visuelle parfaite. N'invente pas de nouveaux 
   styles sauf nécessité, et dans ce cas ajoute-les à la fin du fichier CSS 
   existant.
4. Pour chaque page, propose un texte original en français, adapté au rôle 
   spécifique de la page — pas un copier-coller de l'accueil — dans le même 
   ton professionnel.
5. Ne modifie pas index.html.
6. Traite les pages UNE PAR UNE : montre-moi le texte proposé pour une page, 
   attends ma validation, puis passe à la suivante.

Pages à compléter :
- [nom-du-fichier.html] : [rôle de la page]
- [nom-du-fichier.html] : [rôle de la page]
```

⚠️ **Remplis la dernière section** avec tes vraies pages. Plus tu précises le rôle de chaque page, plus les textes seront justes. Exemple : `apropos.html : présenter l'histoire de l'ONG, sa mission et son équipe`.

### 7.3 Les règles d'or quand tu fais travailler l'IA sur ton code

| Règle | Pourquoi |
|---|---|
| Commit **avant** chaque grosse demande | Pour pouvoir annuler |
| Une tâche à la fois | Plus facile à vérifier et à corriger |
| Vérifier dans le navigateur après chaque étape | Repérer un problème tout de suite |
| Lire les textes proposés | L'IA peut inventer des faits sur ton ONG |
| Commit **après** validation | Verrouiller ce qui marche |

⚠️ **Erreur fréquente n°5 :** accepter tout d'un coup sans regarder. L'IA peut inventer des chiffres, des dates ou des réalisations que ton ONG n'a jamais faites. **Tu es responsable de ce qui est publié sur ton site** — relis tout.

### 7.4 Si le résultat ne te plaît pas

```
git restore .
```
Retour à l'état du dernier commit, comme si rien ne s'était passé.

✅ **Check-list chapitre 7**
- [ ] J'ai fait un commit avant de lancer Claude Code
- [ ] J'ai rempli la liste des pages avec leur rôle
- [ ] J'ai relu chaque texte proposé et corrigé les inexactitudes
- [ ] J'ai vérifié chaque page dans le navigateur
- [ ] J'ai fait un commit après validation

---

# PHASE 4 — PUBLIER

## Chapitre 8 — Tester avant de publier

🎯 **Objectif :** repérer les problèmes **avant** que le public les voie.

### 8.1 Le test du téléphone (le plus important)

Au Bénin comme ailleurs, la majorité de tes visiteurs viendront sur **mobile**. Un site magnifique sur ordinateur mais cassé sur téléphone, c'est un site raté.

Dans ton navigateur :
1. `F12` pour ouvrir les outils de développement
2. Clique sur l'icône **téléphone/tablette** en haut de ce panneau (ou `Ctrl + Shift + M`)
3. En haut, choisis un modèle : iPhone SE, Samsung Galaxy…

Ce que tu vérifies :
- Le texte est-il lisible sans zoomer ?
- Les boutons sont-ils assez gros pour un doigt ?
- Le menu s'ouvre-t-il correctement ?
- Y a-t-il un **défilement horizontal** ? (c'est un défaut à corriger)
- Les images débordent-elles ?

### 8.2 Le test des liens

Clique sur **chaque** lien de **chaque** page. Oui, tous. Tu cherches :
- Les liens qui ne mènent nulle part
- Les liens qui affichent « 404 » (page introuvable)
- Les liens externes qui ne s'ouvrent pas dans un nouvel onglet

### 8.3 La console : ton détecteur d'erreurs

`F12` → onglet **Console**.

| Couleur | Signification | Action |
|---|---|---|
| Rouge | Erreur réelle | À corriger |
| Jaune | Avertissement | Souvent ignorable |
| Rien | Tout va bien | Parfait |

Si tu vois une ligne rouge et que tu ne comprends pas : copie-la et donne-la à Claude Code avec le prompt de dépannage (voir annexe).

### 8.4 Check-list complète avant publication

**Contenu**
- [ ] Aucun texte du type « Lorem ipsum » ou « à compléter » ne subsiste
- [ ] Aucune donnée inventée (chiffres, dates, témoignages fictifs)
- [ ] Les coordonnées de l'ONG sont exactes (téléphone, email, adresse)
- [ ] L'orthographe est vérifiée

**Technique**
- [ ] Toutes les pages s'affichent correctement
- [ ] Tous les liens fonctionnent
- [ ] Toutes les images s'affichent
- [ ] Aucune erreur rouge dans la console
- [ ] Le site est lisible sur téléphone

**Images**
- [ ] Toutes compressées (moins de 300 Ko chacune)
- [ ] Toutes ont un attribut `alt` descriptif
- [ ] Aucun nom de fichier avec espace ou accent

**Git**
- [ ] Tout est commité
- [ ] Tout est poussé sur GitHub (`git push`)

---

## Chapitre 9 — Déployer sur Netlify

🎯 **Objectif :** rendre ton site accessible au monde entier, gratuitement.

### 9.1 Les deux méthodes

| | Glisser-déposer | Connexion GitHub |
|---|---|---|
| Difficulté | Très facile | Facile |
| Mise à jour | Re-glisser le dossier à chaque fois | Automatique avec `git push` |
| Recommandé pour | Un test rapide | **Ton cas** |

Je te conseille fortement la **méthode GitHub** : une fois configurée, publier une mise à jour se résume à `git push`. Plus jamais de manipulation manuelle.

### 9.2 Méthode recommandée — connexion GitHub

1. Va sur `netlify.com` et crée un compte (choisis « Sign up with GitHub », c'est plus simple)
2. Clique sur **Add new site → Import an existing project**
3. Choisis **GitHub**, autorise l'accès
4. Sélectionne ton dépôt `site-groupe-savoir-plus`
5. Écran de configuration — **pour un site statique, c'est le point clé** :
   - **Build command** : laisse **vide**
   - **Publish directory** : mets `.` (un simple point) ou laisse vide si ton `index.html` est à la racine
6. Clique sur **Deploy**

Après 30 secondes à 1 minute, ton site est en ligne à une adresse du type :
```
https://nom-aleatoire-123456.netlify.app
```

⚠️ **Erreur fréquente n°6 :** remplir « Build command » avec `npm run build`. Ton site est statique — il n'y a rien à construire. Laisser vide est la bonne réponse.

### 9.3 Changer le nom de l'adresse

L'adresse générée est moche. Pour la personnaliser :

**Site configuration → Change site name** → mets par exemple `groupe-savoir-plus`

Résultat : `https://groupe-savoir-plus.netlify.app`

### 9.4 Utiliser ton propre nom de domaine

Si tu achètes un domaine (`groupesavoirplus.org` par exemple, environ 10-15 €/an chez OVH, Namecheap ou Gandi) :

**Domain management → Add a domain** → suis les instructions de Netlify pour configurer les DNS chez ton fournisseur.

💡 Netlify fournit automatiquement le **HTTPS** (le cadenas de sécurité) gratuitement. C'est indispensable, surtout avec une page de don.

### 9.5 Le cycle de mise à jour, désormais

```
   Je modifie mon code dans VS Code
              ↓
        git add .
        git commit -m "..."
        git push
              ↓
   Netlify détecte le changement
              ↓
   Le site en ligne se met à jour
        (1 à 2 minutes)
```

C'est tout. Plus aucune manipulation manuelle.

### 9.6 Dépannage Netlify

| Problème | Solution |
|---|---|
| Page « Page not found » | Ton `index.html` n'est pas à la racine, ou le Publish directory est mal réglé |
| Le site s'affiche sans style | Chemins CSS incorrects, ou problème de majuscules/minuscules |
| Les images manquent | Casse du nom de fichier (`Photo.JPG` vs `photo.jpg`) — le piège classique |
| Le déploiement échoue | Ouvre l'onglet **Deploys → Deploy log** pour lire l'erreur exacte |

✅ **Check-list chapitre 9**
- [ ] Le site est en ligne et accessible depuis mon téléphone
- [ ] L'adresse est personnalisée
- [ ] Le cadenas HTTPS apparaît dans le navigateur
- [ ] Un `git push` met bien à jour le site en ligne

---

# PHASE 5 — ENRICHIR

## Chapitre 10 — Intégrer KkiaPay (le paiement des dons)

🎯 **Objectif :** permettre de vrais dons par MTN MoMo, Moov Money et carte bancaire.

### 10.1 Pourquoi maintenant et pas avant

Trois raisons :
1. Le paiement nécessite un site **en ligne** avec HTTPS — impossible à tester en local
2. C'est un bloc **isolé** : il s'ajoute sans toucher au reste
3. La validation de ton compte marchand prend du temps — autant que le site soit prêt pendant ce délai

### 10.2 Étape A — Créer le compte KkiaPay

1. Va sur `kkiapay.me` → **S'inscrire**
2. Crée le compte au nom de **Groupe Savoir Plus** (pas à ton nom personnel)
3. Prépare les documents habituellement demandés pour une ONG :
   - Document d'enregistrement de l'ONG (récépissé, statuts)
   - Pièce d'identité du représentant légal
   - Compte de reversement (numéro Mobile Money ou compte bancaire de l'ONG)
4. Le support te contactera souvent par téléphone pour finaliser — réponds-leur

### 10.3 Étape B — Comprendre les deux clés

C'est le point de sécurité le plus important de tout ce manuel.

```
  ┌────────────────────────────────────────────────┐
  │  CLÉ PUBLIQUE                                  │
  │  Visible dans le code du site — c'est NORMAL   │
  │  Rôle : ouvrir la fenêtre de paiement          │
  │  → Peut être donnée à Claude Code              │
  └────────────────────────────────────────────────┘

  ┌────────────────────────────────────────────────┐
  │  CLÉ SECRÈTE / PRIVÉE                          │
  │  Ne doit JAMAIS être dans le code du site      │
  │  Rôle : accès au compte, remboursements        │
  │  → Ne la partage avec PERSONNE, jamais         │
  └────────────────────────────────────────────────┘
```

La clé publique ne permet pas de retirer de l'argent ni d'accéder à ton solde. Sa présence dans le code est le fonctionnement normal — c'est exactement ce que font tous les sites de paiement.

⚠️ **Si tu publies accidentellement ta clé secrète sur GitHub :** va immédiatement dans ton tableau de bord KkiaPay et **régénère les clés**. Ne te contente pas de supprimer le fichier — l'historique Git garde tout.

### 10.4 Étape C — Tester d'abord en mode Sandbox

KkiaPay propose un **mode test** (sandbox) : tu simules des dons sans vrai argent.

Ordre recommandé :
1. Intègre avec la clé **sandbox**
2. Fais 2-3 dons fictifs, vérifie que tout fonctionne
3. Bascule sur la clé **live** (production)
4. Fais **un vrai don de 100 FCFA** depuis ton propre téléphone pour valider

⚠️ **Ne saute pas le test réel final.** C'est le seul moyen de savoir que l'argent arrive vraiment sur ton compte.

### 10.5 Étape D — Le prompt pour Claude Code

```
Sur la page « Faire un don » (fichier don.html) de mon site statique, 
intègre le widget de paiement KkiaPay sur le bouton existant 
« Faire un don maintenant ».

Contexte : site HTML/CSS/JS statique, ONG béninoise Groupe Savoir Plus, 
devise XOF (FCFA), déployé sur Netlify.

Consignes :
1. Consulte d'abord la documentation officielle de KkiaPay pour utiliser 
   la méthode d'intégration à jour (script CDN + widget).
2. Ajoute le script KkiaPay dans le HTML.
3. Au clic sur le bouton « Faire un don maintenant », ouvre la fenêtre 
   de paiement KkiaPay.
4. Paramètres :
   - Clé publique API : [JE COLLERAI MA CLÉ SANDBOX ICI]
   - Montant : récupéré depuis le champ « Montant (FCFA) » du formulaire 
     « Enregistrer votre don »
   - Devise : XOF
   - Nom du bénéficiaire : Groupe Savoir Plus
5. Validation avant paiement : si le champ montant est vide, invalide, ou 
   inférieur à 100, bloque l'ouverture et affiche un message clair sous le 
   champ : « Veuillez indiquer un montant valide (minimum 100 FCFA). »
6. Après un paiement réussi : affiche un message de confirmation visible 
   « Merci pour votre don ! Groupe Savoir Plus vous contactera sous 24h. »
7. Après un échec ou une annulation : affiche « Le paiement n'a pas abouti. 
   Veuillez réessayer. »
8. Respecte le style visuel existant du site (mêmes classes CSS, mêmes 
   couleurs) pour les messages affichés.
9. Ne modifie aucune autre section ni aucune autre page.
10. Explique-moi en français simple ce que fait chaque partie du code ajouté.
```

### 10.6 Étape E — Vérifications après intégration

- [ ] Le bouton ouvre bien la fenêtre KkiaPay
- [ ] Les trois moyens (MTN, Moov, carte) apparaissent
- [ ] Un montant vide affiche bien le message d'erreur
- [ ] Un don sandbox réussi affiche le message de remerciement
- [ ] Un don annulé affiche le message d'échec
- [ ] Un vrai don de 100 FCFA arrive bien sur le compte de l'ONG
- [ ] La clé secrète n'est nulle part dans le code

### 10.7 Point de vigilance : la conformité

Une page de don engage la responsabilité de ton ONG. Pense à ajouter :
- Une mention sur l'usage des fonds
- Les coordonnées de contact de l'ONG
- Une politique de confidentialité (les données du donateur sont collectées)
- Éventuellement les conditions de remboursement

Ces éléments rassurent les donateurs et sont souvent attendus légalement.

---

## Chapitre 11 — Optimiser le site

🎯 **Objectif :** un site rapide, trouvable sur Google, agréable sur mobile et accessible à tous.

### 11.1 Performance : la vitesse

Au Bénin, beaucoup de visiteurs sont en 3G/4G avec un forfait limité. Un site lourd, c'est un visiteur perdu.

**Les 3 actions à fort impact :**

1. **Compresser les images** (déjà vu au chapitre 5) — c'est 80 % du gain
2. **Utiliser le format WebP** : sur `squoosh.app`, exporte en WebP, souvent 30 % plus léger que le JPG
3. **Charger les images plus bas en différé** :
   ```html
   <img src="images/photo.jpg" alt="Description" loading="lazy">
   ```
   `loading="lazy"` = l'image ne se charge que quand le visiteur arrive dessus. À mettre sur toutes les images **sauf** celles visibles immédiatement en haut de page.

**Mesurer :** va sur `pagespeed.web.dev`, colle l'adresse de ton site. Vise plus de 90 sur mobile.

### 11.2 SEO : être trouvé sur Google

Le SEO, c'est ce qui fait qu'on te trouve en cherchant « ONG formation jeunes Bénin ».

**À vérifier dans chaque page HTML, entre `<head>` et `</head>` :**

```html
<title>Groupe Savoir Plus — ONG au service du savoir et de la jeunesse au Bénin</title>
<meta name="description" content="Groupe Savoir Plus accompagne la formation des jeunes, l'appui aux porteurs de projets et la diffusion des savoirs au Bénin.">
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

| Balise | Rôle | Règle |
|---|---|---|
| `<title>` | Le titre bleu dans Google | 50-60 caractères, **différent pour chaque page** |
| `<meta description>` | Le texte gris sous le titre | 150-160 caractères, incitatif |
| `<meta charset>` | Gère les accents | Obligatoire, sinon « é » devient « Ã© » |
| `<meta viewport>` | Adaptation mobile | **Obligatoire**, sans elle le site est illisible sur téléphone |

⚠️ **Erreur fréquente n°7 :** avoir le même `<title>` sur toutes les pages. Chaque page doit avoir le sien.

**Autres bonnes pratiques :**
- Un seul `<h1>` par page, contenant le sujet principal
- Des `alt` descriptifs sur les images (ça compte aussi pour Google Images)
- Des noms de fichiers parlants : `formation-jeunes-cotonou.html` plutôt que `page3.html`

### 11.3 Responsive : l'adaptation mobile

Le principe : le site doit s'adapter à toutes les tailles d'écran.

```
  📱 Téléphone      📱 Tablette         💻 Ordinateur
   (< 600px)        (600-1024px)         (> 1024px)
  ┌────────┐        ┌──────────┐      ┌───────────────┐
  │  Bloc  │        │ Bloc│Bloc│      │Bloc│Bloc│Bloc │
  ├────────┤        ├──────────┤      └───────────────┘
  │  Bloc  │        │ Bloc│Bloc│
  ├────────┤        └──────────┘
  │  Bloc  │
  └────────┘
   empilés          2 colonnes           3 colonnes
```

En CSS, ça se gère avec des **media queries** :

```css
/* Style par défaut : mobile */
.carte { width: 100%; }

/* À partir de 768px de large (tablette et plus) */
@media (min-width: 768px) {
  .carte { width: 50%; }
}

/* À partir de 1024px (ordinateur) */
@media (min-width: 1024px) {
  .carte { width: 33%; }
}
```

Si ton export Claude Design gère déjà le responsive (c'est souvent le cas), tu n'as qu'à vérifier et ajuster.

### 11.4 Accessibilité

Rendre le site utilisable par tous, y compris les personnes handicapées. C'est une exigence éthique — particulièrement cohérente pour une ONG.

**Les 5 vérifications de base :**

- [ ] Chaque image a un `alt` descriptif (ou `alt=""` si purement décorative)
- [ ] Le contraste texte/fond est suffisant (teste sur `webaim.org/resources/contrastchecker`)
- [ ] On peut naviguer au clavier avec la touche `Tab`
- [ ] Les liens ont un texte explicite : « Consulter nos formations » plutôt que « Cliquez ici »
- [ ] La structure des titres est logique : `h1` puis `h2` puis `h3`, sans sauter de niveau

### 11.5 Deux fichiers utiles pour Google

**`robots.txt`** (à la racine) :
```
User-agent: *
Allow: /
Sitemap: https://ton-site.netlify.app/sitemap.xml
```

**`sitemap.xml`** : la liste de tes pages. Tu peux le générer sur `xml-sitemaps.com` puis le déposer à la racine.

Ensuite, inscris ton site sur **Google Search Console** (`search.google.com/search-console`) pour suivre ta visibilité.

✅ **Check-list chapitre 11**
- [ ] Score PageSpeed mobile supérieur à 90
- [ ] Chaque page a un `<title>` et une `<meta description>` uniques
- [ ] La balise viewport est présente sur toutes les pages
- [ ] Le site est testé sur téléphone réel
- [ ] Contrastes et navigation clavier vérifiés

---

## Chapitre 12 — Vérifications finales et maintenance

### 12.1 La grande check-list de mise en ligne

**Avant d'annoncer le site publiquement :**

**Contenu**
- [ ] Aucun texte de remplissage restant
- [ ] Aucune donnée inventée par l'IA
- [ ] Coordonnées exactes (téléphone, email, adresse)
- [ ] Orthographe relue par une deuxième personne

**Fonctionnel**
- [ ] Toutes les pages accessibles depuis le menu
- [ ] Tous les liens testés
- [ ] Formulaires testés
- [ ] Paiement KkiaPay testé avec un vrai don
- [ ] Liens réseaux sociaux corrects

**Technique**
- [ ] HTTPS actif (cadenas)
- [ ] Aucune erreur console
- [ ] Testé sur Chrome, Firefox et sur un vrai téléphone
- [ ] Testé en 4G, pas seulement en WiFi

**Sécurité**
- [ ] Aucune clé secrète dans le code
- [ ] `.gitignore` contient `.env`

### 12.2 Le rythme de maintenance

| Fréquence | À faire |
|---|---|
| **Hebdomadaire** | Ajouter les nouvelles publications LinkedIn dans les cartes |
| **Mensuel** | Vérifier que les liens fonctionnent, consulter les dons reçus |
| **Trimestriel** | Mettre à jour les contenus, ajouter les nouvelles actions de l'ONG |
| **Annuel** | Renouveler le nom de domaine, revoir la structure du site |

### 12.3 Que faire si le site casse en ligne

```
  1. Ne panique pas — le code est sauvegardé dans Git
              ↓
  2. Netlify → Deploys → clique sur un déploiement 
     qui fonctionnait → "Publish deploy"
     (le site revient instantanément à cette version)
              ↓
  3. Corrige tranquillement en local
              ↓
  4. git push quand c'est réparé
```

Cette fonction de retour arrière de Netlify est ton assurance. Elle prend 10 secondes.

---

# ANNEXES

## Annexe A — Bibliothèque de prompts réutilisables

### A1. Corriger une erreur

```
J'ai une erreur sur mon site statique HTML/CSS/JS.

Ce que je vois : [décris le problème visuel]
Ce que j'attendais : [décris le résultat souhaité]
Message d'erreur dans la console : [colle le message rouge]
Fichier concerné : [nom du fichier]

Explique-moi en français simple d'où vient le problème, puis propose la 
correction. Ne modifie que ce qui est nécessaire.
```

### A2. Comprendre un bout de code

```
Explique-moi ligne par ligne, en français simple et pour un débutant, 
ce que fait ce code. Précise ce qui se passerait si je le supprimais.

[colle le code ici]
```

### A3. Ajouter une fonctionnalité

```
Sur mon site statique HTML/CSS/JS, ajoute [décris la fonctionnalité].

Contraintes :
- Réutilise les classes CSS et le style visuel existants
- Ne modifie aucune autre partie du site
- Le résultat doit fonctionner sur mobile
- Explique-moi en français ce que fait chaque partie ajoutée
```

### A4. Rendre une page responsive

```
La page [nom du fichier] de mon site statique s'affiche mal sur téléphone : 
[décris le problème].

Corrige le CSS pour qu'elle s'adapte correctement aux écrans mobiles 
(moins de 600px), tablettes (600-1024px) et ordinateurs (plus de 1024px).
Utilise des media queries. Ne change pas l'apparence sur ordinateur.
```

### A5. Optimiser le SEO d'une page

```
Analyse le fichier [nom].html de mon site (ONG Groupe Savoir Plus, Bénin) 
et propose :
- un <title> optimisé (50-60 caractères)
- une <meta description> (150-160 caractères)
- des améliorations de la structure des titres h1/h2/h3
- des attributs alt manquants sur les images

Explique-moi le pourquoi de chaque proposition.
```

### A6. Préparer le déploiement

```
Vérifie que mon site statique est prêt pour un déploiement sur Netlify :
- chemins de fichiers corrects (attention à la casse majuscules/minuscules)
- liens internes fonctionnels
- absence de clés secrètes dans le code
- présence des balises meta essentielles

Liste-moi les problèmes trouvés par ordre de priorité.
```

---

## Annexe B — Aide-mémoire des commandes

**Git**
| Commande | Effet |
|---|---|
| `git status` | Où j'en suis |
| `git add .` | Préparer tous les changements |
| `git commit -m "message"` | Créer un point de sauvegarde |
| `git push` | Envoyer sur GitHub (et déclencher Netlify) |
| `git log --oneline` | Voir l'historique |
| `git restore .` | Annuler les modifications non sauvegardées |

**Raccourcis VS Code**
| Raccourci | Effet |
|---|---|
| `Ctrl + S` | Sauvegarder |
| `Ctrl + Z` | Annuler la dernière action |
| `Ctrl + Shift + F` | Rechercher dans tout le projet |
| `Ctrl + ù` | Ouvrir/fermer le terminal |
| `Ctrl + Shift + X` | Extensions |
| `Ctrl + /` | Commenter/décommenter une ligne |
| `Ctrl + B` | Afficher/masquer l'explorateur |

**Navigateur**
| Raccourci | Effet |
|---|---|
| `F12` | Outils de développement |
| `Ctrl + Shift + M` | Mode téléphone |
| `Ctrl + Shift + R` | Rechargement forcé (vide le cache) |

---

## Annexe C — Guide de dépannage rapide

| Symptôme | Causes probables | Solutions à essayer dans l'ordre |
|---|---|---|
| Ma modification n'apparaît pas | Non sauvegardé / cache navigateur | `Ctrl+S` → `Ctrl+Shift+R` → relancer Live Server |
| Page blanche | Erreur HTML grave | `F12` → Console → lire l'erreur rouge |
| Le style a disparu | Lien CSS cassé | Vérifier `<link rel="stylesheet" href="...">` |
| Image absente | Chemin ou casse incorrects | Vérifier le nom exact, majuscules comprises |
| Mise en page « en vrac » | Balise fermante manquante | `Ctrl+Z` pour revenir en arrière, ou `git restore .` |
| Ça marche en local mais pas en ligne | Casse des noms de fichiers | Renommer tout en minuscules |
| `git push` refusé | Pas de commit, ou pas connecté | `git status` puis `git add .` et `git commit` |
| Netlify affiche 404 | `index.html` mal placé | Vérifier qu'il est à la racine |

**La règle d'or du dépannage :** quand ça casse, demande-toi **« qu'ai-je changé juste avant ? »**. Dans 95 % des cas, la réponse est là.

---

## Annexe D — Glossaire

| Terme | Traduction simple |
|---|---|
| **Local** | Sur mon ordinateur, visible par moi seul |
| **En production / en ligne** | Sur internet, visible par tous |
| **Déployer** | Publier le site sur internet |
| **Commit** | Point de sauvegarde dans Git |
| **Push** | Envoyer ses sauvegardes sur GitHub |
| **Dépôt (repository)** | Le dossier de projet sur GitHub |
| **Cache** | Version mémorisée par le navigateur |
| **Responsive** | Qui s'adapte à toutes les tailles d'écran |
| **Console** | Fenêtre qui affiche les erreurs techniques |
| **CDN** | Serveur qui distribue des fichiers (scripts, polices) |
| **Sandbox** | Mode test, sans argent réel |
| **HTTPS** | Connexion sécurisée (le cadenas) |
| **DNS** | Système qui relie un nom de domaine à un site |
| **SEO** | Optimisation pour les moteurs de recherche |

---

## Ton plan d'action pour cette semaine

Ne fais pas tout d'un coup. Voici un rythme réaliste :

| Jour | Objectif | Chapitres |
|---|---|---|
| **1** | Comprendre le projet, installer les extensions, voir l'aperçu en direct | 1 à 4 |
| **2** | Modifier des contenus en confiance, mettre Git en place | 5 et 6 |
| **3** | Compléter les pages avec Claude Code, tester | 7 et 8 |
| **4** | Déployer sur Netlify | 9 |
| **5+** | Créer le compte KkiaPay, intégrer le paiement, optimiser | 10 à 12 |

**Le conseil le plus important de tout ce manuel :** avance par petites étapes, et fais un `git commit` à chaque fois que quelque chose fonctionne. C'est ce qui fait la différence entre un débutant qui progresse sereinement et un débutant qui perd son travail.

Bon courage — tu construis quelque chose d'utile.



git init 