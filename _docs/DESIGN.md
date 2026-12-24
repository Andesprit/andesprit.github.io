# Design

The page is a mountain range. The first screen is the view from a lookout: every peak is a product,
with its name on it. Then you walk down, layer by layer, and every layer holds one product you can touch.

## Rules
1. **Yellow means "you can touch this".** Nothing else is yellow. Something marked but not touchable is mint.
2. **One idea per product.** The live piece shows what the product does for you, not how its screen looks.
3. **It moves once, then waits.** A piece shows itself one time when you reach it. After that only you move it.
   With reduced motion it stands still, and every still picture already shows the result.
4. **Say it short.** Two sentences per product, then one link. The link says what happens next.
5. **Made-up examples say so.** Every piece with invented names, prices or foods says "An example." beside the yellow point.
6. **The range remembers.** Touching a product puts a red flag on its peak, kept only in that browser (`flags`).
   When all are up, the sun sets once (`evening`). No points, no counter, no message.

7. **The mountains answer.** Beside "What do you need?", up to three peaks rise with the nearest products and services, each with one true reason.
   When nothing is near, the page says so.

## Parts
- Colours, fonts and sizes: the first block of `site.css`. `forest` and `night` are dark layers, `mist` and `sky` pale ones.
- Type: Archivo Expanded for names, Alegreya Sans for reading.
- The sun is the day and night switch. In both, the weakest text colour pair is 5.3 to 1.
- Ridges are drawn by `scripts/range.mjs` from a fixed seed, so a build always gives the same mountains.
- `wide` products fill the layer, `side` ones stand beside their text, `half` ones share a layer in pairs.

## Not here
Cards in a grid, carousels, menus, small labels above titles, gradients behind text, entry animations that hide text.
