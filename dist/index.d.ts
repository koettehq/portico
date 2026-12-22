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
/** Shows a world inside an element, live. Returns a function that takes it away. */
export declare function open(target: Element, world?: string): () => void;
/** Flies into a door and comes out on the next page. Resolves once you have landed. */
export declare function travel({ door, world, duration, to }: Options): Promise<void>;
/** Finishes a trip that began on the page before. Call it as early as you can. */
export declare function resume(): Promise<void>;
