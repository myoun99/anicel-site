# FAQ

## Enregistrement et fichiers

**L'application s'est fermée et mon travail a disparu.**
La sauvegarde automatique est désactivée au départ. Activez [Préférences](/fr/preferences) → **Sauvegarde auto** et elle enregistre à l'intervalle choisi. → [Ouvrir et enregistrer](/fr/files?id=sauvegarde-automatique)

**Un message dit que l'enregistrement a échoué.**
Le travail jusque-là est dans la **copie d'échec** à l'intérieur de l'application. Avant de fermer l'application, gardez-la ailleurs avec **Projet** → **Sauvegarder la copie d'échec** ou **Enregistrer sous**. → [Ouvrir et enregistrer](/fr/files?id=save-failed)

**J'ai ouvert le projet sur un autre appareil et des images, des sons ou des vidéos manquent.**
Les fichiers apportés en « Lier » ont leurs originaux hors du fichier du projet. Reliez-les avec **Chercher dans un dossier** dans le panneau Médias, ou utilisez **Conserver dans le fichier de projet** avant d'emporter le projet. → [Panneau Médias et import](/fr/media-pool?id=quand-des-fichiers-liés-manquent)

**Puis-je ouvrir directement des fichiers sur Google Drive ou Dropbox ?**
Oui. Choisissez le fichier du projet sur Drive ou Dropbox dans la fenêtre d'ouverture et il s'ouvre. Le fait qu'une fenêtre de dossier puisse choisir Drive, et la façon dont les exports y arrivent, dépendent de l'appareil et du nombre de fichiers — les tableaux sont dans [Ouvrir et enregistrer › Cloud et tablettes](/fr/files?id=cloud-et-tablettes) et [Export › Exporter directement vers Google Drive](/fr/export?id=exporter-directement-vers-google-drive).

**Puis-je ouvrir des fichiers TVPaint et CLIP STUDIO ?**
Ouvrez un `.tvpp` ou un `.clip` avec **Ouvrir un fichier** et il arrive comme nouveau projet. L'original ne change pas. → [Ouvrir et enregistrer](/fr/files)

**J'ai supprimé le calque d'origine et le calque collé lié est devenu vide (1.0.1).**
C'est un problème connu, corrigé dans la prochaine version. N'enregistrez pas : faites tout de suite **Annuler** et les dessins reviennent. Avant de supprimer ou de couper l'original, retirez d'abord le lien avec la marque de lien à côté du nom de **ce calque d'origine** → **Délier** (depuis une copie collée, les autres copies resteraient liées). Les calques de plans liés se délient par plan entier → [Plans liés](/fr/linked-cuts). À partir de trois plans liés, déliez-les un par un, en commençant par ceux créés ensuite. Supprimer plutôt la copie collée ne pose pas de problème.

**Un dessin a disparu de deux calques liés placés dans le même plan (1.0.1).**
C'est un problème connu, corrigé dans la prochaine version. N'enregistrez pas : faites tout de suite **Annuler** et le dessin revient. Cela arrive quand un plan contient à la fois un calque d'origine et sa copie liée, et que vous déplacez un bloc de l'un à l'autre, ou que vous faites glisser, collez ou créez de nouvelles images sur les deux à la fois. Avant de les modifier ainsi, retirez le lien avec la marque de lien à côté du nom du calque d'origine → **Délier**. Évitez surtout de faire glisser les deux ensemble pour échanger leurs dessins avec un calque attaché synchronisé : **Annuler** peut ne pas ramener ce dessin.

**J'ai supprimé une case dans le panneau Conte et le plan lié a perdu son dessin aussi (1.0.1).**
C'est un problème connu, corrigé dans la prochaine version. N'enregistrez pas : faites tout de suite **Annuler** et le dessin revient. Cela arrive quand, dans le panneau Conte, vous supprimez, coupez ou recouvrez une case de storyboard d'un plan lié qui n'est pas le plan sur lequel vous travaillez. Choisissez d'abord ce plan dans la ligne **Cut**, puis modifiez : rien n'est perdu. → [Plans liés](/fr/linked-cuts)

**J'ai changé le type d'un calque dans un plan lié et l'autre plan a perdu ses dessins (1.0.1).**
C'est un problème connu, corrigé dans la prochaine version. N'enregistrez pas : faites tout de suite **Annuler** et les dessins reviennent. Si vous l'avez changé en calque storyboard, faites Annuler **deux fois** pour retrouver les dessins. Cela arrive quand, dans un plan lié, vous changez en storyboard ou en image un calque qui n'a aucun dessin ou un seul. Utilisez d'abord **Délier**, puis changez le type : rien n'est perdu. À partir de trois plans liés, déliez-les un par un, en commençant par ceux créés ensuite. → [Plans liés](/fr/linked-cuts)

**J'ai supprimé ou délié le premier plan et les calques attachés des autres plans liés ont perdu leurs dessins (1.0.1).**
C'est un problème connu, corrigé dans la prochaine version. N'enregistrez pas : faites tout de suite **Annuler** et les dessins reviennent. Cela arrive quand vous supprimez le premier plan, celui à partir duquel les autres plans liés ont été créés, ou quand vous le convertissez en plan lié d'un autre plan ; et, à partir de trois plans liés, quand vous déliez d'abord le premier ou tous à la fois. Ce qui a été dessiné sur les **calques attachés synchronisés** des autres plans est perdu. Utilisez d'abord **Délier** sur les plans créés ensuite, puis supprimez ou convertissez le premier : rien n'est perdu. Supprimer ou délier un plan créé ensuite ne pose pas de problème. → [Plans liés](/fr/linked-cuts)

