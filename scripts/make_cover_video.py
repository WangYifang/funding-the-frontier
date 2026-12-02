"""Turn the simulation frames into the cover video with an iPhone-style slow-motion ramp.

iPhone slo-mo films at 240 fps and plays at 30 fps (8x slower); the clip starts at normal
speed and eases into slow motion. Here "normal speed" is the simulation played at FAST sim
frames per second; after a short fast opening the speed eases down to SLOW frames per second
(1/4 of normal) and stays there to the end, where the last frame is held.
Output frames are made by blending the two nearest simulation frames.

Usage: python3 scripts/make_cover_video.py FRAMES_DIR public/cover/ink-cover.mp4
"""
import glob, math, os, subprocess, sys, tempfile
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(os.path.join(src, 'f*.png')))
N = len(files)
FPS = 30            # playback frame rate
FAST = 120.0        # frames per second at normal speed (60 simulation steps x 2 in-between frames)
SLOW = FAST / 4.0   # slow motion: 4x slower = 30 frames/s, so every video frame is a new picture
T_FAST = 0.35       # seconds at normal speed
T_RAMP = 0.6        # seconds to ease from normal to slow motion
HOLD = 1.0          # seconds to hold the final picture

def speed(t):
    if t < T_FAST: return FAST
    if t < T_FAST + T_RAMP:
        x = (t - T_FAST) / T_RAMP; e = 0.5 - 0.5 * math.cos(math.pi * x)   # smooth ease
        return FAST + (SLOW - FAST) * e
    return SLOW

pos, t, dt, times = 0.0, 0.0, 1.0 / FPS, []
while pos < N - 1:
    times.append(pos); pos += speed(t) * dt; t += dt
times += [N - 1] * int(HOLD * FPS)
print(f'{N} sim frames -> {len(times)} video frames, {len(times) / FPS:.1f} s')

cache = {}
def frame(i):
    if i not in cache:
        if len(cache) > 4: cache.pop(next(iter(cache)))
        cache[i] = np.asarray(Image.open(files[i]).convert('RGB'), dtype=np.float32)
    return cache[i]

with tempfile.TemporaryDirectory() as tmp:
    for k, u in enumerate(times):
        i = min(int(u), N - 1); f = u - i
        img = frame(i) if f < 1e-3 or i + 1 >= N else frame(i) * (1 - f) + frame(i + 1) * f
        h, w = img.shape[:2]
        Image.fromarray(img[: h - h % 2, : w - w % 2].astype(np.uint8)).save(f'{tmp}/v{k:05d}.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/v%05d.png',
                    '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17',
                    '-movflags', '+faststart', '-an', out], check=True)
print('wrote', out, os.path.getsize(out) // 1024, 'KB')
