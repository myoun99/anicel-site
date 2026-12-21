# Panneau Médias et import

Le **panneau Médias** (la réserve de médias) est l'endroit où sont gardés les images, sons, vidéos et PDF apportés dans le projet, et la **fenêtre d'import** est l'endroit où vous décidez où et comment les fichiers entrent quand vous les apportez.

## La fenêtre d'import

Déposez des fichiers sur la fenêtre, ou utilisez **Projet** → **Ouvrir un fichier** / **Ouvrir un dossier**, ou **＋** (Importer) dans le panneau Médias pour l'ouvrir.

- **Ajouter des fichiers** · **Ajouter un dossier**, en bas à gauche, ajoutent des lignes à la fenêtre ouverte. Un dossier arrive comme si vous aviez choisi d'un coup tous les fichiers qu'il contient.
- Un fichier = une ligne. Colonnes : nom · Modifié · Taille · Résolution, et ce que vous réglez sur chaque ligne :

| Colonne | Ce que vous choisissez |
|---|---|
| **Vers** | Nouveau calque · Nouveau plan · Nouveau projet · Ligne SE · Médias (l'enregistre seulement dans le panneau) · Exclu · « ligne · image n » (cette case d'une ligne existante) |
| **Pixelliser** | Activé (cuit en image du canevas) / désactivé (une [image de référence](/fr/image-layers) qui pointe vers le fichier) |
| **Fichier** | **Intégrer** (le garde dans le fichier du projet) / **Lier** (pointe vers le fichier extérieur) |
| **Ajuster** | Taille d’origine · Ajuster, proportions gardées · Étirer, proportions ignorées |
| **Options** | PSD : Garder les calques / Fusionner les calques · vidéo : Image + son / Image seule / Son seul |
| L'[étiquette de couleur](/fr/layer-labels) à gauche du nom | L'étiquette d'une ligne qui entre comme calque, choisie en appuyant dessus comme dans la timeline. Elle part de l'étape du nom du dossier et de la marque de correction du nom du fichier (`_BG` · `_BOOK` reçoivent Décors › LO), sinon **Aucune étiquette**. Elle est désactivée sur les lignes qui ne font pas de calque, comme le son ou Médias |

- Dans l'aperçu à droite, réglez l'**IN / OUT** (la plage à utiliser) d'une vidéo ou d'images numérotées. Une ligne qui regroupe des images numérotées affiche sa plage dans la colonne du nom, comme « B1–B5 (5) ».
- En cas de problème, **n avertissements** s'affiche en bas (par exemple ce qui n'a pas pu être apporté, comme les verrouillages d'un PSD).
- Si la cadence d'une vidéo diffère de celle du projet, l'application demande sur laquelle se régler : garder celle du projet / accorder la vidéo au projet / régler le projet sur celle de la vidéo (le son garde son timing).
- Une ligne avec une seule image devient un calque image, une ligne avec plusieurs un calque d'animation ; vous pouvez le changer dans la colonne du type de la ligne.

## Feuilles de temps numériques :id=digital-sheet

> Disponible à partir de la version 1.0.1.

![](img/import-sheet.png)

Ouvrez un **XDTS** ou un **TDTS** : chaque feuille donne une ligne, et la timeline se cale sur la feuille. C'est pareil avec les images ou avec la feuille seule.

- Ce qui se règle : la durée de chaque dessin, la durée et le numéro du plan, les dialogues et bruitages, les instructions et mouvements de caméra.
- Une colonne de la feuille va sur le calque du même nom. Ouverte avec les images, elle va sur ces images.
- **Vers** : **Plan actuel** · **Nouveau plan** · le plan qui porte le numéro de la feuille.
- **Options**, s'il y a des calques absents de la feuille : **Laisser les autres calques** · **Masquer les autres calques** · **Supprimer les autres calques**.

### Ouvrir une feuille seule pour recaler un plan

Cela marche aussi sur un plan qui a déjà ses dessins. Ouvrez seulement la feuille avec **Ouvrir un fichier**, ou déposez-la sur l'application, et importez-la en laissant **Vers** sur **Plan actuel**.

![](img/sheet-timed.png)

- Les dessins restent tels quels ; leur placement, la durée du plan, les dialogues et la caméra suivent la feuille.
- Un dessin de la feuille va sur l'image du même nom. Les images que la feuille n'utilise pas ne sont pas supprimées.
- Une seule annulation ramène à l'état d'avant l'ouverture.

## Le panneau Médias

![](img/media-pool.png)

Ouvrez-le avec le bouton **Médias** de la bande de droite de l'écran.

- Chaque ligne affiche une marque **Dans le projet / Lié** et une marque d'utilisation. Appuyez sur la marque d'utilisation pour ouvrir une fenêtre qui liste les **Utilisations**, avec **Synchroniser au préréglage**.
- **Placer** : **⋮ → Placer** sur une ligne, ou faites glisser la ligne sur la timeline, le canevas, le [panneau Conte](/fr/storyboard) ou une visionneuse. Déposez une image sur une case de la [feuille de temps ou de la feuille de conte](/fr/sheets) et elle y entre comme photo.
- Boutons de la rangée du haut du panneau : **Vue des préréglages** (activée / désactivée) · **Vue en icônes** / **Vue en liste**.
- Le menu **⋮** : Ouvrir dans la visionneuse · Ouvrir dans la visionneuse secondaire · Placer · Préréglage de placement · Renommer le média · Relier · Conserver dans le fichier de projet · Exporter en WAV (son) · Supprimer le média.
- Si vous supprimez un média utilisé, l'application demande d'abord, car ce que vous avez placé à partir de lui est supprimé aussi.

## Quand des fichiers liés manquent

Quand des fichiers d'origine gardés en lien sont déplacés ou supprimés, **n fichiers multimédias introuvables** s'affiche en haut du panneau.

- **Chercher dans un dossier** : choisissez le dossier où les fichiers ont été déplacés ; l'application y cherche, indique combien elle en a trouvé, et demande s'il faut les relier.
- Un par un : **⋮ → Relier** sur la ligne.
- Pour un projet que vous emportez sur un autre appareil, garder les originaux avec **Conserver dans le fichier de projet** est le plus sûr.

## Écrire sur la visionneuse

Activez **Autoriser le pinceau** en haut de la visionneuse : vous pouvez écrire directement sur les images, les vidéos et les pages PDF gardées dans le projet.
