"""Repaint the surface band of already-rendered cover frames in another scheme's colour.

The band area holds no ink (the ink is faded out above the surface + gap), so it is exactly
water + band and can be redrawn without re-running the simulation. Uses the same geometry
and colours as ink_sim.py.

Usage: python3 scripts/recolor_band.py navy FILE_OR_DIR [...]
"""
import glob, os, sys
import numpy as np
from scipy import ndimage as ndi
from PIL import Image

BAND, BAND_SAG, GAP = 0.085, 0.03, 0.03
COLOURS = {'navy': ((0.12, 0.23, 0.40), (0.24, 0.37, 0.57)), 'tan': ((0.60, 0.43, 0.29), (0.71, 0.56, 0.43))}

def layer(width, height, scheme):
    yy = np.linspace(0, 1, height)[:, None]; xx = np.linspace(0, 1, width)[None]
    bg = np.array([0.965, 0.945, 0.925]) * (1 - 0.06 * yy[..., None])
    bands = 0.0035 * np.sin(yy * 230 + 1.2 * np.sin(xx * 7) + 0.6 * np.sin(xx * 17 + 2)) + 0.002 * np.sin(yy * 610 + 3 * np.sin(xx * 5))
    bg = bg + bands[..., None]
    xn = np.linspace(-1, 1, width)[None]
    edge = height * (BAND + BAND_SAG * (1 - xn ** 2) - 0.012 * xn)
    rows = np.arange(height)[:, None]
    feather = max(1.5, width / 900)
    band_a = np.clip((edge - rows) / feather, 0, 1)[..., None]
    swirl = ndi.gaussian_filter(np.random.default_rng(3).normal(size=(height // 8 + 1, width // 8 + 1)), (2.5, 9))
    swirl = np.kron(swirl, np.ones((8, 8)))[:height, :width]
    swirl = (swirl - swirl.mean()) / (swirl.std() + 1e-9)
    shade = np.clip(rows / np.maximum(edge, 1), 0, 1)
    top_c, low_c = (np.array(c)[None, None] for c in COLOURS[scheme])
    col = (top_c * (1 - shade[..., None]) + low_c * shade[..., None]) * (1 + 0.035 * swirl[..., None])
    rim = np.exp(-((rows - edge - 2 * feather) / (1.5 * feather)) ** 2)[..., None]
    out = bg * (1 - 0.9 * band_a) + col * 0.9 * band_a + 0.05 * rim
    # only replace pixels above where the ink may start
    mask = (rows < edge + GAP * height)[..., None]
    return out, mask

scheme = sys.argv[1]
files = []
for a in sys.argv[2:]:
    files += sorted(glob.glob(os.path.join(a, '*.png'))) if os.path.isdir(a) else [a]
cache = {}
for f in files:
    im = np.asarray(Image.open(f).convert('RGB'), dtype=np.float64) / 255
    h, w = im.shape[:2]
    if (w, h) not in cache: cache[(w, h)] = layer(w, h, scheme)
    out, mask = cache[(w, h)]
    im = np.where(mask, out, im)
    Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).save(f)
print('recoloured', len(files), 'files')
