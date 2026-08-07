# Journal de commandes — Site Groupe Savoir Plus

**Rôle de ce fichier :** ton carnet de bord. Contrairement à un .do file Stata, 
tu ne relances pas ces commandes en bloc — tu les relis pour comprendre, et tu 
copies-colles celle dont tu as besoin au moment voulu.

**Emplacement du projet :**
```
D:\Claude\JARVIS\projets\groupe-savoir-plus\site
```

---

## 📌 Aide-mémoire rapide (les commandes du quotidien)

Celles que tu utiliseras presque à chaque session de travail :

```powershell
cd D:\Claude\JARVIS\projets\groupe-savoir-plus\site
```
Se placer dans le dossier du site avant toute commande Git.

```powershell
git status
```
Voir l'état actuel : quels fichiers ont changé depuis le dernier commit.

```powershell
git add .
git commit -m "Description de ce que j'ai fait"
git push
```
Le trio de sauvegarde : préparer → sceller → envoyer sur GitHub.

```powershell
git restore .
```
⚠️ Annule tout ce qui n'a pas encore été commité. Retour au dernier point de sauvegarde.

```powershell
git log --oneline
```
Voir l'historique de tous tes commits, en une ligne chacun.

---

## 🗂️ Historique détaillé — session de mise en place de Git

### Étape 1 — Diagnostic d'une erreur d'emplacement

```powershell
dir D:\Claude\JARVIS\projets\groupe-savoir-plus
```
**Pourquoi :** vérifier le contenu d'un dossier avant d'agir dedans. `dir` liste 
fichiers et sous-dossiers avec leur date de modification.

```powershell
dir D:\Claude\JARVIS\projets\groupe-savoir-plus\site
```
**Pourquoi :** creuser dans le sous-dossier `site` pour trouver `index.html` — 
la preuve que c'est la vraie racine du site.

### Étape 2 — Corriger un Git initialisé au mauvais endroit

```powershell
Remove-Item -Recurse -Force D:\Claude\JARVIS\.git
```
**Pourquoi :** un premier `git init` avait été lancé dans JARVIS (dossier parent, 
pas le site). Cette commande supprime uniquement le suivi Git mal placé.
- `-Recurse` = supprimer le dossier ET tout ce qu'il contient
- `-Force` = ne pas demander confirmation
- ⚠️ Ne touche jamais aux fichiers eux-mêmes, seulement au dossier caché `.git`

```powershell
cd D:\Claude\JARVIS\projets\groupe-savoir-plus\site
```
**Pourquoi :** se replacer dans le BON dossier avant de recommencer.

### Étape 3 — Configuration de Git (une seule fois, vaut pour tous les projets)

```powershell
git config --global user.name "Julius AHOGLE"
git config --global user.email "Juliusahogle@gmail.com"
```
**Pourquoi :** Git signe chaque commit avec ce nom/email. `--global` = s'applique 
à tous mes projets sur cet ordinateur, pas seulement celui-ci.

### Étape 4 — Créer le fichier de protection `.gitignore`

```powershell
@"
.DS_Store
Thumbs.db
node_modules/
.env
*.log
_tmp*
"@ | Out-File -FilePath .gitignore -Encoding utf8
```
**Pourquoi :** liste des fichiers que Git doit toujours ignorer. Le plus important : 
`.env`, qui contiendra un jour la clé secrète KkiaPay — elle ne doit JAMAIS être 
envoyée sur GitHub.

### Étape 5 — Initialiser Git et premier commit

```powershell
git init
```
**Pourquoi :** crée le dossier caché `.git` qui va mémoriser tout l'historique. 
Une seule fois par projet.

```powershell
git add .
```
**Pourquoi :** prépare tous les fichiers du dossier pour la sauvegarde. Le `.` 
signifie « tout ce qui est ici ».

```powershell
git commit -m "Import initial du site Groupe Savoir Plus"
```
**Pourquoi :** crée le point de sauvegarde définitif (en local, pas encore en ligne).
- `-m` = *message*, l'étiquette qui décrit le commit

