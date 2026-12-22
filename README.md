# Portico

Turn any element of your page into a door. Click it, fly through another world and come out on the next page.

![Flying through a door from one page to another](docs/portico.gif)

**[Walk through the demo](https://koette.com/portico)**

It works between ordinary HTML pages, with no framework and no dependencies. The whole thing is about 8 KB.

## Start

Put the script in the `<head>` of both pages and name a world on a link.

```html
<script src="https://cdn.jsdelivr.net/gh/koettehq/portico@0.1/dist/portico.js"></script>

<a href="/about" data-portico="stars">About us</a>
```

The link shows its world, live. Give it a size and a shape with CSS, as you would with a picture.

| Attribute | What it does |
|---|---|
| `data-portico="stars"` | Makes the element a door onto that world. If it is a link, or sits inside one, following it flies through |
| `data-through="#poster"` | On a link: fly through another element |
| `data-world="water"` | On a link: use another world for the flight |

Load it in the head without `defer`: that is how the next page is covered before it appears.

## In an app

```bash
npm install koettehq/portico
```

```ts
import { open, travel } from "porticojs";

open(poster, "clouds"); // shows a world inside an element, returns a function that removes it

await travel({
  door: poster,
  to: () => router.push("/work"), // an address, or a function that changes the page
});
```

`travel` keeps flying until the function you pass has finished, then lands. If it throws, you land anyway and get the error.

| Option | Default | |
|---|---|---|
| `door` | a small opening in the middle | The element to fly into. Rounded and circular ones work |
| `world` | the one the door shows | A name, or the source of your own |
| `duration` | `1150` | Milliseconds to reach full speed |
| `to` | | Where to go |

## Worlds

`stars`, `clouds`, `hall`, `water` and `ember` are included. A world is one GLSL function that returns a colour:

```ts
import { worlds } from "porticojs";

worlds.dusk = `
  vec3 world(vec2 q, float time, float travel, float warp) {
    return mix(vec3(0.9, 0.4, 0.3), vec3(0.1, 0.1, 0.3), length(q));
  }`;
```

`q` is centred on the door. `travel` grows as you move forward, and `warp` goes from 0 to 1 at full speed. `hash`, `noise`, `fbm` and `turn` are there to use. The five built-in worlds are in [`src/worlds.ts`](src/worlds.ts).

## It stays out of the way

- People who ask for less motion get a plain link. So does anyone without WebGL.
- Opening in a new tab, downloads, links to other sites and the Back button work as they always do.
- Doors draw only while they are on screen, and all of them share one WebGL context.

## Good to know

- The flight moves `<body>`, and holds fixed elements in place while it lasts.
- A page with a very large layout may drop frames on slow phones while it grows.
- Elliptical corners, such as `border-radius: 50%` on a long rectangle, become circular ones in flight.

## Work on it

```bash
npm install
npm run dev
npm test
```

## Licence

[MIT](LICENSE). The demo uses the fonts Outfit and Unbounded, under the SIL Open Font License. Made by [Koette](https://koette.com).
