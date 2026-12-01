// types for whales.js (the WHALES mark engine, opening animation and footer art)
export function logoFontsReady(): Promise<void>;
export function logoSVG(kind: 'mark' | 'inline' | 'stack' | 'markword' | 'cosmos' | 'flock' | 'dive' | 'w', theme?: 'light' | 'dark'): string;
export type TeaserScene = { bg1: string, bg2: string, bg3: string, ink: string, disc: string, gov: string, accent: string, glow?: boolean, light: boolean };
export function mountTeaser(root: HTMLElement, scene?: TeaserScene | null): () => void;
export function mountFootArt(canvas: HTMLCanvasElement): () => void;
export function setBrandColors(c: { p: string, s: string, a: string } | null): void;
