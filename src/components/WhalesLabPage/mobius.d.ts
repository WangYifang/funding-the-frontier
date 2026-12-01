// types for mobius.js (the figure-eight Möbius ribbon)
export type RibbonPalette = { disc: string, gov: string, ink: string, dark?: boolean, glow?: boolean, stars?: boolean, line?: number, shadow?: number };
export function mountMobius(stage: HTMLElement, palette?: RibbonPalette): { apply: (p: RibbonPalette) => void, stop: () => void };
