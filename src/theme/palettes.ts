// Site-wide colour palettes, previewed from the debug bar at the top of the page.
// 'current' is the site as it is (navy & gold, WHALES indigo & sun); the others are the ten presets
// of Research_Area_Mobius_3D.html (ground bg1–bg3, ink, the two loop colours, accent), adapted to every page.

export type Preset = {
  id: string, name: string, src: string,
  bg1: string, bg2: string, bg3: string, ink: string, disc: string, gov: string, accent: string,
  glow?: boolean, stars?: boolean, grain?: boolean,
  white?: boolean,  // every background on the site is pure white (header, pages, footers, the WHALES Lab opening)
};

export const PRESETS: Preset[] = [
  { id: 'cover', name: 'Cover grey', src: 'Nature Computational Science cover', bg1: '#DCDCDC', bg2: '#C6C6C6', bg3: '#A9A9A9', ink: '#1C1C1C', disc: '#FFFFFF', gov: '#2A2A2A', accent: '#1C1C1C' },
  { id: 'paper', name: 'Cover light', src: 'Cover grey on pure white', bg1: '#F2F2F2', bg2: '#E4E4E4', bg3: '#CCCCCC', ink: '#1C1C1C', disc: '#FFFFFF', gov: '#2A2A2A', accent: '#1C1C1C', white: true },
  { id: 'whales', name: 'WHALES slide', src: 'WHALES deck · shared scientific objects', bg1: '#111A2C', bg2: '#080C16', bg3: '#03050A', ink: '#EEF1F6', disc: '#8FB3D1', gov: '#A7ABE6', accent: '#F2B33D', glow: true },
  { id: 'startrail', name: 'Star trail', src: 'Prussian blue, cobalt, azure, frost', bg1: '#2F5485', bg2: '#0C2950', bg3: '#061732', ink: '#EEF2F8', disc: '#8CA0BC', gov: '#657C9D', accent: '#E3EAF4', glow: true, stars: true },
  { id: 'mystery', name: 'Mystery cosmos', src: 'DONGDESIGN mystery cosmos palette', bg1: '#1B263B', bg2: '#0D1B2A', bg3: '#0A0F1C', ink: '#E7F3F3', disc: '#A8DADC', gov: '#778DA9', accent: '#A8DADC', glow: true },
  { id: 'ring', name: 'Particle ring', src: 'TouchDesigner particle ring', bg1: '#12151F', bg2: '#06070B', bg3: '#000000', ink: '#F2F5FF', disc: '#E6EEFF', gov: '#8796D8', accent: '#FFFFFF', glow: true },
  { id: 'galaxy', name: 'Galaxy', src: 'Hubble galaxy · blue clusters, warm core', bg1: '#0E131D', bg2: '#05070C', bg3: '#020305', ink: '#F1EEE6', disc: '#8EC3F2', gov: '#E3CFA4', accent: '#F2A950', glow: true, stars: true },
  { id: 'meteor', name: 'Meteor', src: 'Fireworks in the universe · A', bg1: '#16203D', bg2: '#0A1022', bg3: '#050913', ink: '#F4F1EA', disc: '#F2F0EA', gov: '#E3954A', accent: '#F6C27A', glow: true, stars: true },
  { id: 'grain', name: 'Grain poster', src: 'Rising Moon poster · periwinkle grain', bg1: '#24315A', bg2: '#0A0D18', bg3: '#000000', ink: '#F1F4FF', disc: '#9DB4F0', gov: '#5468B4', accent: '#FFFFFF', glow: true, grain: true },
  { id: 'indigo', name: 'Fireworks B', src: 'Fireworks in the universe · B', bg1: '#161D42', bg2: '#05060E', bg3: '#000000', ink: '#F0F3FF', disc: '#E6ECFF', gov: '#4A5BB8', accent: '#9FB0FF', glow: true, stars: true },
];

export type Theme = {
  id: string,
  dark: boolean,
  vars: Record<string, string>,                       // CSS custom properties set on <html> (empty = the stylesheet defaults)
  antd: { primary: string, text: string, bg: string },
  ribbon: { disc: string, gov: string, ink: string, dark: boolean, glow: boolean, stars: boolean, line: number, shadow?: number },
  brand: { p: string, s: string, a: string } | null,  // the WHALES mark engine (null = its own indigo & sun)
  scene: (Preset & { light: boolean }) | null,         // the opening animation's sky (null = its own indigo dusk)
};