### Étape 6 — Relier à GitHub et envoyer

```powershell
git remote add origin https://github.com/ASF06/Site_Groupe_Savoir_Plus.git
```
**Pourquoi :** enregistre l'adresse du dépôt GitHub sous le surnom `origin` 
(convention universelle). N'envoie encore rien.

```powershell
git remote set-url origin https://github.com/ASF06/Site_Groupe_Savoir_Plus.git
```
**Pourquoi :** si `origin` existait déjà avec une mauvaise adresse, cette 
commande la CORRIGE au lieu d'en créer une deuxième.

```powershell
git remote -v
```
**Pourquoi :** vérifier quelle adresse est enregistrée. `-v` = *verbose*, 
affiche le détail.

```powershell
git branch -M main
```
**Pourquoi :** renomme la branche principale en `main` (le nom attendu par 
GitHub), au lieu de `master` (nom donné par défaut par Git).

```powershell
git push -u origin main
```
**Pourquoi :** envoie réellement le code sur GitHub — la seule étape qui met 
quelque chose en ligne.
- `-u` = mémorise le lien entre branche locale et branche GitHub, pour que 
  `git push` tout court suffise ensuite

✅ **Résultat obtenu :** 31 fichiers envoyés (1,79 Mo), branche `main` créée sur 
GitHub, lien de suivi établi.

---

## 🔧 Commandes de diagnostic (à utiliser en cas de problème)

```powershell
node --version
git --version
```
Vérifier que les outils sont bien installés.

```powershell
git status
```
Voir l'état actuel : fichiers modifiés, prêts, ou non suivis.

```powershell
git log --oneline
```
Voir l'historique complet des commits, une ligne par commit.

```powershell
Get-ChildItem -Path D:\Claude\JARVIS -Filter index.html -Recurse | Select-Object FullName
```
Retrouver un fichier précis dans toute une arborescence de dossiers. 
`-Recurse` = chercher aussi dans les sous-dossiers.

---

## 📝 Comment continuer ce journal toi-même

À chaque nouvelle commande que tu apprends, ajoute une entrée sur ce modèle :

```
### [Date ou contexte]

commande exacte

**Pourquoi :** ce que ça fait, en une ou deux phrases.
```

Garde ce fichier ouvert dans un onglet VS Code pendant que tu travailles — 
c'est ta référence rapide, bien plus fiable que ta mémoire au début.


## Ce que je fais 
### verfier ou se trouve mon site
dir D:\Claude\JARVIS\projets\groupe-savoir-plus\site  
# supprimer l'ancien dépot de git, ce qui a donc supprimer l'historique de git dans le dossier JARVIS
Remove-Item -Recurse -Force D:\Claude\JARVIS\.git
# se placer maintenant dans le bon dossier Site et donc, toute les commandes git concernent donc le dossier sit 
cd D:\Claude\JARVIS\projets\groupe-savoir-plus\site
# configuration de mon identité 
git config --global user.name "Julius AHOGLE"
git config --global user.email "Juliusahogle@gmail.com"
# creation maintenant d'un gitignore, ce qui veut donc dire que l'ensemble de ses fichiers ne sont pas à envoyes sur Github
@"
>> .DS_Store
>> Thumbs.db
>> node_modules/
>> .env
>> *.log
>> _tmp*
>> "@ | Out-File -FilePath .gitignore -Encoding utf8
# création d'un nouveau dépot git et ajout de tout les fichiers du site 
git init
git add  .
# création de mon premier snapshot, un peu comme une photo de sauvegarde de mon projet. l'tat complet est enregistré 
git commit -m "Import initial du site Groupe Savoir Plus"
# relier maintenant mon dépot distant sur github
git remote add origin https://github.com/ASF06/Site_Groupe_Savoir_Plus.git
# renommé la branche paar défaut en main qui est le standard actuel
git branch -M main
# envoie de mon site sur github 
git push -u origin main

git add .
git commit -m "Sauvegarde avant modification des pages"
git restore .

