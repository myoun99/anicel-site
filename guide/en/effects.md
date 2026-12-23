# Effects and transform

![](img/lanes.png)

Press **▸** on a layer row to open that layer's **lanes**. One lane is one value; put **keys** (◆) on a lane and that value changes over time.

## Transform

Animation · storyboard · image · folder layers have it. On an SE layer it sits inside **Name Tag**.

- **Rotation** has two boxes, turns and degrees (450° = **1x** · **+90.00°**). Dragging round the dial in front of them turns it too.
- Turn on **Separate Dimensions** on the **Position** lane and it becomes **X Position** and **Y Position**, each with keys and easing of its own. Turn it off and they are one again. The camera's and the name tag's position have it too.
- On the right of the head row: **Graph** · **Reset** (values back to where they started; the keys stay) · **fx** (bypass / apply).
- Grab that layer with the transform tool to change its position, size and rotation by hand on the canvas.
- Stand on a transform or effect row and the canvas shows the path its keys travel (position · anchor point · an effect's center); bend it by its handles. How paths are shown is set in **Fx** → **Fx settings**, under **Motion path**, with the same choices as the [camera path](/en/camera-section).

## Effects

![](img/menu-effects.png ':size=304')

Select a layer and add effects from the timeline's **Fx** button. The list is **Presets** · **Audio** · **Video**, and **Video** is sorted as After Effects sorts it (**Blur & Sharpen** · **Color Correction** · **Generate** · **Keying** · **Text**). On the [Conte panel](/en/storyboard), the Conte row (and its attach rows) takes them from the same button — put one on the Conte row and it appears in every cut of that track that has a conte.

| Effect | Values |
|---|---|
| **Brightness & Contrast** | Brightness · Contrast (−100–100) |
| **Hue/Saturation** | Master Hue (−180–180°) · Master Saturation · Master Lightness |
| **Change Color** | Changes only the parts close to the color you pick · Hue Transform · Lightness Transform · Saturation Transform · Color To Change · Matching Tolerance · Matching Softness · Match Colors (Using RGB / Using Hue / Using Chroma) · Invert Color Correction Mask |
| **Change to Color** | Turns the parts close to one color into another · From · To · Change · Change By · Hue Tolerance · Lightness Tolerance · Saturation Tolerance · Softness |
| **Tint** | Maps the black and the white to two colors · Map Black To · Map White To · Amount to Tint |
| **Fill** | Fills what is drawn with one color · Color · Opacity |
| **Gaussian Blur** | Blurriness · Blur Dimensions (Horizontal and Vertical / Horizontal / Vertical) · **Border Type** |
| **Radial Blur** | Amount · Type (**Spin** / **Zoom**) · Center (drag the cross on the canvas) · Antialiasing (Best / Draft) · Border Type |
| **Directional Blur** | Direction (angle) · Blur Length · Border Type |
| **Camera Lens Blur** | Blur Radius (0–500) · Shape (Triangle – Decagon; Square at first) · Roundness · Aspect Ratio · Rotation · Diffraction Fringe (a ring bright only at its edge) · Border Type · Blur Map Layer |
| **Linear Color Key** | Key Operation (**Key Colors**: erases the chosen color / **Keep Colors**: brings back the chosen color from what the key just before it erased) · key color (blue at first) · Tolerance |
| **Mask** | Shows only the picture inside the shape you draw · **Shape** (Rectangle · Ellipse · Regular Polygon · Polygon · Lasso) · **Draw** (press it, then draw on the canvas) · Mask Feather · Mask Expansion · Mask Opacity · Inverted · Mode (Add / Subtract / Intersect) |
| **Cel Number** | Stamps a cel number (A1 …) on the drawing, except where the block is headed by an in-between mark (○ · ●) · Position · Scale · Ink (animation · storyboard · image only) |

- **Border Type**: what a blur reads past the paper — **Black** (empty) · **Replicate** (the edge pixels drawn out) · **Reflect** (a mirror image) · **Wrap Around** (the opposite side).
- **Effect Opacity**: the last value of every effect from Brightness & Contrast to Linear Color Key. The lower it is, the more of the picture before the effect is mixed in.
- **Presets**: select the effects' head rows and press **Add a preset of the selected effects** in **Fx** → **Presets** → **Manage presets**. From then on, its name in **Presets** puts them on the current row. Presets work in every project and can be shared as files (`.anipreset`).
- They apply in order from the top. You can change the order freely.
- The **fx** cell on a layer row bypasses / applies all of that layer's effects at once.
- To remove one, select its head row and press **Delete**.
- The button right of **fx** on a head row (**Rasterize**) bakes that effect into the drawing just as it shows, together with the effects that are on above it. On the transform's head row it bakes every effect that is on plus the transform; it can't be pressed when it would change nothing.
- Open an FX plugin file (`.anifx`) with **Project** → **Open File** or drop it onto the window, and the **Install FX plugin** window appears; press **Install** and the plugin is listed under **Plugins on this device** at the end of **Fx** → **Video**. To remove it, use that row's bin button (**Delete plugin**). To make one, see [Making FX plugins](/en/fx-plugins).
- To put one on every layer below, use an [adjustment layer](/en/adjustment-layers).
- Camera and transition rows have none. [Attach layers](/en/attach-layers) follow the base layer's transform and effects (attach layers on a storyboard layer have their own).
- **Layer FX** in [Export](/en/export): FX on / Basic only / FX off.

## Making keys

- Press **◆** on a lane at the playhead's frame and a key appears with the value there (press it again to remove it).
- On a lane that has keys, dragging the value, typing a number with the pencil button, or dragging a handle on the canvas also makes a key on that frame.
- Selecting a lane cell and pressing **Frame ＋** makes one too.
- Drag a key to move it in time. Copy · paste · delete work as for drawing blocks.

## Key edit window

![](img/key-edit.png ':size=400')

Select a key and press **Edit** <span data-k="edit-instance" data-k-paren></span>, or double-click the key.

| Item | |
|---|---|
| Name | Shared between linked cuts |
| In · Out | The speed coming in from the previous key · going out to the next. **Smooth** passes through without a corner, at the speed the keys on either side set · **Hold** keeps the value until the next key |
| Influence | How much of the span the change in speed covers |
| Path · Roving (position keys) | The way between keys · frees the key's time to pass at an even speed (not the first and last keys) |

The shape of the key mark changes with the speed you choose.

## Graph

![](img/lane-graph.png)

The **Graph** button on a head row or a lane opens it under the lane.

- **Value / Speed**: switch between the value curve and the speed curve.
- Drag keys to move their value and time; use the handles to adjust the easing. The handles show once you select a key. Where both sides pass through a key at one speed, its two handles move together; hold <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> as you grab one to move that side alone. With <kbd class="k-pc">Shift</kbd><kbd class="k-mac">⇧</kbd>, a handle stays level on the value graph, and snaps to zero or to another key's speed on the speed graph.
- **Pen** (when on, press on a curve to add a key — even when it's off, <kbd class="k-pc">Ctrl</kbd><kbd class="k-mac">⌘</kbd>+click) · **Transform box** (moves and stretches the selected keys with a box) · **Snap** · **Enlarge**.
- Drag a corner or side of the **Transform box** to stretch the selected keys. <kbd class="k-pc">Shift</kbd><kbd class="k-mac">⇧</kbd> = keep the proportions from a corner · <kbd class="k-pc">Ctrl</kbd><kbd class="k-mac">⌘</kbd> = stretch about the anchor point in the box (drag the point to move it). Drag a corner with <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> to move that corner alone, with <kbd class="k-pc">Ctrl+Alt</kbd><kbd class="k-mac">⌘⌥</kbd> to taper that side open or closed, and with <kbd class="k-pc">Ctrl+Alt+Shift</kbd><kbd class="k-mac">⌘⌥⇧</kbd> to move that whole side up or down.
- Drag an empty part to select the keys inside the box.
- **Pin to every graph**: keeps that lane overlaid while you look at other graphs.
