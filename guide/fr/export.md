# Export

Tout s'exporte depuis une seule fenêtre : **Projet** (icône de dossier) en haut à gauche → **Exporter**.

![](img/export.png)

## Onglets

| Onglet | Ce qu'il exporte |
|---|---|
| **Séquence** | Une vidéo (MP4 · MOV · GIF) ou des images numérotées |
| **Image** | L'image courante seule (PNG · JPG · PSD · BMP · TGA · TIFF · WEBP) |
| **Cellulos · Feuille de temps** | Un dessin = un fichier, plus la feuille de temps et l'enveloppe de plan |
| **Feuille de conte** | La feuille de conte en PDF (vectoriel) ou en PNG · JPG |
| **Script AE** | Les cellulos, plus un script (.jsx) qui les dispose dans After Effects. Les couleurs du calque y sont telles que l'application les montre. Un cellulo avec une ligne en couleur du calque, ou avec un calque attaché libre, sort en un fichier par ligne |

## Séquence (vidéos)

| Élément | Contenu |
|---|---|
| Nom | Le nom du fichier (pour des images numérotées, la règle de nommage) |
| Format | Images numérotées · **MP4** (H.264 · H.265) · **MOV** (H.264 · ProRes Proxy · LT · 422 · HQ · 4444) · **GIF** (sans son) |
| Codec | Débit · Qualité · Canaux · Fond (Blanc / Noir, etc.) |
| Portée | **Plan** (le plan courant) / **Projet** (tous les plans) |
| Taille | **Caméra** (le cadre caméra) / **Canevas** / **Canevas (par plan)** |
| Audio | **Intégrer le mixage SE dans la vidéo** — inclut aussi le son des lignes SE (les lignes muettes sont exclues) |
| Options · FX de calque | FX activés / Base seule / FX désactivés |
| IN / OUT | Le passage à exporter, réglé dans l'aperçu |

- Les codecs que cet appareil ne peut pas utiliser apparaissent désactivés. Si **FFmpeg** est dans le PATH de cet ordinateur, vous pouvez exporter avec.
- Pendant l'export, les réglages de la fenêtre sont verrouillés et seul **Annuler** peut être pressé. Si vous annulez, la vidéo jusque-là est gardée.

## Cellulos

Exporte un dessin par fichier. La feuille de temps et l'enveloppe de plan s'exportent ici aussi.

![](img/export-cels.png)

