"""Image step of the build (run by tools/build.mjs, not by hand).

- Every screenshot named in js/data.js (PNG or JPG) gets a .webp copy next to it, the same size,
  plus a -800.webp copy when it is wider than 1000 px (phones download the small one).
- Each project cover gets -cover.webp: the top of the screen, cropped to the device in its card
  (laptop 16:10, phone 9:19), plus a small copy for phones (-cover-480 / -cover-260).
- Share images (assets/og/*.jpg, 1200x630) for link previews, set in Geist (bundled in tools/fonts,
  so they look the same on any computer).
- Icons (favicon PNGs) drawn from the face outline used on the site.

A file is rebuilt only when what it is made from changes (the picture's bytes, the crop, the text,
the fonts), never by file dates. Files this build made that the site no longer uses are deleted.
Writes tools/image-sizes.json so the pages carry width/height (no layout jumps).
"""
import hashlib, json, os, sys
from PIL import Image, ImageDraw, ImageFont

VERSION = "2"  # bump to force every image to be redrawn
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG, OG, ICONS = (os.path.join(ROOT, "assets", d) for d in ("img", "og", "icons"))
FONTS = os.path.join(ROOT, "tools", "fonts")
CACHE_FILE = os.path.join(ROOT, "tools", "image-cache.json")
Q = 84  # WebP quality: keeps small UI text crisp

job = json.load(open(sys.argv[1], encoding="utf-8"))
try:
    cache = json.load(open(CACHE_FILE, encoding="utf-8"))
except (OSError, ValueError):
    cache = {}
new_cache, sizes, made = {}, {}, 0


def rel(p):
    return os.path.relpath(p, ROOT).replace(os.sep, "/")


def absp(r):
    return os.path.join(ROOT, *r.split("/"))


_bytes = {}
def digest(path):
    if path not in _bytes:
        with open(path, "rb") as fh:
            _bytes[path] = hashlib.sha256(fh.read()).hexdigest()
    return _bytes[path]


def key(*parts):
    return hashlib.sha256("|".join([VERSION, *map(str, parts)]).encode()).hexdigest()


def produce(out, k, make):
    """Build `out` with make() unless it exists and was made from exactly the same inputs."""
    global made
    r = rel(out)
    if not (os.path.exists(out) and cache.get(r) == k):
        os.makedirs(os.path.dirname(out), exist_ok=True)
        make(out)
        made += 1
    new_cache[r] = k
    with Image.open(out) as im:
        sizes[r] = list(im.size)


def stem(src_rel):
    base, ext = os.path.splitext(src_rel)
    if ext.lower() not in (".png", ".jpg", ".jpeg"):
        sys.exit(f"Screenshot must be a PNG or JPG original, not {src_rel}")
    return base


def opened(src):
    im = Image.open(src)
    return im.convert("RGBA") if im.mode in ("P", "LA", "RGBA") else im.convert("RGB")


def webp(im, out):
    im.save(out, "WEBP", quality=Q, method=6)


# 1. screenshots: full-size WebP, plus an 800 px copy for wide ones
for src_rel in job["images"]:
    src = absp(src_rel)
    if not os.path.exists(src):
        sys.exit(f"Missing image named in js/data.js: {src_rel}")
    b = stem(src_rel)
    with Image.open(src) as im:
        wide = im.width > 1000
    produce(absp(b + ".webp"), key("full", digest(src)), lambda o, s=src: webp(opened(s), o))
    if wide:
        def small(o, s=src):
            im = opened(s)
            webp(im.resize((800, round(im.height * 800 / im.width)), Image.LANCZOS), o)
        produce(absp(b + "-800.webp"), key("800", digest(src)), small)

# 2. cover crops: what the tilted device in each home-page card shows
for cover_rel, device in job["covers"].items():
    src = absp(cover_rel)
    b = stem(cover_rel)

    def crop(o, s=src, dev=device, width=None):
        im = opened(s).convert("RGB")
        w = im.width
        h = min(im.height, round(w * (19 / 9 if dev == "phone" else 10 / 16)))
        im = im.crop((0, 0, w, h))
        target = width or (440 if dev == "phone" else 960)
        if w > target:
            im = im.resize((target, round(h * target / w)), Image.LANCZOS)
        webp(im, o)

    produce(absp(b + "-cover.webp"), key("cover", device, digest(src)), crop)
    if device != "phone":
        produce(absp(b + "-cover-480.webp"), key("cover480", device, digest(src)), lambda o, s=src, d=device: crop(o, s, d, 480))
    else:
        produce(absp(b + "-cover-260.webp"), key("cover260", device, digest(src)), lambda o, s=src, d=device: crop(o, s, d, 260))

# 3. share images, in Geist
GEIST, MONO = os.path.join(FONTS, "Geist.ttf"), os.path.join(FONTS, "GeistMono.ttf")
for f in (GEIST, MONO):
    if not os.path.exists(f):
        sys.exit(f"Missing font {rel(f)} (it should be in the repository)")


def font(path, size, weight):
    f = ImageFont.truetype(path, size)
    f.set_variation_by_axes([weight])
    return f


BG, TEXT, MUTED, ACCENT, LINE = (13, 14, 18), (243, 244, 247), (154, 160, 173), (143, 180, 255), (40, 43, 52)


def wrap(draw, text, fnt, width, max_lines):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=fnt) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        while draw.textlength(lines[-1] + "…", font=fnt) > width:
            lines[-1] = lines[-1].rsplit(" ", 1)[0]
        lines[-1] += "…"
    return lines


def rounded(im, r):
    m = Image.new("L", im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), r, fill=255)
    out = Image.new("RGBA", im.size)
    out.paste(im, (0, 0), m)
    return out


