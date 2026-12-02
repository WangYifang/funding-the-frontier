"""Generate the cover art (public/cover/ink-cover.svg) from a still of the ink-in-water video (scripts/ink-drop.jpg, 00:19.75).

The ink density is estimated per pixel (darkness against the local background, plus how blue
the pixel is), then traced into nested iso-density contours. Each contour level becomes one
filled SVG path in the site's brown palette, light (thin ink) to dark (dense ink).

Usage: python3 scripts/trace-ink.py scripts/ink-drop.jpg public/cover/ink-cover.svg /tmp/density.png
"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage import measure
src, out_svg, out_png = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert('RGB')
W0, H0 = im.size
f = 2  # work at half resolution
im = im.resize((W0 // f, H0 // f), Image.LANCZOS)
a = np.asarray(im).astype(np.float32) / 255
R, G, B = a[..., 0], a[..., 1], a[..., 2]
L = 0.299 * R + 0.587 * G + 0.114 * B
# background brightness varies over the frame; estimate it with a wide grey closing + blur
bg = ndi.grey_closing(L, size=(25, 25))
bg = ndi.gaussian_filter(bg, 18)
dark = np.clip((bg - L) / np.maximum(bg, 1e-3), 0, 1)
blue = np.clip((B - R) * 1.6, 0, 1)
d = np.maximum(dark * 1.0, blue * 0.62)
d = ndi.gaussian_filter(d, 0.8)
levels = [0.07, 0.12, 0.19, 0.28, 0.40, 0.55, 0.72]
# site palette: thin ink -> tan, dense ink -> deep brown
colors = ['#d5c1b0', '#c6a991', '#b08968', '#9a7556', '#7f4700', '#5a3300', '#2b1700']
opac = [0.35, 0.45, 0.5, 0.6, 0.75, 0.9, 1.0]
paths = []
for lv, col, op in zip(levels, colors, opac):
    cs = measure.find_contours(np.pad(d, 1), lv)
    parts = []
    for c in cs:
        if len(c) < 8: continue
        area = 0.5 * abs(np.dot(c[:, 0], np.roll(c[:, 1], 1)) - np.dot(c[:, 1], np.roll(c[:, 0], 1)))
        if area < (80 if lv < 0.1 else 6): continue  # drop specks of sensor noise
        c = measure.approximate_polygon(c, tolerance=0.55)
        if len(c) < 4: continue
        parts.append('M' + ' L'.join(f'{(x - 1) * f:.0f} {(y - 1) * f:.0f}' for y, x in c) + 'Z')
    dstr = ''.join(parts)
    paths.append((col, op, dstr, len(cs)))
svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W0} {H0}" preserveAspectRatio="xMidYMin slice">',
       '<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe4da"/><stop offset="0.5" stop-color="#f6f0ea"/><stop offset="1" stop-color="#e6d9cc"/></linearGradient>'
       '<filter id="soft" x="-2%" y="-2%" width="104%" height="104%"><feGaussianBlur stdDeviation="1.1"/></filter></defs>',
       f'<rect width="{W0}" height="{H0}" fill="url(#w)"/>',
       '<g filter="url(#soft)">']
for col, op, dstr, n in paths:
    svg.append(f'<path fill="{col}" fill-opacity="{op}" fill-rule="evenodd" d="{dstr}"/>')
svg.append('</g></svg>')
s = '\n'.join(svg)
open(out_svg, 'w').write(s)
print('bytes', len(s), [n for *_, n in paths])
Image.fromarray((np.clip(d, 0, 1) * 255).astype(np.uint8)).save(out_png)
