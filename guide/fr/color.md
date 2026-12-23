# Couleur

| | |
|---|---|
| ![](img/icon-rail-group-rail-R1.png ':class=icon :no-zoom') | Le bouton du haut de la bande de droite. Cercle avant = **couleur de dessin**, cercle arrière = **couleur de fond** (appuyez dessus pour échanger les deux) |

| Couleur | Palette |
|---|---|
| ![](img/panel-color.png ':class=panel') | ![](img/panel-color-palette.png ':class=panel') |

- **Couleur** — le bouton **⋮** en haut à droite règle la façon de choisir : **Roue** (l'anneau choisit la teinte, le triangle la saturation et la luminosité) · **Carré** (la bande choisit la teinte, le carré la saturation et la luminosité) · **Barres RVB** · **Barres TSV**. Dans tous les cas, les 10 couleurs **récentes** et la **palette par défaut** sont en dessous.
- Appuyez sur la valeur hexadécimale ou sur les nombres R · G · B de la rangée du bas pour les saisir.
- **Palette** — appuyez sur une case pour prendre sa couleur ; **appuyez sur une case vide et la couleur courante s'y place**. Faites glisser une case pour la déplacer. **−** retire la couleur courante ; **⋯** contient **Renommer** · **Définir par défaut** (la palette sous l'onglet **Couleur**) · **Dupliquer** · **Exporter** · **Supprimer**.
- Appuyez sur le nom d'une palette pour la replier ou la déplier ; faites glisser le nom pour changer l'ordre des palettes. Activez le cadenas à gauche de **−** (**Verrouiller la palette**) : un appui ne fait plus que prendre une couleur (ni ajout, ni déplacement, ni retrait), et une rangée sans couleur ne prend plus de place.
- **Récentes** — les couleurs utilisées par vos traits, la plus récente en premier.

## Prendre une couleur ailleurs

- Utilisez la [Pipette](/fr/tools?id=pipette) <span data-k="tool-eyedropper" data-k-paren></span>, ou maintenez <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> pendant que vous dessinez et appuyez sur le canevas.
- Le bouton latéral du stylet et le bouton droit de la souris sont aussi la pipette par défaut (pour changer cela : [Préférences](/fr/preferences) → **Saisie**).
- Dans une fenêtre où l'on choisit une couleur, activez le bouton **Pipette** en haut et touchez le canevas pour prendre la couleur à cet endroit, sans fermer la fenêtre.

## Changer les couleurs de dessins déjà faits

Utilisez **Édition couleur** dans la pilule commune de la timeline pour changer d'un coup les dessins de la plage sélectionnée. → [Timeline](/fr/timeline)

| Élément | Effet |
|---|---|
| Remplacer la couleur cible | Change en la couleur courante la seule couleur choisie dans la case de la ligne (avec une tolérance) |
| Remplacer toutes les couleurs | Change toutes les couleurs du dessin en la couleur courante (la transparence reste — pour changer la couleur du trait) |
| Supprimer la couleur · Conserver la couleur | Efface seulement les parties de la couleur courante, ou efface tout sauf la couleur courante (avec une tolérance) |
| Effacer les pixels | Vide le dessin |
| Binariser | Retire les bords semi-transparents — au-dessus du seuil devient opaque, en dessous transparent (les couleurs restent) |
| Couper les pixels · Copier les pixels · Coller les pixels dessus · Coller les pixels dessous | Déplacer des pixels dessin par dessin |

Sur les lignes Binariser · Remplacer la couleur cible · Supprimer la couleur · Conserver la couleur, activez **Aperçu** à droite de la barre de valeur pour voir le résultat sur le canevas avant de l'exécuter. Un seul aperçu à la fois, et fermer le menu l'éteint.
