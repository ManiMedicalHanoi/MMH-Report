import sys, numpy as np
from PIL import Image
g, ra = sys.argv[1:3]; a = np.asarray(Image.open(f'ra/{g}.png').convert('RGBA')).astype(np.float32); h, w = a.shape[:2]
x = np.minimum(np.arange(w), np.arange(w)[::-1]) / (w * .05); y = np.minimum(np.arange(h), np.arange(h)[::-1]) / (h * .07); r = np.clip(np.minimum.outer(np.clip(y, 0, 1), np.clip(x, 0, 1)), 0, 1); r = r * r * (3 - 2 * r)
bong = np.clip((.62 - a[..., 3] / 255) / .1, 0, 1); a[..., 3] *= 1 - bong * (1 - r); a[a[..., 3] < 3] = 0
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(ra, 'WEBP', quality=88, alpha_quality=80, method=6)