**J'ai choisi un fichier dans le panneau Médias, appuyé sur Suppr, et un bloc de la timeline a été supprimé (1.0.1).**
C'est un problème connu, corrigé dans la prochaine version. **Annuler** fait revenir le bloc. Pour supprimer un fichier, utilisez **Supprimer le média** dans son menu **⋮** plutôt que la touche Suppr. → [Panneau Médias et import](/fr/media-pool)

## Dessin

**J'ai appuyé sur un autre bouton ou une touche au milieu d'un trait et le trait a disparu (1.0.1).**
C'est un problème connu, corrigé dans la prochaine version. Si, avant de lever le stylet, vous passez à un autre calque (les touches **↑**, **↓**, **W** et **S** aussi), masquez le calque sur lequel vous dessinez, supprimez le bloc sur lequel vous dessinez, ajoutez une image ou appuyez sur le bouton de lecture, le trait en cours disparaît et **Annuler** ne le fait pas revenir. Terminez le trait et levez d'abord le stylet : rien n'est perdu. Si votre main touche souvent l'écran, activez [Préférences](/fr/preferences) → **Saisie** → **Toucher sur le canevas** → **Ignorer tout le tactile**. Le déplacement de la vue avec les doigts est alors désactivé aussi. → [Tactile et stylet](/fr/touch-pen)

**Rien ne se dessine.**
- Vérifiez que le calque courant accepte le dessin. On ne peut pas dessiner sur les dossiers, les calques de réglage, les lignes SE ou caméra, ni sur un **calque image de référence** qui garde un fichier tel quel (pixellisez une image de référence avec **Pixelliser** et vous pourrez dessiner dessus). → [Les calques en bref](/fr/layers)
- Si la case est vide, activez **Création auto d'images** dans la liste **Image** ou créez d'abord un dessin avec **Image ＋**.

**La pression du stylet ne marche pas (Windows).**
Dans [Préférences](/fr/preferences) → **Saisie** → **Service tablette**, essayez de passer de **Standard** à **Wintab** ou l'inverse.

**Le bouton latéral du stylet me donne la pipette.**
C'est le réglage par défaut. Changez-le dans [Préférences](/fr/preferences) → **Saisie** → **Canevas**. → [Tactile et stylet](/fr/touch-pen)

**Je ne vois pas le dessin précédent en transparence.**
La pelure d'oignon s'active **par calque**. Utilisez la case pelure d'oignon de la ligne de ce calque, ou **Activer/désactiver la pelure d'oignon** <span data-k="onion-skin-toggle" data-k-paren></span>. → [Pelure d'oignon](/fr/onion-skin)

**J'ai fait glisser un calque ou un bloc de dessin et il n'a pas bougé.**
Le premier glissement sélectionne. Faites glisser encore une fois la sélection pour la déplacer. → [Premiers pas](/fr/start)

**Où sont le verrouillage de calque, la table lumineuse et les calques texte ?**
Il n'y a pas de verrouillage de calque. Voyez les dessins en transparence avec la [pelure d'oignon](/fr/onion-skin), et posez les lettres dans un dessin avec l'[outil texte](/fr/tools?id=texte).

**Un cellulo peut-il contenir plusieurs calques, comme un dossier de cellulo dans CLIP STUDIO ?**
Oui. Attachez un **calque attaché synchronisé** au calque d'animation. Il suit exactement le timing du calque de base et a son propre dessin pour chaque cellulo : l'esquisse, le clean-up, les traits d'ombre et les couleurs restent séparés mais se manient comme un seul cellulo. → [Calques attachés](/fr/attach-layers)

## Écran

**Un panneau a disparu / la disposition est en désordre.**
Dans **Paramètres** (⚙) → **Panneaux**, réactivez le panneau ou appuyez sur **Réinitialiser l'espace de travail**. → [Écran et panneaux](/fr/screen)

**Je veux changer la langue de l'application.**
[Préférences](/fr/preferences) → **Langue** → **Langue du programme**. La langue imprimée sur la feuille de temps se règle à part avec **Langue de notation**.

**Je veux les mêmes raccourcis que dans l'application que j'utilisais avant.**
Dans **Paramètres** → **Raccourcis clavier**, choisissez le préréglage **Base Clip Studio** ou **Base TVPaint**, ou importez le fichier de raccourcis de cette application. → [Raccourcis](/fr/shortcuts)

## Lecture et son

**La lecture n'arrête pas de faire des pauses.**
Le mode de lecture par défaut (**Toutes les images**) attend que chaque dessin soit prêt. Pour garder le rythme pendant la lecture, utilisez **Sauter des images** ; pour tout dessiner d'abord, utilisez **Rendu avant lecture**. → [Lecture et enregistrement](/fr/playback?id=mode-de-lecture)

**Il n'y a pas de son.**
Vérifiez le périphérique de **Sortie** dans [Préférences](/fr/preferences) → **Audio**. Si « {n} sons muets » s'affiche pendant la lecture, ce fichier son manque, est encore en téléchargement, ou est dans un format illisible.

**Avec des écouteurs sans fil, le son et l'image se décalent.**
Calez-les avec **Décalage A/V**. → [Lecture et enregistrement](/fr/playback?id=sound-and-picture-apart)

**L'enregistrement ne marche pas.**
Activez [Préférences](/fr/preferences) → **Audio** → **Autoriser le micro**, et autorisez aussi le micro pour Anicel dans les réglages du système.

## Export

**Certains formats vidéo sont grisés.**
Cela arrive quand le système de cet appareil ne prend pas en charge le codec. Si **FFmpeg** est dans le PATH de cet ordinateur, vous pouvez exporter avec. → [Export](/fr/export)

**La vidéo exportée n'a pas de son.**
Activez **Intégrer le mixage SE dans la vidéo** sous **Audio** dans l'onglet Séquence. Les lignes SE muettes sont exclues.
