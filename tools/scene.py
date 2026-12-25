# Draws the two background pictures (day and night) from maths only, so there is no photo licence to worry about.
# Run: python3 scene.py <output folder>
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1920, 1200
rng = np.random.default_rng(7)


def noise(w, h, fx, fy, octaves=5, gain=.5):
    """Soft fractal noise, 0 to 1."""
    out, amp, total = np.zeros((h, w), np.float32), 1., 0.
    for _ in range(octaves):
        gw, gh = max(2, int(fx) + 2), max(2, int(fy) + 2)
        g = Image.fromarray(rng.random((gh, gw), dtype=np.float32), 'F').resize((w, h), Image.BICUBIC)
        out += amp * np.asarray(g)
        total += amp
        amp *= gain
        fx, fy = fx * 2, fy * 2
    return out / total


def mix(a, b, t):
    return a + (b - a) * t[..., None]


def ramp(stops, y):
    pos = [s[0] for s in stops]
    return np.stack([np.interp(y, pos, [s[1][c] for s in stops]) for c in range(3)], -1).astype(np.float32)


def smooth(x, lo, hi):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def blades(base, line, colours, count, size, lean):
    """Paints single blades of grass that start below the given ground line."""
    im = Image.fromarray(base.clip(0, 255).astype(np.uint8))
    d = ImageDraw.Draw(im, 'RGBA')
    xs = rng.uniform(-20, W + 20, count)
    depth = np.sort(rng.random(count) ** 1.25)
    for x, q in zip(xs, depth):
        g = line[int(np.clip(x, 0, W - 1))]
        y = g + 4 + q * (H + 30 - g)
        tall = size * (.35 + 1.25 * q) * rng.uniform(.6, 1.25)
        bend = lean * tall * rng.uniform(-.3, 1.)
        c = colours[rng.integers(len(colours))]
        k = rng.uniform(.8, 1.18) * (1.1 - .32 * q)
        c = tuple(int(min(255, v * k)) for v in c) + (int(110 + 100 * q),)
        half = max(.7, 1 + 2.1 * q)
        d.polygon([(x - half, y), (x + bend * .4 - half * .5, y - tall * .6), (x + bend, y - tall), (x + bend * .45 + half * .5, y - tall * .55), (x + half, y)], fill=c)
    return np.asarray(im).astype(np.float32)


