/** Writes the five rooms. They are real pages, so the demo shows real navigation. */
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

const rooms = {
  stars: { title: "Eight kilobytes, and nothing else.", text: "Portico has no dependencies. It draws every world with one small WebGL program, and it rests when no door is on screen.", next: ["clouds", "arch"], back: "round" },
  clouds: { title: "You have just changed page.", text: "This is another document, with its own address. Portico hands the flight over from one page to the next, so nothing flashes in between.", next: ["hall", "slab"], back: "small" },
  hall: { title: "Any shape will do.", text: "Tall, round, arched or tiny: a door takes the size and the corners of its element. You leave through the same shape you came in by.", next: ["water", "round"], back: "arch" },
  water: { title: "It knows when to stay still.", text: "People who ask for less motion get a plain link. So do those who open a new tab or whose browser has no WebGL. The Back button works as always.", next: ["ember", "low"], back: "slab" },
  ember: { title: "Bring your own fire.", text: "A world is one GLSL function. Write yours, give it a name and use it like the others.", next: ["stars", "small"], back: "round" },
};
// `node demo/rooms.mjs <folder> <base>`: with a base such as /portico the pages can live under any address.
const out = process.argv[2] ?? "demo/dist", base = process.argv[3];
const place = html => base ? html
  .replace(/(href|src)="(style\.css|portico\.js|\w+\.html)"/g, `$1="${base}/$2"`)
  .replace(/href="\.\/"/g, `href="${base}"`) : html;
await mkdir(out, { recursive: true });
for (const [name, { title, text, next: [to, shape], back }] of Object.entries(rooms)) {
  await writeFile(`${out}/${name}.html`, place(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Portico</title>
  <meta name="description" content="${text}">
  <meta name="robots" content="noindex">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M5 30V15a11 11 0 0 1 22 0v15z' fill='%2315243b'/%3E%3Cpath d='M10 30V15a6 6 0 0 1 12 0v15z' fill='%235d8fe8'/%3E%3C/svg%3E">
  <link rel="stylesheet" href="style.css">
  <script src="portico.js"></script>
</head>
<body class="room" data-room="${name}">
  <div class="bar"><a href="./"><strong>Portico</strong></a><nav><a href="https://github.com/koettehq/portico" target="_top">GitHub</a></nav></div>
  <main>
    <div class="say"><h1>${title}</h1><p>${text}</p></div>
    <div class="ways">
      <figure class="${back}"><a class="door" href="./" data-portico="${name === "clouds" ? "stars" : "clouds"}" aria-label="Back to the street"></a><figcaption>Back</figcaption></figure>
      <figure class="${shape}"><a class="door" href="${to}.html" data-portico="${to}" aria-label="Next room"></a><figcaption>Next room</figcaption></figure>
    </div>
  </main>
</body>
</html>
`));
}
await writeFile(`${out}/index.html`, place(await readFile("demo/index.html", "utf8")));
for (const file of ["style.css", "fonts"]) await cp(`demo/${file}`, `${out}/${file}`, { recursive: true });
await cp("dist/portico.js", `${out}/portico.js`);
