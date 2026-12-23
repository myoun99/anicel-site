# Créer des plug-ins FX

Vous pouvez écrire vos propres effets et les ajouter à Anicel. Un plug-in est un compute shader WGSL (`plugin.wgsl`) et sa description (`plugin.json`), réunis dans un `.anifx`. Anicel l'exécute sur le GPU de chaque appareil, en entiers uniquement : Windows, Mac, Linux, Android, iPad et iPhone dessinent la même image.

## Le SDK

| | |
|---|---|
| Source | [github.com/myoun99/anicel-fx-sdk](https://github.com/myoun99/anicel-fx-sdk) (MIT) |
| Téléchargement | [anicel-fx-sdk-2.4.0.zip](https://github.com/myoun99/anicel-fx-sdk/archive/refs/tags/v2.4.0.zip) — la version que lit l'Anicel actuel |

- La commande **`anicel-fx`** (`check`, `pack`). Elle vérifie un shader avec le même code source qu'Anicel : elle refuse ce qu'Anicel refuse, avec les mêmes mots.
- Sept exemples — Invert, Shadow, Box blur, Fill from a layer, Iris, Blink et Shared box blur. À eux sept, ils appellent toutes les fonctions qu'Anicel fournit et lisent toutes les sortes de valeurs. Copiez le dossier d'un exemple pour commencer.
- La manière d'écrire un plug-in (les fonctions fournies par Anicel, la forme des valeurs, les règles) est dans le README du SDK ; la spécification complète est la documentation de `fx_wgsl`.

## Étapes

1. Installez Rust 1.88 ou plus récent ([rustup](https://rustup.rs)).
2. Dans le dossier décompressé, installez la commande.

```sh
cargo install --path anicel_fx
```

3. Vérifiez, puis empaquetez.

```sh
anicel-fx check anicel_fx/examples/shadow
anicel-fx pack anicel_fx/examples/shadow
```

Cela écrit `shadow.anifx`.

4. Ouvrez-le dans Anicel : la fenêtre **Installer le plug-in FX** s'ouvre — [Effets et transformation](/fr/effects).

## Version de la spécification

Ce SDK suit la spécification 2. Un plug-in qui appelle `anicel_spends` se lit à partir d'Anicel 1.0.1, les autres à partir de 1.0.0. `anicel-fx check` indique le premier Anicel qui lit le vôtre.
