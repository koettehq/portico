import { approach, closeUp, emerge, push, readCorners, type Box, type Corners } from "./camera";
import { Page } from "./page";
import { Renderer } from "./renderer";
import { worlds } from "./worlds";

export { worlds };
export type Options = {
  /** The element to fly into. Without one, a small door opens in the middle of the window. */
  door?: Element | null;
  /** A name from `worlds`, or the GLSL source of your own. Defaults to the one the door shows. */
  world?: string;
  /** Milliseconds from the first step to full speed. */
  duration?: number;
  /** Where to go: an address, or a function that changes the page and may return a promise. */
  to: string | (() => unknown);
};

const KEY = "portico";
const EXIT_MS = 950;
const now = () => performance.now();
const pause = (ms: number) => new Promise<void>(done => setTimeout(done, ms));
const frames = (n: number) => new Promise<void>(done => { const step = () => (n-- ? requestAnimationFrame(step) : done()); step(); });
/** The window. In flight the canvas is the best ruler: phones report other sizes when a page is wider than the screen. */
const view = () => {
  const ruler = flying && renderer?.canvas.isConnected ? renderer.canvas : document.documentElement;
  return { w: ruler.clientWidth || innerWidth, h: ruler.clientHeight || innerHeight };
};
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

let renderer: Renderer | null = null;
const machine = () => (renderer ??= new Renderer());

// One clock for every door and every flight, so a world never jumps when you enter it.
const clock = { time: 0, travel: 0, last: 0, tick(at: number, speed = 0.04) {
  const dt = clock.last ? Math.min(0.05, (at - clock.last) / 1000) : 0;
  clock.last = at;
  clock.time += dt;
  clock.travel += dt * speed;
} };

/* ---------- Doors that show their world ---------- */

type Door = { el: HTMLElement; world: string; canvas: HTMLCanvasElement; ink: CanvasRenderingContext2D; seen: boolean; drawn: boolean };
const doors = new Map<Element, Door>();
let loop = 0;
let flying = false;

const watcher = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) { const door = doors.get(target); if (door) door.seen = isIntersecting; }
  wake();
}, { rootMargin: "80px" });

function show(door: Door) {
  const width = door.el.clientWidth, height = door.el.clientHeight;
  if (!width || !height) return false;
  const { w, h } = view(), ratio = Math.min(devicePixelRatio || 1, 1.5);
  if (!machine().draw(door.world, { width, height, ratio, centre: [width / 2, height / 2], unit: Math.min(w, h), time: clock.time, travel: clock.travel, warp: 0, side: 0 })) return false;
  const from = machine().canvas;
  if (door.canvas.width !== from.width || door.canvas.height !== from.height) { door.canvas.width = from.width; door.canvas.height = from.height; }
  door.ink.drawImage(from, 0, 0);
  return (door.drawn = true);
}
/** In flight, lights the doors of the page we are about to reach, one per frame. Call it before drawing the flight. */
function prepareDoor() {
  for (const door of doors.values()) if (door.seen && !door.drawn && show(door)) return;
}
function paint(at: number) {
  loop = 0;
  if (flying) return;
  clock.tick(at);
  const still = calm();
  let more = false;
  for (const door of doors.values()) if (door.seen && !(still && door.drawn) && show(door)) more ||= !still;
  if (more) wake();
}
function wake() { if (!loop && !flying && !document.hidden) loop = requestAnimationFrame(paint); }

/** Shows a world inside an element, live. Returns a function that takes it away. */
export function open(target: Element, world = "stars"): () => void {
  const el = target as HTMLElement;
  close(el);
  if (!machine().ready) return () => {};
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:-1;border-radius:inherit;pointer-events:none";
  const style = getComputedStyle(el);
  if (style.position === "static") el.style.position = "relative";
  el.style.isolation = "isolate";
  el.style.overflow = "hidden";
  el.prepend(canvas);
  doors.set(el, { el, world, canvas, ink: canvas.getContext("2d")!, seen: !watcher, drawn: false });
  watcher ? watcher.observe(el) : wake();
  return () => close(el);
}
function close(el: Element) {
  const door = doors.get(el);
  if (!door) return;
  door.canvas.remove();
  watcher?.unobserve(el);
  doors.delete(el);
}

/* ---------- The flight ---------- */

const page = new Page();
const stop = (event: Event) => event.preventDefault();

function cover() {
  const { canvas } = machine();
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;margin:0;display:block";
  document.documentElement.append(canvas);
  for (const kind of ["wheel", "touchmove"]) addEventListener(kind, stop, { passive: false });
  flying = true;
}
function uncover() {
  for (const kind of ["wheel", "touchmove"]) removeEventListener(kind, stop);
  machine().canvas.remove();
  page.release();
  flying = false;
  clock.last = 0;
  wake();
}

/** Calls `draw` with 0 to 1 over `ms`, skipping time while the tab is hidden. */
function play(ms: number, draw: (t: number, at: number) => void) {
  return new Promise<void>(done => {
    let spent = 0, last = now();
    const step = () => {
      const at = now(), took = at - last;
      // A hidden tab stops drawing: its time does not count. A slow device's does, or it would fly forever.
      spent += Math.min(250, took);
      last = at;
      if (took > 34 && took < 1000) ease = Math.max(0.4, ease * 0.85);
      draw(Math.min(1, spent / ms), at);
      spent < ms ? requestAnimationFrame(step) : done();
    };
    requestAnimationFrame(step);
  });
}

