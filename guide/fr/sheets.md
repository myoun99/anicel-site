# Feuille de temps, feuille de conte, enveloppe de plan

Votre travail s'imprime sur les formulaires papier au fur et à mesure : vous travaillez en le voyant **exactement tel qu'il sera exporté**. Un bouton de la bande de droite contient les trois onglets (ouverts dès le départ).

![](img/timesheet.png)

## Pour les trois

- Tournez les pages avec la bande en bas du panneau (précédente · suivante, ou faites glisser le numéro de page).
- La feuille de temps et la feuille de conte suivent la tête de lecture à sa page, en lecture aussi. La feuille de conte couvre d'une couleur légère le nom de plan et la durée de la case.
- Activez le bouton pinceau en haut de la feuille (**Autoriser le pinceau**) et dessinez directement dessus, comme sur du papier. Les outils pinceau, gomme et forme dessinent ; avec tout autre outil, appuyer fait bouger la feuille.
- Faites glisser une image du [panneau Médias](/fr/media-pool) sur une case de la feuille et elle y entre comme photo. Avec Autoriser le pinceau activé, prenez une photo pour la déplacer et changer sa taille et sa rotation.
- Appuyez sur les champs titre, épisode, plan et nom de l'en-tête pour les modifier sur place. Le titre, l'épisode, le logo du studio, l'image de couverture et l'équipe de toute l'œuvre se règlent dans **Paramètres** (⚙) → **Réglages de l’œuvre**.
- Elle est [exportée](/fr/export) telle que vous la voyez.

## Feuille de temps

La timeline et la feuille de temps sont entièrement synchronisées. Vous travaillez en suivant la feuille de temps en direct.

| Section de la timeline | Ce que vous y faites | Ce qui va sur la feuille de temps |
|---|---|---|
| **ACTION** | Dessiner | La colonne ACTION (la colonne CELL pour les lignes dont l'[étiquette de couleur](/fr/layer-labels) est Intervalles ou Finition) |
| **SE** | Créer des blocs portant le nom et les dialogues d'un [SE](/fr/sound-layers) | Noms et dialogues dans la colonne SE |
| **CAM** | Modifier la caméra et les indications de prise de vue | Dans la colonne CAM : les noms et mouvements des clés caméra (PAN · T.U · T.B), et les lignes de [direction](/fr/camera-section) et de [transition](/fr/camera-section) |

- Les lignes d'images se lisent par leur [étiquette de couleur](/fr/layer-labels), pas par leur type de calque. Une ligne étiquetée **Décors** devient un BOOK : avec une seule image, elle s'écrit entre les colonnes de cellulos, sous le nom de la ligne suivi du numéro de l'image (par ex. BOOK1) ; avec plusieurs, elle a sa propre colonne côté ACTION, mais ne compte dans aucune étape (ni dans les nombres de l'enveloppe de plan).
- Les mouvements et changements de scène de la section CAM vont aussi dans la **colonne mémo** en texte fixe : les mêmes lignes que la feuille de conte, sans les durées. La colonne mémo a deux côtés ; quand la gauche est pleine, elle continue en haut de la droite. La note s'écrit dans la colonne mémo de la première page ; les suivantes n'en ont pas.
- Les lignes qui vont sur la feuille se règlent avec le bouton de feuille de chaque ligne de calque. → [Les calques en bref](/fr/layers)
- Vous pouvez passer d'un affichage à l'autre : **Feuille de notation** (abrégée avec des mots comme répétition et maintien — *tome*, 止め) / **Feuille de données** (une case à la fois, exactement comme à l'export).

**Format de la feuille**

| Élément | Contenu |
|---|---|
| Longueur de feuille | 3 s / 6 s par feuille |
| Feuille XDTS Viewer | Une feuille XDTS Viewer (A3 · B4, etc.) à la place d'une longueur de feuille. Projets à 24 fps seulement |
| Cases visibles | Lesquelles des cases d'en-tête Titre · Épisode · Scène · Plan · Durée · Animateur · Feuille s'affichent |
| Trait d'extension · ACTION / CELL | Oui / Non + N — quand le même dessin (*tome*) ou un × dure N commas ou plus, trace un trait à partir du (N+1)e comma |
| Noms de BOOK · sans répétition | Oui / Non |
| Plages sans dialogue | Grisées / Vides |
| Texte fixe | Activé / désactivé, réglé pour toute l'œuvre et pour le plan actuel |

## Feuille de conte

![](img/conte-paper.png)

La timeline du [panneau Conte](/fr/storyboard) et la feuille de conte sont entièrement synchronisées. Le travail de storyboard se fait dans le panneau Conte, sans passer par le panneau timeline.

| Section du panneau Conte | Ce que vous y faites | Ce qui va sur la feuille de conte |
|---|---|---|
| **Conte** | Découper les vignettes avec les blocs du [calque storyboard](/fr/conte-layer) | Un bloc = une vignette de la feuille. Dessinez dans la zone image d'une vignette et cela devient le dessin de conte de ce plan |
| **CAM** | Modifier la caméra et les changements de scène | Les cadres de caméra dans la vignette, et dans la colonne ACTION les mouvements (PAN · T.U · FIX) et changements de scène (FI · FO · O.L). FI et FO portent « Début de plan » et « Fin de plan », en haut de la première vignette et en bas de la dernière |
| **SE** | Créer des blocs de dialogue | Noms et dialogues dans la colonne dialogues |

**Format de la feuille de conte**

| Élément | Contenu |
|---|---|
| Modèle | Analogique / Numérique |
| Cadre noir des images | Oui / Non |
| Couverture · Page blanche | Incluse / Retirée |
| Texte fixe | Activé / désactivé, réglé pour toute l'œuvre et pour le plan actuel |
| Mouvements de caméra | Agrandir la case / Dans la case, réglé pour toute l'œuvre et pour le plan actuel |

## Enveloppe de plan

- Affiche l'enveloppe de chaque plan (informations du plan · équipe). L'équipe d'un plan se règle dans la pilule **Plan** → **Équipe du plan**.
- Choisissez le modèle dans **Format de l'enveloppe**.
