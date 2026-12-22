/** Everything here is plain arithmetic in screen pixels, so it can be tested without a browser. */
export type Box = {
    x: number;
    y: number;
    w: number;
    h: number;
};
export type View = {
    w: number;
    h: number;
};
/** Corner radii: top left, top right, bottom right, bottom left. */
export type Corners = [number, number, number, number];
export type Shot = {
    scale: number;
    x: number;
    y: number;
    box: Box;
};
export declare const smooth: (v: number) => number;
/** Distance from a point to a box with rounded corners, negative inside. A corner may be taller than half the box. */
export declare function distance(px: number, py: number, box: Box, corners: Corners): number;
/** How much closer the camera must get before the door covers the whole screen. */
export declare function closeUp(box: Box, view: View, corners: Corners): number;
/** Speed builds up like someone leaning into a run. */
export declare const push: (t: number) => number;
/**
 * Where the camera is at `t` (0 to 1) on its way through the door. `scale`, `x`
 * and `y` move the page. `sheet` is the page itself: the camera never looks past
 * its edges, so a door in a corner reaches the middle only once we are close.
 */
export declare function approach(box: Box, view: View, full: number, t: number, sheet?: Box): Shot;
/** The way out: an opening on the new page grows until nothing else is left. */
export declare function emerge(view: View, full: number, t: number): Shot;
/** Reads a computed border radius such as "50%" or "12px 8px", and shrinks it as CSS does when it does not fit. */
export declare function readCorners(values: string[], w: number, h: number): Corners;