def og_card(item, out):
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    mono, kick = font(MONO, 20, 400), font(MONO, 22, 500)
    title_f = font(GEIST, 72 if item["slug"] == "home" else 68, 600)
    sub_f = font(GEIST, 30, 400)
    x, text_w = 72, 560
    d.text((x, 60), item["brand"].upper(), font=mono, fill=MUTED)
    d.line((x, 100, W - 72, 100), fill=LINE, width=1)
    y = 150
    if item.get("kicker"):
        d.text((x, y), item["kicker"].upper(), font=kick, fill=ACCENT)
        y += 50
    for line in wrap(d, item["title"], title_f, text_w, 3):
        d.text((x, y), line, font=title_f, fill=TEXT)
        y += 80
    y += 14
    for line in wrap(d, item["sub"], sub_f, text_w, max(1, min(4, (H - 110 - y) // 42))):
        d.text((x, y), line, font=sub_f, fill=MUTED)
        y += 42
    d.text((x, H - 66), item["url"], font=mono, fill=MUTED)
    if item.get("img"):
        shot = opened(absp(item["img"])).convert("RGB")
        phone = item.get("device") == "phone"
        fw, cap = (230, 440) if phone else (470, 400)
        shot = shot.resize((fw, round(shot.height * fw / shot.width)), Image.LANCZOS)
        fh = min(shot.height, cap)
        shot = shot.crop((0, 0, fw, fh))
        fx, fy = (820 if phone else 680), (H - fh) // 2 + 30
        frame = rounded(Image.new("RGB", (fw + 16, fh + 16), (32, 35, 44)), 18)
        im.paste(frame, (fx - 8, fy - 8), frame)
        s = rounded(shot, 12)
        im.paste(s, (fx, fy), s)
    elif item.get("face"):
        face = Image.open(absp(item["face"])).convert("RGB")
        size, side = 380, min(face.size)
        face = face.crop(((face.width - side) // 2, 0, (face.width - side) // 2 + side, side)).resize((size, size), Image.LANCZOS)
        m = Image.new("L", (size, size), 0)
        ImageDraw.Draw(m).ellipse((0, 0, size - 1, size - 1), fill=255)
        cx, cy = 900 - size // 2, 140
        d.ellipse((cx - 10, cy - 10, cx + size + 10, cy + size + 10), outline=ACCENT, width=2)
        im.paste(face, (cx, cy), m)
    im.save(out, "JPEG", quality=86, optimize=True, progressive=True)


for item in job["og"]:
    pics = [digest(absp(item[k])) for k in ("img", "face") if item.get(k)]
    k = key("og", json.dumps(item, sort_keys=True), *pics, digest(GEIST), digest(MONO))
    produce(os.path.join(OG, item["slug"] + ".jpg"), k, lambda o, it=item: og_card(it, o))

# 4. icons: the face outline from the site, on the site's dark background
SKIN = [((50, 12), (32, 12), (26, 29), (27, 46)), ((27, 46), (28, 62), (32, 74), (40, 82)),
        ((40, 82), (44, 87), (56, 87), (60, 82)), ((60, 82), (68, 74), (72, 62), (73, 46)),
        ((73, 46), (74, 29), (68, 12), (50, 12))]


def bez(p0, p1, p2, p3, n=40):
    out = []
    for i in range(n + 1):
        t = i / n
        a, b, c, e = (1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t ** 2, t ** 3
        out.append((a * p0[0] + b * p1[0] + c * p2[0] + e * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + e * p3[1]))
    return out


def icon(px, out):
    S = 8  # draw large, then shrink, for smooth edges
    big = Image.new("RGBA", (100 * S, 100 * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    d.rounded_rectangle((0, 0, 100 * S - 1, 100 * S - 1), 22 * S, fill=BG)
    d.line([(x * S, y * S) for x, y in (p for seg in SKIN for p in bez(*seg))], fill=(222, 232, 255), width=5 * S, joint="curve")
    for cx in (39, 61):
        d.ellipse(((cx - 5) * S, (47 - 2.2) * S, (cx + 5) * S, (47 + 2.2) * S), fill=(255, 255, 255))
    big.resize((px, px), Image.LANCZOS).save(out)


for px, name in ((180, "apple-touch-icon.png"), (32, "favicon-32.png"), (512, "icon-512.png")):
    produce(os.path.join(ICONS, name), key("icon", px), lambda o, p=px: icon(p, o))

# 5. delete generated files the site no longer uses (old screenshots, renamed projects)
removed = 0
for folder, pattern in ((IMG, (".webp",)), (OG, (".jpg",))):
    if not os.path.isdir(folder):
        continue
    for name in os.listdir(folder):
        p = os.path.join(folder, name)
        if name.lower().endswith(pattern) and rel(p) in cache and rel(p) not in new_cache:  # only files this build made
            os.remove(p)
            removed += 1

# what every picture was made from, so the build can tell (even without Python) when pictures need redrawing
inputs = {"files": {r: digest(absp(r)) for r in sorted(set(job["images"]) | {i[k] for i in job["og"] for k in ("img", "face") if i.get(k)})},
          "covers": job["covers"], "og": {i["slug"]: i for i in job["og"]}}
json.dump(inputs, open(os.path.join(ROOT, "tools", "image-inputs.json"), "w", encoding="utf-8"), indent=1, sort_keys=True, ensure_ascii=False)
json.dump(new_cache, open(CACHE_FILE, "w", encoding="utf-8"), indent=0, sort_keys=True)
json.dump(sizes, open(os.path.join(ROOT, "tools", "image-sizes.json"), "w", encoding="utf-8"), indent=0, sort_keys=True)
print(f"images: {len(sizes)} ready, {made} redrawn, {removed} unused removed")
