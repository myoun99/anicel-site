# FAQ

## Saving and files

**The app closed and my work is gone.**
Autosave is off at first. Turn on [Preferences](/en/preferences) → **Autosave** and it saves at the interval you set. → [Opening and saving](/en/files?id=autosave)

**It says saving failed.**
Your work up to then is in the **failed copy** inside the app. Before you close the app, keep it somewhere else with **Project** → **Back up failed copy** or **Save as**. → [Opening and saving](/en/files?id=when-saving-fails-failed-copy)

**I opened the project on another device and some pictures, sound or video are missing.**
Files brought in as "Link" have their originals outside the project file. Link them again with **Find in folder** in the media panel, or use **Keep inside the project file** before you move the project. → [Media panel and import](/en/media-pool?id=when-linked-files-go-missing)

**Can I open files on Google Drive or Dropbox directly?**
Yes. Pick the project file on Drive or Dropbox in the **Open** window and it opens. Whether a folder window can pick Drive, and how exports reach it, depend on the device and the number of files — the tables are in [Opening and saving › On cloud storage and tablets](/en/files?id=on-cloud-storage-and-tablets) and [Export › Exporting straight to Google Drive](/en/export?id=exporting-straight-to-google-drive).

**Can I open TVPaint and CLIP STUDIO files?**
Open a `.tvpp` or `.clip` with **Open File** and it comes in as a new project. The original doesn't change. → [Opening and saving](/en/files)

**I deleted the original layer and the layer I pasted linked went blank (1.0.1).**
This is a known problem, fixed in the next version. Do not save: **Undo** right away and the drawings come back. Before you delete or cut the original, take the link off first with the link mark beside **that original** layer's name → **Unlink** (pressed on a pasted copy, it leaves the other copies linked). Layers of linked cuts are unlinked a whole cut at a time → [Linked cuts](/en/linked-cuts). With three or more linked cuts, unlink them one at a time, the ones made later first. Deleting the pasted copy instead is safe.

**A drawing disappeared from two linked layers standing in the same cut (1.0.1).**
This is a known problem, fixed in the next version. Do not save: **Undo** right away and the drawing comes back. It happens when a cut holds both an original layer and its linked copy, and you move a block from one to the other, or drag, paste or make new frames across both at once. Before editing them that way, take the link off with the link mark beside the original layer's name → **Unlink**. Take special care not to drag both together to trade drawings with a synced attached layer: **Undo** may not bring that drawing back.

**I deleted a panel on the Conte panel and the linked cut lost its drawing too (1.0.1).**
This is a known problem, fixed in the next version. Do not save: **Undo** right away and the drawing comes back. It happens when, on the Conte panel, you delete, cut or cover a storyboard cell of a linked cut that is not the cut you are working in. Pick that cut in the **Cut** row first, then edit, and nothing is lost. → [Linked cuts](/en/linked-cuts)

**I changed a layer's kind in a linked cut and the other cut lost its drawings (1.0.1).**
This is a known problem, fixed in the next version. Do not save: **Undo** right away and the drawings come back. If you changed it to a storyboard layer, press Undo **twice** to bring the drawings back. It happens when, in a linked cut, you change a layer that has no drawing or only one into a storyboard or an image layer. **Unlink** the cut first and the change is safe. With three or more linked cuts, unlink them one at a time, the ones made later first. → [Linked cuts](/en/linked-cuts)

**I deleted or unlinked the first cut and the attach layers of the other linked cuts lost their drawings (1.0.1).**
This is a known problem, fixed in the next version. Do not save: **Undo** right away and the drawings come back. It happens when you delete the first cut, the one the other linked cuts were made from, or convert it to a linked cut of another cut; and, with three or more linked cuts, when you unlink the first one first or all of them at once. What was drawn on the **synced attach layers** of the other cuts is lost. **Unlink** the cuts made later first, then delete or convert the first one, and nothing is lost. Deleting or unlinking a cut made later is safe. → [Linked cuts](/en/linked-cuts)

**I picked a file in the Media panel, pressed Delete, and a block on the timeline was deleted (1.0.1).**
This is a known problem, fixed in the next version. **Undo** brings the block back. To delete a file, use **Delete media** in its **⋮** menu instead of the Delete key. → [Media panel and import](/en/media-pool)

