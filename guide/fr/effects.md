# Effets et transformation

![](img/lanes.png)

Appuyez sur **▸** sur une ligne de calque pour ouvrir les **pistes** de ce calque. Une piste = une valeur ; posez des **clés** (◆) sur une piste et cette valeur change au fil du temps.

## Transformation

Les calques animation · storyboard · image · dossier l'ont. Sur un calque SE, elle se trouve dans **Étiquette**.

- **Rotation** a deux cases, tours et degrés (450° = **1x** · **+90.00°**). Tourner autour du cadran devant elles fait aussi tourner.
- Activez **Séparer les dimensions** sur la piste **Position** : elle devient **Position X** et **Position Y**, chacune avec ses clés et son accélération. Désactivez-la et elles redeviennent une seule piste. La position de la caméra et celle de l'étiquette l'ont aussi.
- À droite de la ligne de tête : **Graphique** · **Réinitialiser** (les valeurs reviennent au départ ; les clés restent) · **fx** (contourner / appliquer).
- Prenez ce calque avec l'outil transformation pour changer à la main sa position, sa taille et sa rotation sur le canevas.
- Placez-vous sur une ligne de transformation ou d'effet : le canevas montre le trajet de ses clés (position · point d'ancrage · centre d'un effet), que ses poignées courbent. L'affichage des trajets se règle dans **Fx** → **Réglages Fx**, sous **Trajectoire**, avec les mêmes choix que la [trajectoire de la caméra](/fr/camera-section).

## Effets

![](img/menu-effects.png ':size=304')

Sélectionnez un calque et ajoutez des effets depuis le bouton **Fx** de la timeline. La liste tient en **Préréglages** · **Audio** · **Vidéo**, et **Vidéo** suit le classement d'After Effects (**Flou & Netteté** · **Correction colorimétrique** · **Générer** · **Incrustations** · **Texte**). Dans le [panneau Conte](/fr/storyboard), la ligne Conte (et ses lignes d'attaches) les prend depuis le même bouton — posez-en un sur la ligne Conte et il apparaît dans chaque plan de cette piste qui a un conte.

| Effet | Valeurs |
|---|---|
| **Luminosité et contraste** | Luminosité · Contraste (−100–100) |
| **Teinte/Saturation** | Teinte globale (−180–180°) · Saturation globale · Luminosité globale |
| **Correction colorimétrique** | Ne change que les parties proches de la couleur choisie · Correction de teinte · Correction de luminosité · Correction de saturation · Couleur à corriger · Tolérance · Lissage · Comparaison sur (RVB / Teinte / Chrominance) · Inverser le masque |
| **Métamorphose de couleurs** | Change en une autre couleur les parties proches de la couleur choisie · Source · Cible · Modifier · Mode de modification · Tolérance de teinte · Tolérance de luminosité · Tolérance de saturation · Lissage |
| **Teinte** | Remplace le noir et le blanc par deux couleurs · Foncée · Claire · Facteur |
| **Remplir** | Remplit ce qui est dessiné d'une seule couleur · Couleur · Opacité |
| **Flou gaussien** | Flou · Dimensions du flou (Horizontale et verticale / Horizontale / Verticale) · **Border Type** |
| **Flou radial** | Quantité · Type (**Rotation** / **Zoom**) · Centre (faites glisser la croix sur le canevas) · Anticrénelage (Optimal / Brouillon) · Border Type |
| **Flou directionnel** | Direction (angle) · Longueur du flou · Border Type |
| **Flou objectif appareil photo** | Rayon du flou (0–500) · Forme (Triangle – Décagone ; Carré au départ) · Arrondi · Format · Rotation · Frange de diffraction (un anneau lumineux seulement sur son bord) · Border Type · Calque de la carte de flou |
| **Masquage linéaire par couleur** | Opération (**Masquer** : efface la couleur choisie / **Conserver** : ramène la couleur choisie parmi ce que la clé juste avant a effacé) · Couleur de la clé (bleu au départ) · Tolérance |
| **Masque** | N'affiche que l'image à l'intérieur de la forme tracée · **Type de forme** (Rectangle · Ellipse · Polygone régulier · Polygone · Lasso) · **Tracer** (appuyez, puis dessinez sur le canevas) · Contour progressif du masque · Extension du masque · Opacité du masque · Inversé · Mode (Addition / Soustraction / Intersection) |
| **Numéro de cellulo** | Imprime un numéro de cellulo (A1 …) sur le dessin, sauf si le bloc commence par un repère d'intervalle (○ · ●) · Position · Échelle · Encre (animation · storyboard · image seulement) |