/* ---------- colour helpers ---------- */
const hex3 = (h: string) => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const toHex = (a: number[]) => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
export const mix = (a: string, b: string, t: number) => { const x = hex3(a), y = hex3(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
const rgba = (h: string, a: number) => { const x = hex3(h); return `rgba(${x[0]},${x[1]},${x[2]},${a})`; };
const lum = (h: string) => { const x = hex3(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * x[0] + 0.7152 * x[1] + 0.0722 * x[2]; };

export const CURRENT: Theme = {
  id: 'current', dark: false, vars: {},
  antd: { primary: '#0F1939', text: '#111111', bg: '#ffffff' },
  ribbon: { disc: '#9DB2D6', gov: '#2E3F8F', ink: '#1E295D', dark: false, glow: false, stars: false, line: 0.35, shadow: 0.18 },
  brand: null,
  scene: null,
};

export function themeOf(id: string): Theme {
  const p = PRESETS.find(x => x.id === id);
  if (!p) return CURRENT;
  const W = '#FFFFFF', K = '#000000';
  // Every page sits on a light ground. The cover palettes keep their own light grey (bg1); the dark palettes put the page
  // on pure white and take its text, links and accents from their dark grounds and loop colours. Their dark ground is
  // kept for the WHALES Lab opening animation (and the data-art gallery).
  const sky = lum(p.bg2) < 0.2;
  const white = !!p.white;
  const bg = sky || white ? W : p.bg1;
  const ink = sky ? mix(p.bg1, p.bg2, 0.5) : p.ink;
  const surface = sky ? W : mix(bg, W, 0.6);
  const text = ink, muted = mix(ink, bg, 0.42), rule = mix(ink, bg, 0.8);
  const primary = sky ? mix(p.gov, ink, 0.45) : p.gov;
  const secondary = sky ? mix(p.disc, ink, 0.35) : mix(p.gov, bg, 0.35);
  const link = sky ? mix(p.disc, ink, 0.45) : mix(p.gov, p.ink, 0.5);
  const accent = lum(p.accent) > 0.75 ? mix(p.gov, ink, 0.2) : p.accent;  // a white accent would vanish on white
  // the header is light on every palette: the page's ground, with the palette's ink
  const headerBg = bg, headerInk = ink, headerAccent = muted;
  const night = sky ? p.bg3 : mix(p.ink, K, 0.35);
  const tzBg = white ? W : p.bg2;  // the WHALES Lab opening's sky

  const vars: Record<string, string> = {
    // the homepage, data art, life, work-with-me pages (src/common/variables.scss, App.scss, App.tsx)
    '--site-bg': bg, '--site-surface': surface,
    '--site-text': text, '--site-text-strong': ink, '--site-muted': muted, '--site-rule': rule,
    '--site-primary': primary, '--site-secondary': secondary, '--site-link': link,
    '--site-accent': accent, '--site-accent-soft': mix(accent, bg, 0.35),
    '--site-soft': mix(bg, ink, 0.03), '--site-band': mix(bg, ink, 0.06), '--site-card': mix(bg, ink, 0.04),
    '--site-tint': rgba(primary, 0.18), '--site-shade': rgba(primary, 0.36), '--site-green-light': rgba(primary, 0.1),
    '--site-header-bg': headerBg, '--site-header-ink': headerInk, '--site-header-accent': headerAccent, '--site-header-hover': primary, '--site-header-rule': rgba(ink, 0.08),
    '--site-footer-bg': sky ? mix(W, ink, 0.05) : white ? W : p.bg2, '--site-footer-ink': mix(ink, bg, 0.2),
    '--site-on-secondary': '#FFFFFF', '--site-on-accent': lum(accent) < 0.3 ? W : mix(accent, K, 0.65),
    '--site-subtitle': rgba(secondary, 0.3), '--site-night-accent': lum(p.accent) >= 0.3 ? p.accent : p.bg2,
    // the three roles on the data-art page: the palette's loop colours and accent, light enough to read on black
    '--site-night-c1': sky ? p.gov : mix(p.gov, W, 0.25), '--site-night-c2': sky ? p.disc : mix(p.gov, W, 0.6), '--site-night-c3': lum(p.accent) >= 0.3 ? p.accent : mix(p.gov, W, 0.8),
    '--site-night': night, '--site-night-ink': '#FFFFFF', '--site-night-header': sky ? p.bg3 : mix(night, W, 0.08),
    // the WHALES Lab and Work-with-me pages (WhalesLabPage/_whales-base.scss)
    '--w-p': primary, '--w-s': sky ? mix(p.disc, ink, 0.2) : mix(p.gov, bg, 0.45), '--w-a': accent, '--w-deep': sky ? p.bg2 : mix(p.gov, K, 0.25), '--w-low': mix(primary, bg, 0.6),
    '--w-ink': ink, '--w-ink2': mix(ink, bg, 0.22), '--w-muted': muted, '--w-rule': rule, '--w-rule2': mix(ink, bg, 0.88),
    '--w-paper': bg, '--w-card': surface, '--w-tint': mix(bg, primary, 0.08), '--w-link': link,
    '--w-chip': mix(bg, primary, 0.08), '--w-chip-ink': mix(ink, bg, 0.15),
    '--w-award-bg': mix(bg, accent, 0.18), '--w-award-ink': mix(accent, K, 0.45),
    '--w-foot-bg': sky ? mix(W, ink, 0.04) : white ? W : p.bg2,
    // the opening animation sits on the palette's own ground (dark for the dark palettes, light grey for the cover ones)
    '--w-tz-bg': tzBg, '--w-tz-hi': p.ink, '--w-tz-hi2': mix(p.ink, tzBg, 0.22), '--w-tz-mute': mix(p.ink, tzBg, 0.4), '--w-tz-line': rgba(p.ink, 0.32),
    '--w-tz-acc': sky ? p.accent : p.gov, '--w-on-a': lum(accent) < 0.3 ? W : mix(accent, K, 0.75),
    '--w-halo': rgba(bg, 0.9),
    '--w-ribbon-disc': sky ? mix(p.disc, ink, 0.15) : p.disc, '--w-ribbon-gov': sky ? mix(p.gov, ink, 0.45) : p.gov,
  };
  return {
    id, dark: false, vars,
    antd: { primary, text, bg },
    ribbon: sky
      ? { disc: mix(p.disc, ink, 0.15), gov: mix(p.gov, ink, 0.45), ink, dark: false, glow: false, stars: false, line: 0.35, shadow: 0.2 }
      : { disc: p.disc, gov: p.gov, ink: p.ink, dark: false, glow: false, stars: false, line: 0.3, shadow: 0.34 },
    scene: white ? { ...p, bg1: W, bg2: W, bg3: W, light: true } : { ...p, light: !sky },
    brand: { p: primary, s: sky ? p.disc : mix(p.gov, W, 0.45), a: accent === p.ink ? mix(p.gov, W, 0.6) : accent },
  };
}
