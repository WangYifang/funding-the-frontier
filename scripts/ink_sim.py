"""Offline simulation of a drop of ink sinking in still water, rendered as the site's cover.

Physics (Boussinesq approximation):
  * Water: incompressible Navier-Stokes on a periodic 3D grid. Velocity is carried along the
    flow (semi-Lagrangian advection), diffused by viscosity, and projected to be divergence-free
    with an exact spectral (FFT) pressure solve.
  * Ink: many particles that are a little denser than water. Each step they are splatted onto
    the grid (trilinear weights); the extra density pulls the water down there (buoyancy), and
    the particles are then carried by the water (midpoint rule). Ink does not diffuse.
  * The drop is made of several lumps of slightly different density (a grant's papers), which
    is what makes the sinking vortex ring break up into smaller rings, again and again.
  * A light trail of ink hangs from the surface down into the drop.

Rendering: particles are projected onto the picture plane, accumulated as optical depth, and
shaded with Beer-Lambert absorption in the site's ink colour over a pale water background.

Usage (the current cover):
  python3 scripts/ink_sim.py out.png --clones 6 --blur 1.0 --width 2800 --span 1.2 --frames DIR --frame-w 1800 --sub 2 --schemes multi,tan,navy   (~11 min)
  python3 scripts/make_cover_video.py DIR/<scheme> public/cover/ink-cover-<scheme>.mp4   (for each scheme)
then save out-<scheme>.png as public/cover/ink-cover-<scheme>.jpg
Closing band image (wide, no surface):
  python3 scripts/ink_sim.py out.png --clones 6 --blur 1.0 --width 4000 --aspect 0.36 --top 0.38 --span 0.62 --band -0.05 --band-sag 0 --gap 0
  -> public/cover/ink-closing.jpg
"""
import argparse, time
import numpy as np
from scipy import ndimage as ndi
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('out')
ap.add_argument('--n', type=int, default=96)          # grid cells across (box is n x n x 2n)
ap.add_argument('--np', type=int, default=900_000)    # ink particles in the drop
ap.add_argument('--steps', type=int, default=140)
ap.add_argument('--dt', type=float, default=0.02)
ap.add_argument('--g', type=float, default=6.0)      # buoyancy of fully inked water
ap.add_argument('--nu', type=float, default=2e-4)
ap.add_argument('--seed', type=int, default=7)
ap.add_argument('--het', type=float, default=0.6)     # how much the lumps differ in weight
ap.add_argument('--trailw', type=float, default=0.35) # buoyancy of the trail ink
ap.add_argument('--snap', type=str, default='')       # comma list of steps to also render
ap.add_argument('--span', type=float, default=1.3)
ap.add_argument('--frames', type=str, default='')      # also write animation frames to this folder
ap.add_argument('--frame-every', type=int, default=1)
ap.add_argument('--sub', type=int, default=1)          # frames per step: in-between frames interpolate particle positions
ap.add_argument('--frame-w', type=int, default=700)
ap.add_argument('--labels', action='store_true')
ap.add_argument('--clones', type=int, default=1)       # split every particle into this many (finer ink, same flow)
ap.add_argument('--blur', type=float, default=1.6)     # splat blur in pixels at 1400 px width
ap.add_argument('--width', type=int, default=1400)      # width of the final picture
ap.add_argument('--top', type=float, default=-0.05)    # depth at the top edge of the picture
ap.add_argument('--aspect', type=float, default=1.0)   # picture height / width (square keeps the surface visible on wide screens)
ap.add_argument('--band', type=float, default=0.085)    # thickness of the surface band (fraction of height, at the sides)
ap.add_argument('--band-sag', type=float, default=0.03)
ap.add_argument('--gap', type=float, default=0.03)
ap.add_argument('--schemes', type=str, default='multi')  # comma list of colour schemes to render: multi,tan,navy     # clear water between the surface and where the ink thread starts # how much its lower edge sags in the middle       # name the four kinds of impact on the picture   # how much depth the picture shows
args = ap.parse_args()

