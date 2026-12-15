"""Render a glossy faceted five-point star as a transparent PNG or WebP, for decks and badges.

usage: python star3d.py out.webp size [rim]      rim: none (default) | gold | steel

Each point is two flat facets (a raised pyramid) lit from the top left. The camera is close,
so two soft studio lights slide across every facet like a photographed glass ornament, and
an optional metal rim runs along the edge. Change `base` for another colour.
Needs numpy and opencv-python."""
import sys, math, numpy as np, cv2

out, size = sys.argv[1], int(sys.argv[2]); rim = sys.argv[3] if len(sys.argv) > 3 else 'none'
S = size * 2                      # render at twice the size, then shrink: smooth edges
c = S / 2; R = S * .48; r = R * .40; h = R * .32
y, x = np.mgrid[0:S, 0:S].astype(float); X = x - c; Y = y - c
ang = (np.degrees(np.arctan2(Y, X)) + 90) % 360          # 0 at the top point, clockwise
k = np.floor((ang + 36) / 72) % 5                          # which point
off = ang - k * 72; off = np.where(off > 180, off - 360, off)   # -36..36 from that point's axis
side = np.sign(off); side[side == 0] = 1                   # left or right facet of the point

def P(deg, rad): a = math.radians(deg - 90); return np.array([rad * math.cos(a), rad * math.sin(a)])
N = np.zeros((S, S, 3)); inside = np.zeros((S, S), bool); depth = np.zeros((S, S))
for kk in range(5):
    for sd in (-1, 1):
        O = P(72 * kk, R); I = P(72 * kk + 36 * sd, r)
        m = (k == kk) & (side == sd)
        # plane through C=(0,0,h), O=(Ox,Oy,0), I=(Ix,Iy,0)
        a = np.array([O[0], O[1], -h]); b = np.array([I[0], I[1], -h]); n = np.cross(a, b); n = n / np.linalg.norm(n)
        if n[2] < 0: n = -n
        # inside the triangle C, O, I ?
        def edge(p, q): return (q[0] - p[0]) * (Y - p[1]) - (q[1] - p[1]) * (X - p[0])
        C0 = np.array([0., 0.]); e1, e2, e3 = edge(C0, O), edge(O, I), edge(I, C0)
        tri = ((e1 >= 0) & (e2 >= 0) & (e3 >= 0)) | ((e1 <= 0) & (e2 <= 0) & (e3 <= 0))
        m = m & tri
        N[m] = n; inside |= m
        # distance to the outer edge O-I, for the rim
        L = np.linalg.norm(O - I); d = np.abs((I[0] - O[0]) * (O[1] - Y) - (O[0] - X) * (I[1] - O[1])) / L
        depth[m] = d[m]

light = np.array([-.55, -.65, .52]); light /= np.linalg.norm(light)
diff = np.clip(N @ light, 0, 1)
# a camera close to the star: the view ray changes across a flat facet, so reflections slide
D = S * 2.2
V = np.dstack([-X, -Y, np.full_like(X, D)]); V /= np.linalg.norm(V, axis=2, keepdims=True)
nv = np.sum(N * V, axis=2, keepdims=True)
Rf = 2 * nv * N - V
def lobe(dirv, w):
    d = np.array(dirv, float); d /= np.linalg.norm(d)
    return np.exp(-np.sum((Rf - d) ** 2, axis=2) / w)
env = .15 + .45 * np.clip(-Rf[..., 1], 0, 1) + 2.2 * lobe([-.5, -.6, .62], .22) + .9 * lobe([.55, .3, .78], .12)
fres = .3 + .6 * (1 - np.clip(nv[..., 0], 0, 1)) ** 3
base = np.array([.74, .03, .05])                       # ruby, RGB
col = base[None, None] * (.3 + 1.0 * diff[..., None]) + (fres * env)[..., None] * np.array([1, .8, .8])
spec = np.clip(env - .5, 0, 1)
rimw = R * .045
if rim != 'none':
    metal = np.array([1., .78, .32]) if rim == 'gold' else np.array([.86, .86, .9])
    band = inside & (depth < rimw)
    t = depth / rimw
    # the rim is a bevel tilted outwards: light it by the facet normal bent towards the edge
    shade = .45 + .75 * diff + .9 * spec ** .5
    mc = metal[None, None] * shade[..., None] * (.75 + .25 * np.cos(t * math.pi))[..., None]
    col = np.where(band[..., None], mc, col)
    # a thin dark line where rim meets ruby
    line = inside & (np.abs(depth - rimw) < S * .0025)
    col = np.where(line[..., None], col * .45, col)
col = np.clip(col, 0, 1)
alpha = inside.astype(float)
img = np.dstack([col[..., 2], col[..., 1], col[..., 0], alpha]) * 255
img = cv2.resize(img.astype(np.float32), (size, size), interpolation=cv2.INTER_AREA)
img = np.clip(img, 0, 255).astype(np.uint8)
if out.endswith('.webp'): cv2.imwrite(out, img, [cv2.IMWRITE_WEBP_QUALITY, 90])
else: cv2.imwrite(out, img)
print(out, img.shape)
