import assert from "node:assert/strict";
import { test } from "node:test";
import { approach, closeUp, distance, emerge, readCorners } from "../src/camera.ts";

const view = { w: 1440, h: 860 }, square = [0, 0, 0, 0];
const corners = [[0, 0], [view.w, 0], [view.w, view.h], [0, view.h]];
const covers = (box, r) => corners.every(([x, y]) => distance(x, y, box, r) < 0);
const near = (a, b, by = 1e-6) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`);

test("a flight starts exactly on the door", () => {
  const door = { x: 200, y: 300, w: 80, h: 140 };
  const shot = approach(door, view, closeUp(door, view, square), 0);
  near(shot.scale, 1); near(shot.x, 0); near(shot.y, 0);
  for (const k of ["x", "y", "w", "h"]) near(shot.box[k], door[k]);
});

test("a flight ends with the door covering the screen, whatever its shape", () => {
  for (const door of [{ x: 10, y: 20, w: 30, h: 30 }, { x: 900, y: 100, w: 300, h: 600 }, { x: 0, y: 0, w: 1400, h: 40 }]) {
    for (const part of [0, 0.2, 0.5]) {
      const r = Array(4).fill(Math.min(door.w, door.h) * part);
      const full = closeUp(door, view, r), { box, scale } = approach(door, view, full, 1);
      assert.ok(covers(box, r.map(v => v * scale)), `${JSON.stringify(door)} with corners of ${part}`);
    }
  }
});

test("the page and the door move as one", () => {
  const door = { x: 200, y: 300, w: 80, h: 140 }, full = closeUp(door, view, square);
  for (const t of [0.1, 0.4, 0.8, 1]) {
    const { scale, x, y, box } = approach(door, view, full, t);
    near(door.x * scale + x, box.x, 1e-6); near(door.y * scale + y, box.y, 1e-6);
  }
});

test("the camera only ever gets closer", () => {
  const door = { x: 700, y: 60, w: 90, h: 90 }, full = closeUp(door, view, square);
  let last = 0;
  for (let t = 0; t <= 1; t += 0.05) { const { scale } = approach(door, view, full, t); assert.ok(scale >= last); last = scale; }
});

test("the way out ends on the page at its true size", () => {
  const { scale, x, y, box } = emerge(view, 1.1, 1);
  near(scale, 1); near(x, 0); near(y, 0); assert.ok(covers(box, square));
});

test("corners follow CSS", () => {
  assert.deepEqual(readCorners(["50%", "50%", "50%", "50%"], 100, 100), [50, 50, 50, 50]);
  assert.deepEqual(readCorners(["12px 8px", "0px", "0px", "0px"], 100, 100), [12, 0, 0, 0]);
  assert.deepEqual(readCorners(["100px", "100px", "0px", "0px"], 100, 300), [50, 50, 0, 0]);
});

test("no gap opens beside the page while it grows", () => {
  const sheet = { x: 0, y: -500, w: 1440, h: 2600 };
  for (const door of [{ x: 20, y: 30, w: 90, h: 90 }, { x: 1300, y: 700, w: 100, h: 150 }]) {
    const full = closeUp(door, view, square);
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const { scale, x, y, box } = approach(door, view, full, t, sheet);
      assert.ok(sheet.x * scale + x <= 1e-6 && (sheet.x + sheet.w) * scale + x >= view.w - 1e-6, `sides at ${t}`);
      assert.ok(sheet.y * scale + y <= 1e-6 && (sheet.y + sheet.h) * scale + y >= view.h - 1e-6, `top and bottom at ${t}`);
      near(door.x * scale + x, box.x, 1e-6);
      if (t > 0.999) assert.ok(covers(box, square), "still ends inside the door");
    }
  }
});

test("a low arch is smooth where its corners meet the sides", () => {
  const arch = { x: 0, y: 0, w: 82, h: 52 }, r = readCorners(["999px", "999px", "0px", "0px"], 82, 52);
  assert.deepEqual(r, [41, 41, 0, 0]);
  assert.ok(distance(1, 26, arch, r) > 0, "still curving at half height");
  assert.ok(distance(1, 45, arch, r) < 0, "straight below the curve");
  near(distance(41, 0, arch, r), 0); near(distance(41, 41, arch, r), -11);
});
