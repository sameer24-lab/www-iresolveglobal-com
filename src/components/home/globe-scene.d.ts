export interface GlobeScene {
  /** Done when the first picture is on the screen. */
  shown: Promise<void>;
  /** 0 = the opening, 1 = the end of the story. */
  setProgress(p: number): void;
  /** Where the free space between the headline and the text starts and ends, in pixels. */
  setSpace(top: number, bottom: number): void;
  setPointer(x: number, y: number): void;
  dispose(): void;
}
export function createGlobe(canvas: HTMLCanvasElement, options?: { light?: boolean }): GlobeScene;
