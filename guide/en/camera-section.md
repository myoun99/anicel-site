# Camera, direction, transition

The **CAM** section at the top of the timeline handles camerawork and scene changes. From the top, the order **camera · transition · direction** is fixed. All three go straight into the CAM column of the [timesheet](/en/sheets). The camera and transitions also go onto the [conte sheet](/en/sheets) in real time.

![](img/timeline-cut2.png)

## Camera

A row that every cut has by itself, one each (named **Camera**). Select the camera row and the canvas switches to moving the camera.

### Moving it

- Set the camera's **Position · Scale** (zoom) **· Rotation** with keys. Open the row and the three become separate lanes. The canvas, playback and export all move with it.
- Drag or turn the camera frame directly on the canvas, and a key appears on that frame too.
- Keys are placed only inside that cut's frames. Shorten a cut and its end pushes each key it meets; it stops when only as many frames as keys are left.
- A key's speed (In · Out: Linear · Ease · Fast · Smooth · Hold) and **Influence**, and a position key's **Path** (Linear · Bezier · Continuous Bezier · Auto Bezier) and **Roving**, are set in the key edit window. → [Effects and transform](/en/effects?id=key-edit-window)
- Bend a Bezier path with its handles on the canvas.
- The **Graph** button in the camera row's Blend cell shows the **Value · Speed** graphs.

### Instructions written for you

Between two keys, if the camera gets bigger, **T.U** is written on the camera row; if it gets smaller, **T.B**; if only its position moves, **PAN**; if it only turns, **回転** — and they go on the timesheet too (a move that also turns is written after 回転, as in "回転 T.B"). Nothing is written where it doesn't move.

### Camera view and camera path

- The camera row's **eye** = camera view (the same as **Camera view** next to the play button). Turn it on to darken everything outside the camera frame; the **opacity** beside it is how dark.
- The **Camera path** button in the camera row's Blend cell draws the camera's route on the canvas.

| Item | Contents |
|---|---|
| Show | Off · **Space** (the route) · **Space + time** (a dot on the route for each frame) |
| Range | **All keys** · **Around playhead** |
| Dots every | How many frames apart the dots go |
| Either side | With Around playhead, how many frames before and after |

- Turn off the camera row's **FX** cell, and export and playback skip the camerawork (the camera frame stays put).
- The camera frame's size is set in **Settings** (⚙) → **Project settings** → **Camera** (shared by the whole project). → [Project settings](/en/settings)

### The camera on the conte panel :id=storyboard-camera

The **Camera** row of the [conte panel](/en/storyboard) lays the cameras of every cut of the track along the film's time, in one row (the timeline shows only the cut you stand on).

- Each cut is drawn only within its own frames (and the overlap an O.L needs); keys outside them are not drawn. The dotted line between cuts is where each is cut off.
- Press the row and that cut's camera is picked, and the playhead moves to that frame. Move it with the camera frame on the canvas — drag inside to move, a corner to zoom, outside to turn — and the key lands on that frame.
- Double-click works as on the timeline: an empty cell makes a key, a key opens.
- Select a range of keys and drag it. It moves only inside the cut where you started and never crosses into the next.
- The lanes (position · size · rotation …) open here too; their values are the cut you stand on.
- The instructions written (**PAN** · **T.U** · **T.B** · **回転**) are the timeline's.
- During an O.L the row splits in two: the outgoing cut above, the incoming one below, and the key line bends between the two.

## Transition

A row with **one per track** (named **Transition**). It puts scene changes between cuts.

| Mark | Meaning |
|---|---|
| FI · FO | Fade in from black · fade out to black |
| WI · WO | From white · to white |
| O.L | Changes by overlapping the previous cut (overlap) |

- Change the kind with **Edit** <span data-k="edit-instance" data-k-paren></span> and the length by dragging the block's end. It shows as is on the canvas, in playback and in export.
- The transition row's **eye** is whether the fades play. You can't rename, delete or move it.
- O.L spans two cuts, so you edit it on the [Conte panel](/en/storyboard).

## Direction

A row where you write camera instructions such as **PAN · FIX · T.U** as blocks (named **Direction 1** …; one or more per cut). It is notation for the sheet, so it doesn't move the picture.

- Make a block and open the **New instruction / Edit instruction** window with **Edit**.

| Item | Contents |
|---|---|
| Instruction (mark) | FIX · PAN · SL · Follow · T.U · T.B · Q T.U · Q T.B … |
| Name | When blank, the instruction's name |
| Strength | Only on Blur · DF · FOG · S.I: Weak · Medium · Strong. Once picked, the timeline and the sheet read like "DF(強)" |
| Start name (A) · End name (B) | What is written at A ⊢──⊣ B on the sheet (e.g. a PAN's start and end positions) |

- Add or change instructions with **Edit instructions** (name · icon · color · how it is drawn).
- You can draw on a direction row too. Onion skin works there as well.
- Direction rows can change order with each other. They are linked across [linked cuts](/en/linked-cuts) too: the drawings and the instruction (its start and end names included) are shared, the timing is each cut's own.