## Drawing

**I pressed another button or key in the middle of a line and the line disappeared (1.0.1).**
This is a known problem, fixed in the next version. If, before you lift the pen, you move to another layer (the **↑**, **↓**, **W** and **S** keys too), hide the layer you are drawing on, delete the block you are drawing on, add a frame or press the play button, the line you were drawing disappears, and **Undo** does not bring it back. Finish the line and lift the pen first, and nothing is lost. If your hand keeps touching the screen, turn on [Preferences](/en/preferences) → **Input** → **Canvas touch** → **Ignore all touch**. Moving the view with your fingers is turned off with it. → [Touch and pen](/en/touch-pen)

**Nothing gets drawn.**
- Check that the current layer is one that takes drawings. You can't draw on folders, adjustment layers, SE or camera rows, or on a **reference image layer** that holds a file as it is (rasterize a reference image with **Rasterize** and you can draw on it). → [Layers at a glance](/en/layers)
- If the cell is empty, turn on **Auto-create Frames** in the **Frame** list or make a drawing first with **Frame ＋**.

**Pen pressure doesn't work (Windows).**
In [Preferences](/en/preferences) → **Input** → **Tablet service**, try switching between **Standard** and **Wintab**.

**Pressing the pen's side button gives me the eyedropper.**
That is the default. Change it in [Preferences](/en/preferences) → **Input** → **Canvas**. → [Touch and pen](/en/touch-pen)

**I can't see the previous drawing through.**
Onion skin is turned on **per layer**. Use the onion skin cell on that layer's row, or **Toggle Onion Skin** <span data-k="onion-skin-toggle" data-k-paren></span>. → [Onion skin](/en/onion-skin)

**I dragged a layer or a drawing block and it didn't move.**
The first drag selects. Drag what you selected once more to move it. → [Getting started](/en/start)

**Where are layer lock, the light table and text layers?**
There is no layer lock. See drawings through with the [onion skin](/en/onion-skin), and put letters inside a drawing with the [Text tool](/en/tools?id=text).

**Can one cel hold several layers, like a cel folder in CLIP STUDIO?**
Yes. Attach a **synced attach layer** to the animation layer. It follows the base layer's timing exactly and has a drawing of its own for each cel, so the rough, clean-up, shadow lines and colors stay apart but work as one cel. → [Attach layers](/en/attach-layers)

## Screen

**A panel disappeared / the layout is a mess.**
In **Settings** (⚙) → **Panels**, turn the panel back on or press **Reset workspace layout**. → [Screen and panels](/en/screen)

**I want to change the app's language.**
[Preferences](/en/preferences) → **Language** → **Program language**. The language printed on the timesheet is set separately with **Notation language**.

**I want the same shortcuts as the app I used before.**
In **Settings** → **Keyboard shortcuts**, pick the **Clip Studio based** or **TVPaint based** preset, or bring in that app's shortcut file. → [Shortcuts](/en/shortcuts)

## Playback and sound

**Playback keeps pausing.**
The default playback mode (**Every frame**) waits until each drawing is ready. To keep time while playing, use **Skip frames**; to draw everything first, use **Render first**. → [Playback and recording](/en/playback?id=playback-mode)

**There's no sound.**
Check the **Output** device in [Preferences](/en/preferences) → **Audio**. If "{n} silent" appears during playback, that sound file is missing, still downloading, or in a format that can't be read.

**With wireless earphones, the sound and picture drift apart.**
Line them up with **A/V offset**. → [Playback and recording](/en/playback?id=when-sound-and-picture-drift-apart)

**Recording doesn't work.**
Turn on [Preferences](/en/preferences) → **Audio** → **Allow microphone**, and allow Anicel's microphone permission in the OS settings too.

## Export

**Some movie formats are grayed out.**
That happens when this device's OS doesn't support the codec. If **FFmpeg** is on this computer's PATH, you can export with it. → [Export](/en/export)

**The exported movie has no sound.**
Turn on **Mux the SE mix into the video** under **Audio** in the Sequence tab. Muted SE rows are left out.