| Élément | Contenu |
|---|---|
| Format des cellulos | PNG · JPG … |
| Format de la feuille de temps | PNG · JPG · XDTS · TDTS. Le XDTS sort en deux fichiers par plan, animation clé (colonne ACTION) et intervalles (colonne CELL) ; choisissez lesquels sortent avec **KEY** · **IB** sous **Cible** (les deux au départ). Le TDTS tient les deux en un seul fichier. **Nouvel onglet** place votre feuille dans celle du même plan d'un TDTS reçu, dans un nouvel onglet, et l'enregistre dans un nouveau fichier |
| Format de l'enveloppe de plan | Image : PNG · JPG … / Papier : **Taille du plan** · **Feuille réelle** |
| Format vidéo · Taille | Une vidéo par plan : MP4 · MOV · GIF (les mêmes codecs que l'onglet Séquence) / **Caméra** (au départ) · **Canevas** |
| Taille des cellulos | **Caméra** · **Canevas** (au départ) |
| Types à exporter | Cellulos · Storyboard · Décors · Direction · Feuille de temps · Enveloppe de plan · Vidéo |
| Étiquette | Choix par [étiquette de couleur](/fr/layer-labels) et par prise (Dernière / Prise n) — par ex. seulement la dernière prise de l'animation clé |
| Appliquer · Papier | Activé (au départ) : la ligne de [papier](/fr/layer-labels) de l'étape de l'étiquette est posée sous chaque cellulo — Papier-Animation clé pour Animation clé, Papier-Layout pour Layout, Papier-Directeur d'animation pour Directeur d'animation. Sans ligne de papier qui corresponde, rien n'est posé, et une ligne de papier ne sort jamais elle-même en cellulo |
| Calques | **Base** (calques de base) · **Attaches** · **Feuille seule** (lignes mises sur la feuille de temps) · Personnalisé |
| Nommage | Dossiers (Projet / Plan / Calque) · Préfixe · Chiffres · Suffixe (saisi par vous, ou **Étiquette** — les lettres de chaque correction : le LO sort en `A1.png`, sa correction par la mise en scène en `A1e.png`) |
| Portée | Choix des plans (activez-les et désactivez-les dans la grille des plans) |
| Options · FX de calque | FX activés / Base seule / FX désactivés |

- Dans la liste sous l'aperçu, activez et désactivez les lignes et les dessins un par un.
- Sur la bande au-dessus de la liste, superposez direction, trajectoire de la caméra et repères aux dessins à l'export.
- Le nom du fichier est le nom du calque suivi du numéro du dessin (par ex. `A1.png`).
- Les [calques attachés](/fr/attach-layers) sortent fusionnés avec leur calque de base en une seule image.
- Une ligne **Décors** (BOOK) ne sort qu'avec une étiquette Layout ou Clé brute, en Décors Layout, et avec une étiquette Directeur d'animation, en Décors Directeur d'animation — jamais avec Animation clé ni Intervalles.
- Les [plans liés](/fr/linked-cuts) sont traités comme un seul plan. La feuille de temps sort pour chaque plan lié.

## Feuille de conte

- **PDF vectoriel** : un PDF dont le texte et les traits ne se dégradent pas à l'agrandissement. Pour l'impression et la distribution.
- **Image de page** : PNG · JPG, une par page.

## Préréglages et file d'attente

- **Préréglages** : dans le tiroir des préréglages à côté de la fenêtre, nommez les réglages courants avec **+ Enregistrer l'actuel**, et appuyez plus tard sur l'un d'eux pour le charger.
- **File d'attente** : empilez plusieurs réglages avec **Ajouter à la file**, et exportez-les tous d'un coup avec **Tout rendre** dans le tiroir **File de rendu** (par ex. vidéo du plan + cellulos + feuille de temps).

## Où c'est enregistré

L'emplacement est demandé **quand vous appuyez sur Exporter**. Quelle fenêtre s'ouvre, et quand, dépend de l'**appareil** et du **nombre de fichiers produits**. La ligne à gauche d'Exporter indique l'ordre pour ce que vous allez exporter : « Choisit l’emplacement, puis exporte » / « Exporte, puis choisit l’emplacement ». Pour plusieurs fichiers · dossiers sur iPad · iPhone, elle indique « Choisit l’emplacement, puis exporte · Google Drive ne peut pas être choisi ».

| Appareil | Un fichier<br>(image · vidéo · PDF de conte …) | Plusieurs fichiers · dossiers<br>(cellulos · séquence · images de pages de conte …) |
|---|---|---|
| **Windows · Mac · Linux** | D'abord une **fenêtre d'enregistrement** → export | D'abord une **fenêtre de dossier** → export |
| **iPad · iPhone** | Export → puis la **fenêtre de partage** | D'abord une **fenêtre de dossier** → export |
| **Android** | Export → puis une **fenêtre d'enregistrement** | D'abord une **fenêtre de dossier** → export |

- Une **fenêtre de dossier** est la fenêtre du système qui choisit un dossier plutôt qu'un fichier.
- Quand la règle de nommage crée un dossier par plan ou par calque, même un seul fichier compte comme « plusieurs · dossiers ».
- Annulez la fenêtre qui s'ouvre après l'export et les résultats sont gardés : elle demande **[Choisir à nouveau] · [Abandonner]**.
- **File d'attente** : les réglages qui demandent avant demandent au moment d'**Ajouter à la file** ; les réglages qui demandent après (un fichier sur iPad · iPhone · Android) demandent une seule fois, ensemble, quand **Tout rendre** a fini.

### Exporter directement vers Google Drive

| Appareil | Un fichier | Plusieurs fichiers · dossiers |
|---|---|---|
| **Windows · Mac** | Oui — choisissez le dossier Drive que l'application de bureau Google Drive a créé sur le PC (sous Windows, en général le lecteur **G:**) | Oui — le même dossier |
| **Linux** | Choisissez le dossier Drive créé par un outil de synchronisation | Pareil |
| **iPad · iPhone** | Oui — Drive dans la fenêtre de partage | **Non** — la fenêtre de dossier ne peut pas choisir Drive. Exportez vers iCloud Drive, Dropbox ou un dossier de cet appareil |
| **Android** | Oui — Drive dans la fenêtre d'enregistrement | Oui — choisissez un dossier dans Mon Drive dans la fenêtre de dossier (la fenêtre refuse Mon Drive lui-même) |

## Juste une image, vite

Vous pouvez aussi garder l'image courante seule avec **Projet** → **Enregistrer sous** → **PNG · JPG …**. → [Ouvrir et enregistrer](/fr/files)