let cruise = 0;
/** Keeps flying at full speed while the next page gets ready. */
function hover(world: string) {
  const step = () => {
    clock.tick(now(), 0.9);
    prepareDoor();
    const { w, h } = view();
    machine().draw(world, { width: w, height: h, ratio: sharp(), centre: [w / 2, h / 2], unit: Math.min(w, h), time: clock.time, travel: clock.travel, warp: 1, side: 0 });
    cruise = requestAnimationFrame(step);
  };
  step();
}
const land = () => cancelAnimationFrame(cruise);
// Moving fast hides detail, so the flight can be a little softer than the doors, and softer still on a slow device.
let ease = 1;
const sharp = () => Math.min(devicePixelRatio || 1, 1.25) * ease;

async function depart(door: Element | null | undefined, world: string, duration: number) {
  flying = true;
  await page.steady();
  cover();
  const { w, h } = view();
  let box: Box = { x: w * 0.46, y: h * 0.42, w: w * 0.08, h: h * 0.16 };
  let corners: Corners = [0, 0, 0, 0];
  if (door) {
    const r = door.getBoundingClientRect(), css = getComputedStyle(door);
    if (r.width > 1 && r.height > 1) {
      box = { x: r.left, y: r.top, w: r.width, h: r.height };
      corners = readCorners([css.borderTopLeftRadius, css.borderTopRightRadius, css.borderBottomRightRadius, css.borderBottomLeftRadius], r.width, r.height);
    }
  }
  const full = closeUp(box, { w, h }, corners), unit = Math.min(w, h);
  page.hold();
  const sheet = page.sheet;
  await play(duration, (t, at) => {
    const speed = push(t), shot = approach(box, { w, h }, full, t, sheet);
    clock.tick(at, 0.04 + 0.86 * speed);
    page.move(shot);
    machine().draw(world, {
      width: w, height: h, ratio: sharp(), centre: [shot.box.x + shot.box.w / 2, shot.box.y + shot.box.h / 2], unit,
      time: clock.time, travel: clock.travel, warp: speed, side: 1, box: shot.box, corners: corners.map(r => r * shot.scale) as Corners,
    });
  });
  // The page leaves in the shape it was entered by: a round door opens a round way out.
  const least = Math.min(box.w, box.h);
  return corners.map(r => r / least) as Corners;
}

async function arrive(world: string, shape: Corners) {
  await page.steady();
  const { w, h } = view(), size = { w, h };
  const corners = (box: Box) => shape.map(r => r * Math.min(box.w, box.h)) as Corners;
  let full = 1;
  for (; full < 4; full *= 1.06) { const { box } = emerge(size, full, 1); if (closeUp(box, size, corners(box)) <= 1.021) break; }
  page.hold();
  land();
  await play(EXIT_MS, (t, at) => {
    const shot = emerge(size, full, t), warp = (1 - t) ** 1.5;
    clock.tick(at, 0.04 + 0.86 * warp);
    prepareDoor();
    page.move(shot);
    machine().draw(world, {
      width: w, height: h, ratio: sharp(), centre: [w / 2, h / 2], unit: Math.min(w, h),
      time: clock.time, travel: clock.travel, warp, side: -1, box: shot.box, corners: corners(shot.box),
    });
  });
  uncover();
}

/** Flies into a door and comes out on the next page. Resolves once you have landed. */
export async function travel({ door, world, duration = 1150, to }: Options): Promise<void> {
  if (flying) return;
  const place = world ?? (door && doors.get(door)?.world) ?? "stars";
  const go = () => (typeof to === "string" ? location.assign(to) : to());
  if (calm() || !machine().ready) return void (await go());

  const shape = await depart(door, place, duration);
  hover(place);
  if (typeof to === "string") {
    const next = new URL(to, location.href);
    const elsewhere = next.origin !== location.origin || next.pathname !== location.pathname || next.search !== location.search;
    if (elsewhere) {
      if (next.origin === location.origin) remember({ world: place, shape, time: clock.time, travel: clock.travel, at: Date.now() });
      location.assign(next.href);
      // Still here after a while: the link was a download, or the next page never came.
      await pause(8000);
      forget();
      page.release();
      return arrive(place, shape);
    }
  }
  page.release();
  try { await go(); } finally {
    await frames(2);
    await arrive(place, shape);
  }
}

/* ---------- Between two documents ---------- */

type Trip = { world: string; shape: Corners; time: number; travel: number; at: number };
const remember = (trip: Trip) => { try { sessionStorage.setItem(KEY, JSON.stringify(trip)); } catch { /* storage is off: the next page simply opens */ } };
const forget = () => { try { sessionStorage.removeItem(KEY); } catch { /* same */ } };

/** Finishes a trip that began on the page before. Call it as early as you can. */
export async function resume(): Promise<void> {
  let trip: Trip | null = null;
  try { trip = JSON.parse(sessionStorage.getItem(KEY) ?? "null"); } catch { /* nothing to finish */ }
  forget();
  if (!trip || flying || Date.now() - trip.at > 15000 || calm() || !machine().ready) return;
  clock.time = trip.time + (Date.now() - trip.at) / 1000;
  clock.travel = trip.travel;
  cover();
  hover(trip.world);
  if (document.readyState === "loading") await new Promise(done => document.addEventListener("DOMContentLoaded", done, { once: true }));
  await Promise.race([document.fonts?.ready, pause(500)]);
  await frames(2);
  await arrive(trip.world, trip.shape);
}

if (typeof window !== "undefined") {
  document.addEventListener("visibilitychange", wake);
  addEventListener("resize", () => { for (const door of doors.values()) door.drawn = false; wake(); });
  // Coming back with the browser's Back button can restore the page as it was mid-flight.
  addEventListener("pageshow", event => { if (event.persisted) { land(); forget(); uncover(); } });
}