rng = np.random.default_rng(args.seed)
NX = NY = args.n; NZ = 2 * args.n; H = 1.0 / NX
A = 0.055                     # drop radius (box widths)
Z0 = 0.16                     # drop centre depth at the start
SURF = 0.012

# ---------------------------------------------------------------- the drop: lumps of differing weight
NL = 14
lump_c = rng.normal(size=(NL, 3)); lump_c /= np.linalg.norm(lump_c, axis=1, keepdims=True)
lump_c *= (A * 0.85 * np.cbrt(rng.uniform(0.05, 1, NL)))[:, None]
lump_w = np.exp(rng.normal(0, args.het, NL))             # heavier lumps sink faster and peel away
n = args.np
p = rng.normal(size=(n, 3)); p /= np.linalg.norm(p, axis=1, keepdims=True)
p *= (A * np.cbrt(rng.uniform(0, 1, n)))[:, None]
d2 = ((p[:, None, :] - lump_c[None]) ** 2).sum(-1)
own = d2.argmin(1)
w = lump_w[own]; w /= w.mean()
# each lump is one kind of downstream impact (0 = papers without a clear one)
KINDS = ['Papers', 'Patents', 'Clinical trials', 'Policy', 'News']
KIND_COLOR = ['#7f4700', '#c58a1f', '#b2402f', '#2c4a7e', '#2f8a7d']
# lumps of one kind sit on the same side of the drop, so each kind ends up in its own branches
az = np.arctan2(lump_c[:, 1], lump_c[:, 0])
lump_kind = 1 + (np.floor((az + np.pi) / (2 * np.pi) * 4).astype(int) % 4)
lump_kind[np.argsort(np.linalg.norm(lump_c, axis=1))[:2]] = 0   # the core: papers with no clear downstream use
kind = lump_kind[own]
pos = np.empty((n, 3)); pos[:, 0] = p[:, 0] + 0.5; pos[:, 1] = p[:, 1] + 0.5; pos[:, 2] = p[:, 2] + Z0
# trail of light ink from the surface into the drop
nt = int(n * 0.08)
zt = Z0 + A * 0.6 - (Z0 + A * 0.6 - SURF) * rng.uniform(0, 1, nt) ** 2.2
f = np.clip((zt - SURF) / (Z0 - SURF), 0, 1.2)
wd = 0.0022 + 0.006 * f ** 3
tr = np.stack([rng.normal(size=nt) * wd + 0.006 * np.sin(zt * 55) * (1 - np.minimum(f, 1)) + 0.5,
               rng.normal(size=nt) * wd + 0.5, zt], 1)
pos = np.concatenate([pos, tr]); w = np.concatenate([w, np.full(nt, args.trailw)])
wr = np.concatenate([np.ones(n), np.full(nt, 1.2 / args.trailw)])  # trail drawn a little stronger than its weight
is_trail = np.zeros(len(pos), bool); is_trail[n:] = True
kind = np.concatenate([kind, np.full(nt, 5)])   # 5 = the thread from the surface
# finer ink: split each particle into a few close copies carrying a share of its weight;
# the density the water feels is (almost) unchanged, so the flow and the shape stay the same
if args.clones > 1:
    c = args.clones
    pos = np.repeat(pos, c, 0) + rng.normal(size=(len(pos) * c, 3)) * (0.18 * H)
    w = np.repeat(w, c) / c; wr = np.repeat(wr, c); kind = np.repeat(kind, c); is_trail = np.repeat(is_trail, c)
# particles per cell in the drop -> a full cell has excess density 1
n0 = n * H ** 3 / (4 / 3 * np.pi * A ** 3)

