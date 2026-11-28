# Hatch Backgrounds

25 CSS background patterns for websites: tile, SVG, soft, and funky.
The patterns work with plain HTML or any framework; they have no JavaScript or UI component dependencies.

## Use a background

Copy `src/app/patterns.css` and the four sibling stylesheets (`tile.css`, `svg.css`, `soft.css`, `funky.css`) into your project, then link or import `patterns.css`. You can also import a single collection.

```html
<link rel="stylesheet" href="./patterns.css">
<div class="tile-lines" style="min-height: 200px; --hatch-color: #888; --hatch-scale: 2"></div>
```

Tile, SVG, and soft each include `lines`, `cross`, `dots`, and `steel`.
Funky includes `zigzag`, `waves`, `wavy`, `retro`, `brick`, `plus`, `rings`, `staggered`, and `checker`.
Use the collection prefix, such as `soft-dots` or `funky-waves`.

Adjust `--hatch-scale` on the element to change spacing. Tile and soft also support `--hatch-color` and `--hatch-line`. SVG and funky colors are embedded in their images. SVG and funky scale in whole steps, starting at 1. Give your element a height or content so its background is visible.

## Local demo

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5176. React and Next.js power the demo only.

This demo runs independently. The background styles require no framework.

Repository: https://github.com/e-munn/hatch-backgrounds

Not published to npm.

Mixed motifs: `funky-squiggle-dots`, `funky-waves-dots`, `funky-lines-dots`, and `funky-dashed-dots`.

## Component examples

Button, Badge, and Card retain the original shadcn-based hatch treatments. Copy their source from `src/components/ui` with `hatch-ui.css`, the pattern CSS, Tailwind v4 theme setup from `globals.css`, and the declared Base UI, CVA, and cn dependencies. Background styles remain usable on their own.

## License

No license is granted for original code yet. The included shadcn-derived components retain their upstream MIT notice in `THIRD_PARTY_SHADCN_LICENSE.md`.
