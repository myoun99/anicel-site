# Export

Export everything from one window: **Project** (folder icon) at the top left → **Export**.

![](img/export.png)

## Tabs

| Tab | What it exports |
|---|---|
| **Sequence** | A movie (MP4 · MOV · GIF) or numbered pictures |
| **Image** | The current frame alone (PNG · JPG · PSD · BMP · TGA · TIFF · WEBP) |
| **Cels · Timesheet** | One drawing = one file, plus the timesheet and cut envelope |
| **Conte Sheet** | The conte sheet as PDF (vector) or PNG · JPG |
| **AE Script** | The cels, plus a script (.jsx) that lays them out in After Effects. Layer colors come out as the app shows them. A cel with a row in a layer color, or with a free attach layer, is written as one file per row |

## Sequence (movies)

| Item | Contents |
|---|---|
| Name | The file name (for numbered pictures, the naming rule) |
| Format | Numbered pictures · **MP4** (H.264 · H.265) · **MOV** (H.264 · ProRes Proxy · LT · 422 · HQ · 4444) · **GIF** (no sound) |
| Codec settings | Bitrate · Quality · Channels · BG (White / Black and so on) |
| Scope | **Cut** (the current cut) / **Project** (every cut) |
| Size | **Camera** (the camera frame) / **Canvas** / **Canvas (per cut)** |
| Audio | **Mux the SE mix into the video** — puts the sound of the SE rows in too (muted rows are left out) |
| Options · Layer FX | FX on / Basic only / FX off |
| IN / OUT | The stretch to export, set in the preview |

- Codecs this device can't use show switched off. If **FFmpeg** is on this computer's PATH, you can export with it.
- While exporting, the window's settings are locked and only **Cancel** can be pressed. If you cancel, the video up to that point is kept.

## Cels

Exports one drawing as one file. The timesheet and cut envelope are exported here too.

![](img/export-cels.png)

| Item | Contents |
|---|---|
| Cel format | PNG · JPG … |
| Timesheet format | PNG · JPG · XDTS · TDTS. XDTS comes out as two files a cut, key (the ACTION column) and inbetween (the CELL column); pick which go out with **KEY** · **IB** under **Target** (both at first). TDTS holds both in one file. **Tab in an existing file** puts your sheet into the same cut's sheet of a TDTS you were given, as a new tab, and saves it as a new file |
| Cut envelope format | Image: PNG · JPG … / Paper: **Cut size** · **Real sheet** |
| Video format · Size | One movie a cut: MP4 · MOV · GIF (the same codecs as the Sequence tab) / **Camera** (at first) · **Canvas** |
| Cel size | **Camera** · **Canvas** (at first) |
| Kinds to export | Cels · Storyboard · Art · Direction · Timesheet · Cut envelope · Video |
| Label | Pick by [color label](/en/layer-labels) and take (Latest / Take n) — e.g. only the latest take of the key drawings |
| Apply · Paper | On (at first): the [paper](/en/layer-labels) row of the label's stage is laid under every cel — Paper-Key for Key, Paper-Layout for Layout, Paper-Animation Director for Animation Director. With no such paper row nothing is laid, and a paper row never goes out as a cel itself |
| Layers | **Base** (base layers) · **Attach** · **Sheet only** (rows put on the timesheet) · Custom |
| Naming | Folders (Project / Cut / Layer) · Prefix · Digits · Suffix (typed yourself, or **Process label** — each correction's own letters: LO is `A1.png`, the director's correction of LO `A1e.png`) |
| Scope | Pick cuts (switch them on and off in the cut grid) |
| Options · Layer FX | FX on / Basic only / FX off |

- In the list under the preview, switch rows and drawings off and on one by one.
- On the strip above the list, overlay direction, camera path and guides on the drawings when they are exported.
- The file name is the layer name plus the drawing number (e.g. `A1.png`).
- [Attach layers](/en/attach-layers) come out merged with their base layer into one picture.
- An **Art** (book) row goes out only with a Layout or Rough Key label, as Art Layout, and with an Animation Director label, as Art Animation Director — never with a Key or Inbetween label.
- [Linked cuts](/en/linked-cuts) are handled as one cut. The timesheet comes out for each linked cut.

## Conte Sheet

- **Vector PDF**: a PDF whose text and lines don't break up when enlarged. For printing and handing out.
- **Page image**: PNG · JPG, one per page.

## Presets and the queue

- **Presets**: in the preset drawer beside the window, name the current settings with **+ Save current**, and press one later to load it.
- **Queue**: stack several settings with **Add to queue**, and export them all at once with **Render All** in the **Render queue** drawer (e.g. cut movie + cels + timesheet).

## Where it is saved

Where to save is asked **when you press Export**. Which window opens, and when, depends on the **device** and **how many files come out**. The line left of Export is the order for what you are about to export: "Asks where first, then exports" / "Exports first, then asks where". For several files · folders on iPad · iPhone it reads "Asks where first, then exports · Google Drive cannot be chosen".

| Device | One file<br>(image · video · conte PDF …) | Several files · folders<br>(cels · sequence · conte page images …) |
|---|---|---|
| **Windows · Mac · Linux** | First a **save window** → export | First a **folder window** → export |
| **iPad · iPhone** | Export → then the **export window** | First a **folder window** → export |
| **Android** | Export → then a **save window** | First a **folder window** → export |

- A **folder window** is the OS window that picks one folder rather than a file.
- When the naming rule makes a folder for each cut or layer, even one file counts as "several · folders".
- Cancel the window that opens after the export and the results are kept: it asks **[Pick again] · [Discard]**.
- **Queue**: settings that ask first ask when you **Add to queue**; settings that ask after (one file on iPad · iPhone · Android) ask once, together, when **Render All** has finished.

### Exporting straight to Google Drive

| Device | One file | Several files · folders |
|---|---|---|
| **Windows · Mac** | Yes — pick the Drive folder the Google Drive desktop app made on the PC (on Windows usually the **G:** drive) | Yes — the same folder |
| **Linux** | Pick the Drive folder a sync tool made | The same |
| **iPad · iPhone** | Yes — Drive in the export window | **No** — the folder window cannot pick Drive. Export to iCloud Drive, Dropbox or a folder on this device |
| **Android** | Yes — Drive in the save window | Yes — pick a folder inside My Drive in the folder window (the window turns down My Drive itself) |

## Just one picture, quickly

You can also keep the current frame alone with **Project** → **Save as** → **PNG · JPG …**. → [Opening and saving](/en/files)