# ---------------------------------------------------------------- grid helpers
kx = np.fft.fftfreq(NX, d=H) * 2 * np.pi
ky = np.fft.fftfreq(NY, d=H) * 2 * np.pi
kz = np.fft.fftfreq(NZ, d=H) * 2 * np.pi
KX, KY, KZ = np.meshgrid(kx, ky, kz, indexing='ij')
K2 = KX ** 2 + KY ** 2 + KZ ** 2; K2[0, 0, 0] = 1.0
visc = np.exp(-args.nu * K2 * args.dt)

def project(u):
    """Remove the divergent part of u exactly (periodic box) and apply viscous decay."""
    U = [np.fft.fftn(c) for c in u]
    div = KX * U[0] + KY * U[1] + KZ * U[2]
    U = [U[0] - KX * div / K2, U[1] - KY * div / K2, U[2] - KZ * div / K2]
    return [np.real(np.fft.ifftn(c * visc)) for c in U]

def deposit(pos, w):
    """Splat particle weights onto the grid (trilinear / cloud-in-cell)."""
    q = pos / H - 0.5
    i0 = np.floor(q).astype(np.int64); t = q - i0
    grid = np.zeros(NX * NY * NZ)
    for o in range(8):
        ox, oy, oz = o & 1, (o >> 1) & 1, (o >> 2) & 1
        wx = t[:, 0] if ox else 1 - t[:, 0]; wy = t[:, 1] if oy else 1 - t[:, 1]; wz = t[:, 2] if oz else 1 - t[:, 2]
        ix = (i0[:, 0] + ox) % NX; iy = (i0[:, 1] + oy) % NY; iz = (i0[:, 2] + oz) % NZ
        grid += np.bincount((ix * NY + iy) * NZ + iz, weights=w * wx * wy * wz, minlength=NX * NY * NZ)
    return grid.reshape(NX, NY, NZ)

def sample(u, pts):
    """Trilinear velocity at points (periodic)."""
    c = (pts / H - 0.5).T
    return np.stack([ndi.map_coordinates(comp, c, order=1, mode='grid-wrap') for comp in u], 1)

gx, gy, gz = np.meshgrid((np.arange(NX) + 0.5) * H, (np.arange(NY) + 0.5) * H, (np.arange(NZ) + 0.5) * H, indexing='ij')
cells = np.stack([gx.ravel(), gy.ravel(), gz.ravel()], 1)

def advect(u, dt):
    back = cells - dt * np.stack([c.ravel() for c in u], 1)
    back2 = cells - dt * sample(u, cells - 0.5 * dt * np.stack([c.ravel() for c in u], 1))
    return [ndi.map_coordinates(c, (back2 / H - 0.5).T, order=1, mode='grid-wrap').reshape(c.shape) for c in u]

# ---------------------------------------------------------------- render
def hex_rgb(h):
    return np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])

def absorbance(h):
    """Beer-Lambert absorbance of an ink colour, scaled so its strongest channel is 1."""
    a = -np.log(np.clip(hex_rgb(h), 0.03, 1)); return a / a.max()

ABS = np.stack([absorbance(c) for c in KIND_COLOR + ['#2b1d12']])
# colour schemes: 'multi' gives each kind of impact its own ink; the others use one ink for all
# single-ink schemes: (colour of thin ink, colour where ink piles up)
SCHEMES = {
    'multi': (ABS, 1.15),
    'tan': ('#b08968', '#7f4700'),    # the site's theme colours
    'navy': ('#2c4a7e', '#16294a'),   # the policy ink of the multi scheme
}
# colour of the surface band per scheme: (top, near the lower edge)
BAND = {
    'multi': ((0.60, 0.43, 0.29), (0.71, 0.56, 0.43)),
    'tan': ((0.60, 0.43, 0.29), (0.71, 0.56, 0.43)),
    'navy': ((0.12, 0.23, 0.40), (0.24, 0.37, 0.57)),
}

