# Color

| | |
|---|---|
| ![](img/icon-rail-group-rail-R1.png ':class=icon :no-zoom') | The top button of the right strip. Front circle = **drawing color**, back circle = **background color** (press it to swap the two) |

| Colour | Palette |
|---|---|
| ![](img/panel-color.png ':class=panel') | ![](img/panel-color-palette.png ':class=panel') |

- **Colour** — **⋮** at the top right sets how you pick: **Wheel** (the ring picks the hue, the triangle saturation and brightness) · **Square** (the strip picks the hue, the square saturation and brightness) · **RGB bars** · **HSV bars**. Whichever you use, the **recent** 10 colors and the **default palette** sit under it.
- Press the hex or R · G · B number on the bottom row to type it.
- **Palette** — press a slot for its color; **press an empty slot and the current color goes into it**. Drag a slot to move it. **−** removes the current colour; **⋯** holds **Rename** · **Make default** (the palette under the **Colour** tab) · **Duplicate** · **Export** · **Delete**.
- Press a palette's name to fold or unfold it; drag the name to change the order of the palettes. Turn on the lock left of **−** (**Lock the palette**) and a press only picks a colour (no putting in, moving or removing), and a row with no colour takes no room.
- **Recent** — the colors your strokes used, newest first.

## Picking up a color from elsewhere

- Use the [Eyedropper](/en/tools?id=eyedropper) <span data-k="tool-eyedropper" data-k-paren></span>, or hold <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> while drawing and press the canvas.
- The pen's side button and the right mouse button are the eyedropper by default too (to change that: [Preferences](/en/preferences) → **Input**).
- In a window that picks a color, turn on the **Eyedropper** button at the top and press the canvas to take the color there, with the window still open.

## Changing the colors of drawings you already made

Use **Color Edit** in the timeline's Shared pill to change the drawings of the selected range all at once. → [Timeline](/en/timeline)

| Item | What it does |
|---|---|
| Replace Target Color | Turns only the color picked in the row's swatch into the current color (with a tolerance) |
| Replace All Colors | Turns all the drawing's colors into the current color (transparency stays — for changing line color) |
| Delete Color · Keep Color | Erases only the parts in the current color, or erases everything but the current color (with a tolerance) |
| Clear Pixels | Empties the drawing |
| Binarize | Removes semi-transparent edges — at or above the threshold becomes opaque, below it transparent (colors stay) |
| Cut Pixels · Copy Pixels · Paste Pixels Above · Paste Pixels Below | Moving pixels drawing by drawing |

On the Binarize · Replace Target Color · Delete Color · Keep Color rows, turn on **Preview** right of the value bar to see the result on the canvas before you run it. Only one preview is on at a time, and closing the menu turns it off.