- **Border Type** : ce que le flou lit hors du papier — **Black** (vide) · **Replicate** (les pixels du bord étirés) · **Reflect** (un miroir) · **Wrap Around** (le côté opposé).
- **Opacité de l'effet** : la dernière valeur de chaque effet, de Luminosité et contraste à Masquage linéaire par couleur. Plus elle baisse, plus l'image d'avant l'effet s'y mêle.
- **Préréglages** : sélectionnez les lignes de tête des effets, puis **Ajouter un préréglage des effets choisis** dans **Fx** → **Préréglages** → **Gérer les préréglages**. Ensuite, son nom dans **Préréglages** les pose sur la ligne courante. Les préréglages servent dans tous les projets et s'échangent en fichiers (`.anipreset`).
- Ils s'appliquent dans l'ordre depuis le haut. Vous pouvez changer l'ordre librement.
- La case **fx** d'une ligne de calque contourne / applique d'un coup tous les effets de ce calque.
- Pour en retirer un, sélectionnez sa ligne de tête et appuyez sur **Supprimer**.
- Le bouton à droite de **fx** sur une ligne de tête (**Pixelliser**) fige cet effet dans le dessin tel qu'il s'affiche, avec les effets activés au-dessus de lui. Sur la ligne de tête de la transformation, il fige tous les effets activés et la transformation ; il est grisé quand il ne changerait rien.
- Ouvrez un fichier de plug-in FX (`.anifx`) avec **Projet** → **Ouvrir un fichier** ou déposez-le sur la fenêtre : la fenêtre **Installer le plug-in FX** s'ouvre, et **Installer** l'ajoute sous **Plug-ins de cet appareil**, à la fin de **Fx** → **Vidéo**. Pour le retirer, utilisez le bouton corbeille de sa ligne (**Supprimer le plug-in**). Pour en créer un, voir [Créer des plug-ins FX](/fr/fx-plugins).
- Pour en mettre un sur tous les calques en dessous, utilisez un [calque de réglage](/fr/adjustment-layers).
- Les lignes caméra et transition n'en ont pas. Les [calques attachés](/fr/attach-layers) suivent la transformation et les effets du calque de base (les calques attachés à un calque storyboard ont les leurs).
- **FX de calque** dans [Export](/fr/export) : FX activés / Base seule / FX désactivés.

## Créer des clés

- Appuyez sur **◆** sur une piste à l'image de la tête de lecture : une clé apparaît avec la valeur à cet endroit (appuyez de nouveau pour la retirer).
- Sur une piste qui a des clés, faire glisser la valeur, taper un nombre avec le bouton crayon ou faire glisser une poignée sur le canevas crée aussi une clé sur cette image.
- Sélectionner une case de piste et appuyer sur **Image ＋** en crée une aussi.
- Faites glisser une clé pour la déplacer dans le temps. Copier · coller · supprimer fonctionnent comme pour les blocs de dessin.

## Fenêtre de modification de clé

![](img/key-edit.png ':size=400')

Sélectionnez une clé et appuyez sur **Modifier** <span data-k="edit-instance" data-k-paren></span>, ou double-cliquez sur la clé.

| Élément | |
|---|---|
| Nom | Partagé entre plans liés |
| Entrée · Sortie | La vitesse en arrivant depuis la clé précédente · en partant vers la suivante. **Fluide** traverse la clé sans angle, à la vitesse que donnent les clés voisines · **Maintien** garde la valeur jusqu'à la clé suivante |
| Influence | La part de l'intervalle que couvre le changement de vitesse |
| Trajectoire · Itinérance (clés de position) | Le chemin entre les clés · libère le temps de la clé pour passer à vitesse régulière (sauf la première et la dernière clé) |

La forme du repère de clé change selon la vitesse choisie.

## Graphique

![](img/lane-graph.png)

Le bouton **Graphique** d'une ligne de tête ou d'une piste l'ouvre sous la piste.

- **Valeur / Vitesse** : passe de la courbe de valeur à la courbe de vitesse.
- Faites glisser les clés pour déplacer leur valeur et leur temps ; utilisez les poignées pour régler l'accélération. Les poignées apparaissent quand une clé est sélectionnée. Si les deux côtés traversent la clé à la même vitesse, ses deux poignées bougent ensemble ; tenez <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> en en prenant une pour ne bouger que ce côté. Avec <kbd class="k-pc">Shift</kbd><kbd class="k-mac">⇧</kbd>, la poignée reste horizontale sur le graphique de valeur, et s'aligne sur zéro ou sur la vitesse d'une autre clé sur celui de vitesse.
- **Plume** (activée, appuyez sur une courbe pour ajouter une clé — même désactivée, <kbd class="k-pc">Ctrl</kbd><kbd class="k-mac">⌘</kbd>+clic) · **Boîte de transformation** (déplace et étire les clés sélectionnées avec une boîte) · **Magnétisme** · **Agrandir**.
- Faites glisser un coin ou un côté de la **Boîte de transformation** pour étirer les clés sélectionnées. <kbd class="k-pc">Shift</kbd><kbd class="k-mac">⇧</kbd> = garder les proportions depuis un coin · <kbd class="k-pc">Ctrl</kbd><kbd class="k-mac">⌘</kbd> = étirer autour du point d'ancrage de la boîte (il se déplace en le faisant glisser). Faites glisser un coin avec <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> pour ne bouger que lui, avec <kbd class="k-pc">Ctrl+Alt</kbd><kbd class="k-mac">⌘⌥</kbd> pour évaser ou resserrer ce côté, et avec <kbd class="k-pc">Ctrl+Alt+Shift</kbd><kbd class="k-mac">⌘⌥⇧</kbd> pour monter ou descendre tout ce côté.
- Faites glisser dans une zone vide pour sélectionner les clés dans la boîte.
- **Épingler à tous les graphiques** : garde cette piste superposée pendant que vous regardez d'autres graphiques.