def render(pos, w, path, width=1400, height=2000, tilt=0.18, top=-0.05, span=1.25, cx=0.5, labels=False, schemes=('multi',)):
    """Render one picture per colour scheme; path may contain {scheme}."""
    # camera: look along y, slightly from above; picture shows x across and depth z down
    x = pos[:, 0] - 0.5; y = pos[:, 1] - 0.5; z = pos[:, 2]
    ys = z * np.cos(tilt) + y * np.sin(tilt)
    sc = height / span                # top..top+span of depth is shown
    px = ((x + 0.5 - cx) * sc + width / 2); py = (ys - top) * sc
    ok = (px >= 0) & (px < width - 1) & (py >= 0) & (py < height - 1)
    we = sc * 1.2                     # width of the square cover picture (span 1.2) with the same pixel scale
    norm = (2.6e5 / n) * (we / 1400) ** 2 * (1.25 / 1.2) ** -2   # ink per pixel depends only on the pixel scale
    taus = []
    for k in range(6):
        m = ok & (kind == k)
        flat = py[m].astype(np.int64) * width + px[m].astype(np.int64)
        img = np.bincount(flat, weights=(w * wr)[m], minlength=width * height).reshape(height, width)
        taus.append(ndi.gaussian_filter(img, args.blur * we / 1400) * norm)
    taus = np.stack(taus)                                   # optical depth of each ink
    # water: pale, slightly darker towards the bottom, faint horizontal light bands
    yy = np.linspace(0, 1, height)[:, None]; xx = np.linspace(0, 1, width)[None]
    bg = np.array([0.965, 0.945, 0.925]) * (1 - 0.06 * yy[..., None])
    bands = 0.0035 * np.sin(yy * 230 + 1.2 * np.sin(xx * 7) + 0.6 * np.sin(xx * 17 + 2)) + 0.002 * np.sin(yy * 610 + 3 * np.sin(xx * 5))
    bg = bg + bands[..., None]
    # the ink pooled at the surface, seen from below: a translucent band whose lower edge
    # sags in a gentle arc (the curved surface of the water), with soft swirls in it
    xn = np.linspace(-1, 1, width)[None]
    edge = height * (args.band + args.band_sag * (1 - xn ** 2) - 0.012 * xn)   # pixel row of the lower edge, per column
    rows = np.arange(height)[:, None]
    # the hanging thread starts a little below the surface: fade out any ink above edge + gap
    start = edge + args.gap * height
    keep = np.clip((rows - start) / (0.012 * height), 0, 1)
    taus = taus * keep[None]
    feather = max(1.5, width / 900)
    band_a = np.clip((edge - rows) / feather, 0, 1)[..., None]
    swirl = ndi.gaussian_filter(np.random.default_rng(3).normal(size=(height // 8 + 1, width // 8 + 1)), (2.5, 9))
    swirl = np.kron(swirl, np.ones((8, 8)))[:height, :width]
    swirl = (swirl - swirl.mean()) / (swirl.std() + 1e-9)
    shade = np.clip(rows / np.maximum(edge, 1), 0, 1)                            # lighter towards the lower edge
    def band_colour(scheme):
        top_c, low_c = (np.array(c)[None, None] for c in BAND[scheme])
        return (top_c * (1 - shade[..., None]) + low_c * shade[..., None]) * (1 + 0.035 * swirl[..., None])
    rim = np.exp(-((rows - edge - 2 * feather) / (1.5 * feather)) ** 2)[..., None]   # bright line just under the surface
    for scheme in schemes:
        if scheme == 'multi':
            A, gain = SCHEMES[scheme]
            # inks mix like real dyes: each one absorbs its own share of the light
            out = bg * np.exp(-np.einsum('khw,kc->hwc', taus, A) * gain)
        else:
            thin, dense = (hex_rgb(c) for c in SCHEMES[scheme])
            t = taus.sum(0)[..., None]
            a = 1 - np.exp(-1.25 * t)                       # how much light the ink blocks
            col = thin + (dense - thin) * np.clip((t - 0.5) / 2.0, 0, 1)
            out = bg * (1 - a) + col * a
        out = out * (1 - 0.9 * band_a) + band_colour(scheme) * 0.9 * band_a + 0.05 * rim
        im = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))
        if labels:
            from PIL import ImageDraw, ImageFont
            d = ImageDraw.Draw(im)
            try: font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Georgia Italic.ttf', int(width * 0.024))
            except OSError: font = ImageFont.load_default()
            ink_all = taus[:5].sum(0) > 0.08
            cols = np.where(ink_all.any(0))[0]; x_lo, x_hi = cols.min(), cols.max()
            anchors = []
            for k in range(1, 5):
                t = ndi.gaussian_filter(taus[k], 5)
                if t.max() < 0.05: continue
                ay, ax = np.unravel_index(t.argmax(), t.shape)
                anchors.append((k, int(ax), int(ay)))
            gap = int(width * 0.04)
            for left in (True, False):
                side = sorted([a for a in anchors if (a[1] < (x_lo + x_hi) / 2) == left], key=lambda a: a[2])
                last = -1e9
                for k, ax, ay in side:
                    ly = max(ay, last + gap); last = ly
                    text = KINDS[k]; tw = d.textlength(text, font=font)
                    tx = max(tw + 24, x_lo - width * 0.04) if left else min(width - tw - 24, x_hi + width * 0.04)
                    col = tuple(int(c * 255) for c in hex_rgb(KIND_COLOR[k]) * 0.75)
                    d.line([(ax, ay), (tx + (8 if left else -8), ly)], fill=(70, 60, 50), width=max(1, width // 900))
                    d.ellipse([ax - 4, ay - 4, ax + 4, ay + 4], fill=col)
                    d.text((tx - 6 if left else tx + 6, ly), text, font=font, fill=(43, 29, 18), anchor='rm' if left else 'lm')
        im.save(path.format(scheme=scheme))

# ---------------------------------------------------------------- run
SCH = tuple(args.schemes.split(','))
if args.frames:
    import os
    for sc_ in SCH: os.makedirs(f'{args.frames}/{sc_}', exist_ok=True)
u = [np.zeros((NX, NY, NZ)) for _ in range(3)]
snaps = {int(s) for s in args.snap.split(',') if s}
t0 = time.time()
for step in range(1, args.steps + 1):
    dt = args.dt
    rho = deposit(pos, w) / n0
    u = advect(u, dt)
    u[2] = u[2] + dt * args.g * (rho - rho.mean())     # dense ink pulls the water down (+z is down)
    u = project(u)
    v1 = sample(u, pos); v2 = sample(u, pos + 0.5 * dt * v1)
    prev = pos
    pos = pos + dt * v2
    pos[:, 0] %= 1.0; pos[:, 1] %= 1.0
    pos[:, 2] = np.clip(pos[:, 2], 0.0, 2.0 - 1e-6)
    if step % 25 == 0:
        print(f'step {step}  t={step*dt:.2f}  depth={np.median(pos[~is_trail,2]):.3f}  {time.time()-t0:.0f}s', flush=True)
    if args.frames and (step % args.frame_every == 0 or step == 1):
        fw = args.frame_w
        for j in range(1, args.sub + 1):   # in-between frames: particles moved part of the way through this step
            f = j / args.sub
            render(prev + f * (pos - prev) if j < args.sub else pos, w, args.frames + '/{scheme}/' + f'f{step:04d}_{j}.png',
                   width=fw, height=round(fw * args.aspect), span=args.span, schemes=SCH)
    if step in snaps:
        render(pos, w, args.out.replace('.png', f'-{step}-{{scheme}}.png'), span=args.span, labels=args.labels, schemes=SCH)
render(pos, w, args.out.replace('.png', '-{scheme}.png'), width=args.width, height=round(args.width * args.aspect), top=args.top, span=args.span, labels=args.labels, schemes=SCH)
print('done', time.time() - t0)
