import React, { useLayoutEffect, useState } from 'react';
import { PRESETS } from './palettes';
import { usePalette } from './PaletteContext';
import './PaletteBar.scss';

// DEBUG: a bar above the site header to preview the colour palettes on every page. Remove before going live.
const CHOICES = [
  { id: 'current', name: 'Current', src: 'The site as it is: navy & gold · WHALES indigo & sun', sw: ['#FFFFFF', '#0F1939', '#2E3F8F', '#E3AF64'] },
  ...PRESETS.map(p => ({ id: p.id, name: p.name, src: p.src, sw: [p.bg2, p.disc, p.gov, p.accent] })),
];
const HIDE_KEY = 'site-palette-bar-hidden';

const PaletteBar: React.FC = () => {
  const { chosen, setPalette } = usePalette();
  const [hidden, setHidden] = useState(() => { try { return localStorage.getItem(HIDE_KEY) === '1'; } catch (e) { return false; } });

  // the bar's height pushes the fixed site header down
  useLayoutEffect(() => {
    document.documentElement.style.setProperty('--dbg-h', hidden ? '0px' : '40px');
    try { localStorage.setItem(HIDE_KEY, hidden ? '1' : '0'); } catch (e) { }
  }, [hidden]);

  if (hidden) return <button type='button' className='pal-show' onClick={() => setHidden(false)}>Palette</button>;
  return (
    <div className='pal-bar' role='region' aria-label='Palette preview (debug)'>
      <span className='pal-tag'><b>Palette</b> debug</span>
      <div className='pal-chips' role='group' aria-label='Palettes'>
        {CHOICES.map(c => (
          <button key={c.id} type='button' className='pal-chip' aria-pressed={chosen === c.id} title={c.src} onClick={() => setPalette(c.id)}>
            <span className='pal-sw' aria-hidden='true'>{c.sw.map((x, i) => <i key={i} style={{ background: x }} />)}</span>{c.name}
          </button>
        ))}
      </div>
      <button type='button' className='pal-btn' onClick={() => setHidden(true)}>Hide</button>
    </div>
  );
};

export default PaletteBar;
