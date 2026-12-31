"""Generate 6 matching 2560px pastel gradient Chrome/Edge browser theme packs."""

import json
import os
import struct
import zlib

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEMES_DIR = os.path.join(ROOT_DIR, "themes")


def write_png_rgb(path, width, height, row_bytes_fn):
    def chunk(tag, data):
        return (
            struct.pack("!I", len(data))
            + tag
            + data
            + struct.pack("!I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        )

    raw = bytearray()
    for y in range(height):
        raw.append(0)
        raw.extend(row_bytes_fn(y))

    ihdr = struct.pack("!IIBBBBB", width, height, 8, 2, 0, 0, 0)
    png = (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"IDAT", zlib.compress(bytes(raw), 6))
        + chunk(b"IEND", b"")
    )
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(png)


def lerp(a, b, t):
    return int(round(a + (b - a) * t))


def multi_stop_rgb(stops, t):
    t = max(0.0, min(1.0, t))
    for i in range(len(stops) - 1):
        p0, c0 = stops[i]
        p1, c1 = stops[i + 1]
        if p0 <= t <= p1:
            local = (t - p0) / (p1 - p0) if p1 > p0 else 0.0
            local = local * local * (3 - 2 * local)
            return (
                lerp(c0[0], c1[0], local),
                lerp(c0[1], c1[1], local),
                lerp(c0[2], c1[2], local),
            )
    return stops[-1][1]


def make_gradient_png(path, width, height, h_stops, top_tint, bot_tint):
    h_colors = [multi_stop_rgb(h_stops, x / max(1, width - 1)) for x in range(width)]

    def row_fn(y):
        v = y / max(1, height - 1)
        row = bytearray(width * 3)
        tr, tg, tb, ta = top_tint
        br, bg, bb, ba = bot_tint
        for x, (r, g, b) in enumerate(h_colors):
            r2 = lerp(r, tr, ta * (1 - v))
            g2 = lerp(g, tg, ta * (1 - v))
            b2 = lerp(b, tb, ta * (1 - v))
            idx = x * 3
            row[idx] = lerp(r2, br, ba * v)
            row[idx + 1] = lerp(g2, bg, ba * v)
            row[idx + 2] = lerp(b2, bb, ba * v)
        return row

    write_png_rgb(path, width, height, row_fn)


THEME_SPECS = [
    ("blossom", "Start Hub · 浅樱晴空", [(0.0, (186, 214, 255)), (0.35, (218, 224, 255)), (0.68, (242, 212, 246)), (1.0, (253, 206, 232))], [30, 27, 51], [235, 230, 250]),
    ("glacier", "Start Hub · 冰川海盐", [(0.0, (176, 226, 253)), (0.45, (206, 222, 253)), (1.0, (194, 244, 234))], [15, 37, 55], [224, 242, 254]),
    ("peach", "Start Hub · 蜜桃晨雾", [(0.0, (254, 218, 186)), (0.5, (253, 212, 228)), (1.0, (232, 212, 254))], [52, 27, 34], [254, 236, 226]),
    ("mint", "Start Hub · 薄荷青柠", [(0.0, (184, 242, 218)), (0.5, (204, 230, 254)), (1.0, (244, 246, 198))], [17, 43, 36], [226, 248, 238]),
    ("lilac", "Start Hub · 丁香晚霞", [(0.0, (214, 204, 254)), (0.5, (246, 206, 238)), (1.0, (196, 222, 254))], [36, 24, 56], [234, 226, 254]),
    ("champagne", "Start Hub · 香槟奶杏", [(0.0, (254, 238, 178)), (0.5, (254, 222, 196)), (1.0, (252, 222, 238))], [48, 34, 22], [254, 242, 216]),
]


if __name__ == "__main__":
    for key, label, stops, text_rgb, fallback_rgb in THEME_SPECS:
        tdir = os.path.join(THEMES_DIR, key)
        img_dir = os.path.join(tdir, "images")
        make_gradient_png(os.path.join(img_dir, "frame.png"), 2560, 120, stops, (255, 255, 255, 0.05), (255, 255, 255, 0.16))
        make_gradient_png(os.path.join(img_dir, "toolbar.png"), 2560, 120, stops, (255, 255, 255, 0.32), (255, 255, 255, 0.48))
        manifest = {
            "manifest_version": 3,
            "name": label,
            "version": "1.1.0",
            "theme": {
                "images": {
                    "theme_frame": "images/frame.png",
                    "theme_frame_inactive": "images/frame.png",
                    "theme_toolbar": "images/toolbar.png",
                    "theme_tab_background": "images/frame.png",
                },
                "colors": {
                    "frame": fallback_rgb,
                    "frame_inactive": fallback_rgb,
                    "toolbar": [250, 248, 255],
                    "tab_text": text_rgb,
                    "tab_background_text": [int(c * 0.72 + 55) for c in text_rgb],
                    "bookmark_text": text_rgb,
                    "ntp_background": [248, 246, 255],
                    "ntp_text": text_rgb,
                    "omnibox_background": [255, 255, 255],
                    "omnibox_text": text_rgb,
                },
            },
        }
        with open(os.path.join(tdir, "manifest.json"), "w", encoding="utf-8") as f:
            json.dump(manifest, f, ensure_ascii=False, indent=2)
    print("Generated 6 gradient browser themes in", THEMES_DIR)
