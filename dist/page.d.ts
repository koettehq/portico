import type { Box, Shot } from "./camera";
/**
 * Moves the whole page as if it were one picture. A transform on <body> would
 * make fixed elements jump, so while it lasts they are held where they were.
 */
export declare class Page {
    private pinned;
    private saved;
    private origin;
    /** The whole document as it lies on screen before it moves. <body> alone leaves out its margins. */
    sheet: Box;
    private lens;
    /** Phones zoom out to fit whatever is wider than the screen. In flight that would shift everything, so it waits. */
    steady(): Promise<void>;
    hold(): void;
    move({ scale, x, y }: Shot): void;
    release(): void;
}