def draw(night):
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    v, u = yy / H, xx / W
    hor = .60                                             # where sky meets land
    if night:
        sky = ramp([(0, (3, 20, 38)), (.35, (6, 47, 72)), (hor, (24, 104, 124))], v)
        sun, glow = (.78, .16), np.array((150, 220, 235), np.float32)
        lit, shade = np.array((66, 128, 150), np.float32), np.array((14, 58, 80), np.float32)
    else:
        sky = ramp([(0, (58, 158, 224)), (.3, (120, 200, 242)), (hor, (222, 244, 250))], v)
        sun, glow = (.80, .10), np.array((255, 252, 232), np.float32)
        lit, shade = np.array((255, 255, 255), np.float32), np.array((186, 216, 236), np.float32)
    far = np.hypot((u - sun[0]) * 1.6, v - sun[1])
    sky = mix(sky, glow, np.exp(-(far / .20) ** 1.3) * (.38 if night else .75))
    # Clouds get flatter and closer together towards the horizon.
    big, fine = noise(W, H, 4, 5, 6, .55), noise(W, H, 14, 26, 5, .55)
    field = big * .68 + fine * .32
    up = np.roll(field, (14, -10), (0, 1))
    body = smooth(field, .52, .68) * smooth(v, .02, .2) * (1 - smooth(v, .5, hor + .02))
    light = np.clip(.62 + (field - up) * 7, 0, 1)
    sky = mix(sky, shade + (lit - shade) * light[..., None], body * (.55 if night else .92))
    if night:
        stars = (rng.random((H, W)) > .99965) * (1 - smooth(v, .1, .45)) * (1 - body)
        s = np.asarray(Image.fromarray((stars * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32) / 255
        sky += (s * 520)[..., None]
    img = sky
    x = np.arange(W) / W
    # Two hazy ranges of hills.
    for base, amp, freq, near, tint in ((.575, .045, 1.7, .25, .72), (.605, .05, 1.1, .5, .40)):
        ridge = (base - amp * (.55 * np.sin(x * 6.28 * freq + base * 40) + .35 * np.sin(x * 6.28 * freq * 2.3 + 1)) - .018 * noise(W, 1, 26, 0, 4)[0]) * H
        m = smooth(yy - ridge[None], -1, 1.2)
        tex = noise(W, H, 60, 90, 4, .6)
        green = np.array((20, 82, 74) if night else (104, 176, 92), np.float32) * (.72 + .56 * tex)[..., None]
        haze = np.array((24, 98, 116) if night else (196, 230, 232), np.float32)
        # Light and shade follow the slope and run down the hillside at an angle, like real spurs.
        kernel = np.exp(-(np.arange(-90, 91) / 34) ** 2)
        slope = np.convolve(np.pad(np.gradient(ridge), 90, 'edge'), kernel / kernel.sum(), 'valid')
        along = np.clip(xx + (yy - ridge[None]) * .9 + (noise(W, H, 9, 9, 3) - .5) * 160, 0, W - 1).astype(int)
        green = green * (1 - .34 * np.tanh(slope * 3))[along][..., None]
        trees = noise(W, H, 230, 170, 3, .7)
        green = green * (1 - .30 * smooth(trees, .52, .66) * smooth(yy - ridge[None], 6, 60))[..., None]
        img = mix(img, mix(green, np.broadcast_to(haze, green.shape), np.full((H, W), tint, np.float32)), m)
    # Lake: the sky upside down, broken up by ripples, with glints under the sun.
    top = int(.632 * H)
    rows = np.arange(top, H)
    src = np.clip(top - (rows - top) * 1.05, 0, H - 1).astype(int)
    rip = noise(W, H - top, 26, 90, 4, .65)
    shift = ((rip - .5) * (24 + (rows - top)[:, None] * .5)).astype(int)
    mirror = img[src[:, None], np.clip(np.arange(W)[None] + shift, 0, W - 1)]
    tone = np.array((10, 82, 100) if night else (30, 150, 196), np.float32)
    lake = mix(mirror, np.broadcast_to(tone, mirror.shape), np.clip(.28 + (rows - top)[:, None] / (H - top) * .6 + (rip - .5) * .5, 0, 1))
    glint = smooth(rip, .60, .74) * np.exp(-((np.arange(W) / W - sun[0]) / .17) ** 2)[None]
    lake = mix(lake, np.broadcast_to(glow, lake.shape), glint * (.45 if night else .8))
    m = smooth(yy, top - 1.5, top + 1.5)[top - 2:]
    pad = np.concatenate([lake[:2], lake])
    img[top - 2:] = mix(img[top - 2:], pad, m)
    # Meadow in front, painted blade by blade.
    ground = (.80 + .065 * np.sin(x * 5.4 + .6) + .022 * np.sin(x * 13 + 2)) * H
    m = smooth(yy - ground[None], -2, 3)
    tex = noise(W, H, 40, 60, 5, .6)
    down = np.clip((yy - ground[None]) / (H * .28), 0, 1)
    a = np.array((30, 116, 82) if night else (150, 214, 84), np.float32)
    b = np.array((8, 52, 50) if night else (44, 134, 52), np.float32)
    meadow = mix(np.broadcast_to(a, img.shape), np.broadcast_to(b, img.shape), down) * (.74 + .52 * tex)[..., None]
    img = mix(img, meadow, m)
    tones = [(34, 124, 84), (24, 100, 78), (52, 150, 104), (16, 84, 70)] if night else [(120, 196, 66), (86, 170, 58), (166, 220, 92), (60, 146, 56), (190, 230, 120)]
    img = blades(img, ground, tones, 26000, 30, .5)
    # Gentle bloom, worked out at quarter size.
    im = Image.fromarray(img.clip(0, 255).astype(np.uint8))
    soft = im.resize((W // 4, H // 4), Image.BOX).filter(ImageFilter.GaussianBlur(9)).resize((W, H), Image.BICUBIC)
    p, q = np.asarray(im).astype(np.float32) / 255, np.asarray(soft).astype(np.float32) / 255
    out = p * .86 + (1 - (1 - p) * (1 - q * .45)) * .14
    return Image.fromarray((out.clip(0, 1) * 255).astype(np.uint8))


if __name__ == '__main__':
    for name, night in (('day', False), ('night', True)):
        draw(night).save(f'{sys.argv[1]}/{name}.webp', quality=74, method=4)
