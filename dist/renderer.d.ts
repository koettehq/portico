import type { Box, Corners } from "./camera";
export type Frame = {
    width: number;
    height: number;
    ratio: number;
    /** The point of the world we look at, in the same pixels as the frame. */
    centre: [number, number];
    unit: number;
    time: number;
    travel: number;
    warp: number;
    side: 1 | -1 | 0;
    box?: Box;
    corners?: Corners;
};
/** One canvas draws every world. Doors copy from it; in flight it covers the screen itself. */
export declare class Renderer {
    readonly canvas: HTMLCanvasElement;
    private gl;
    private programs;
    constructor();
    get ready(): boolean;
    private prepare;
    /** `world` is a name from the list or the source of a world() function. */
    private use;
    draw(world: string, f: Frame): boolean;
}
