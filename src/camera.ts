/** Everything here is plain arithmetic in screen pixels, so it can be tested without a browser. */

export type Box = { x: number; y: number; w: number; h: number };
export type View = { w: number; h: number };
/** Corner radii: top left, top right, bottom right, bottom left. */
export type Corners = [number, number, number, number];
export type Shot = { scale: number; x: number; y: number; box: Box };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));

/** Distance from a point to a box with rounded corners, negative inside. A corner may be taller than half the box. */
export function distance(px: number, py: number, box: Box, corners: Corners) {
  const x = px - box.x, y = py - box.y;
  let d = Math.max(-x, x - box.w, -y, y - box.h);
  for (let i = 0; i < 4; i++) {
    const r = corners[i], right = i === 1 || i === 2, low = i > 1;
    const cx = right ? x - (box.w - r) : r - x, cy = low ? y - (box.h - r) : r - y;
    if (r && cx > 0 && cy > 0) d = Math.max(d, Math.hypot(cx, cy) - r);
  }
  return d;
}

const grown = (box: Box, view: View, scale: number): Box => ({
  x: (view.w - box.w * scale) / 2, y: (view.h - box.h * scale) / 2, w: box.w * scale, h: box.h * scale,
});

/** How much closer the camera must get before the door covers the whole screen. */
export function closeUp(box: Box, view: View, corners: Corners) {
  let scale = Math.max(view.w / box.w, view.h / box.h);
  for (let i = 0; i < 40; i++) {
    const wide = corners.map(r => r * scale) as Corners;
    const door = grown(box, view, scale);
    const inside = [[0, 0], [view.w, 0], [view.w, view.h], [0, view.h]].every(([x, y]) => distance(x, y, door, wide) < -2);
    if (inside) break;
    scale *= 1.08;
  }
  return Math.max(1.02, scale);
}

/** Speed builds up like someone leaning into a run. */
export const push = (t: number) => clamp(t) ** 1.9;

/** Shifts `at` so that a side as long as `long`, starting at `from`, never leaves the window uncovered. */
const within = (at: number, from: number, long: number, window: number) =>
  long < window ? at : Math.min(-from, Math.max(window - from - long, at));

/**
 * Where the camera is at `t` (0 to 1) on its way through the door. `scale`, `x`
 * and `y` move the page. `sheet` is the page itself: the camera never looks past
 * its edges, so a door in a corner reaches the middle only once we are close.
 */
export function approach(box: Box, view: View, full: number, t: number, sheet?: Box): Shot {
  const scale = full ** push(t);
  const aim = smooth(t / 0.75);
  const fromX = box.x + box.w / 2, fromY = box.y + box.h / 2;
  let cx = fromX + (view.w / 2 - fromX) * aim;
  let cy = fromY + (view.h / 2 - fromY) * aim;
  if (sheet) {
    cx = fromX * scale + within(cx - fromX * scale, sheet.x * scale, sheet.w * scale, view.w);
    cy = fromY * scale + within(cy - fromY * scale, sheet.y * scale, sheet.h * scale, view.h);
  }
  return {
    scale, x: cx - fromX * scale, y: cy - fromY * scale,
    box: { x: cx - (box.w * scale) / 2, y: cy - (box.h * scale) / 2, w: box.w * scale, h: box.h * scale },
  };
}

/** The way out: an opening on the new page grows until nothing else is left. */
export function emerge(view: View, full: number, t: number): Shot {
  const k = 0.03 * (full / 0.03) ** (1 - (1 - clamp(t)) ** 1.7);
  const scale = 1 - 0.22 * (1 - smooth(t)) ** 2;
  const w = view.w * k, h = view.h * k;
  return {
    scale, x: (view.w / 2) * (1 - scale), y: (view.h / 2) * (1 - scale),
    box: { x: (view.w - w) / 2, y: (view.h - h) / 2, w, h },
  };
}

/** Reads a computed border radius such as "50%" or "12px 8px", and shrinks it as CSS does when it does not fit. */
export function readCorners(values: string[], w: number, h: number): Corners {
  const radii = values.map(value => {
    const first = value.split(" ")[0];
    const n = parseFloat(first) || 0;
    return first.endsWith("%") ? (n / 100) * Math.min(w, h) : n;
  }) as Corners;
  const [tl, tr, br, bl] = radii;
  const fit = Math.min(1, w / (tl + tr || 1), w / (bl + br || 1), h / (tl + bl || 1), h / (tr + br || 1));
  return radii.map(r => r * fit) as Corners;
}
