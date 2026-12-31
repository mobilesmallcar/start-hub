"""Generate anti-aliased pastel sparkle PNG icons (16/32/48/128) with zero external dependencies."""

import math
import os
import struct
import zlib

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ICON_DIR = os.path.join(ROOT_DIR, "extension", "icons")


def write_png_rgba(path, width, height, pixels):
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
        raw.extend(pixels[y * width * 4 : (y + 1) * width * 4])

    ihdr = struct.pack("!IIBBBBB", width, height, 8, 6, 0, 0, 0)
    png = (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
        + chunk(b"IEND", b"")
    )
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(png)


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else (hi if v > hi else v)


def render_icon(size):
    ss = 4
    w = size * ss
    tl, tr, bl, br = (130, 192, 255), (250, 162, 212), (254, 224, 152), (188, 168, 252)

    hi = bytearray(w * w * 4)
    half = (w - 1) / 2.0
    rad = w * 0.24
    inner = half - rad

    for y in range(w):
        ny = y / (w - 1)
        dy = abs(y - half)
        for x in range(w):
            nx = x / (w - 1)
            dx = abs(x - half)
            dist = math.hypot(max(dx - inner, 0.0), max(dy - inner, 0.0)) - rad
            alpha = clamp(0.5 - dist * 0.85)
            if alpha <= 0.0:
                continue

            r = (tl[0] * (1 - nx) + tr[0] * nx) * (1 - ny) + (bl[0] * (1 - nx) + br[0] * nx) * ny
            g = (tl[1] * (1 - nx) + tr[1] * nx) * (1 - ny) + (bl[1] * (1 - nx) + br[1] * nx) * ny
            b = (tl[2] * (1 - nx) + tr[2] * nx) * (1 - ny) + (bl[2] * (1 - nx) + br[2] * nx) * ny

            gloss = clamp(1.0 - ny * 2.2) * 0.22
            r += (255 - r) * gloss
            g += (255 - g) * gloss
            b += (255 - b) * gloss

            sx = abs(nx - 0.5) / 0.30
            sy = abs(ny - 0.5) / 0.30
            star_cov = clamp((1.0 - ((sx ** 0.62) + (sy ** 0.62))) * 6.5 + 0.5)
            halo = clamp(1.0 - math.hypot(nx - 0.5, ny - 0.5) * 2.5) * 0.22
            mix = clamp(star_cov * 0.96 + halo * (1.0 - star_cov))

            idx = (y * w + x) * 4
            hi[idx] = int(round(clamp(r + (255 - r) * mix, 0, 255)))
            hi[idx + 1] = int(round(clamp(g + (255 - g) * mix, 0, 255)))
            hi[idx + 2] = int(round(clamp(b + (255 - b) * mix, 0, 255)))
            hi[idx + 3] = int(round(alpha * 255))

    out = bytearray(size * size * 4)
    for y in range(size):
        for x in range(size):
            sr = sg = sb = sa = 0
            for yy in range(ss):
                row_off = (y * ss + yy) * w
                for xx in range(ss):
                    idx = (row_off + x * ss + xx) * 4
                    a = hi[idx + 3]
                    sr += hi[idx] * a
                    sg += hi[idx + 1] * a
                    sb += hi[idx + 2] * a
                    sa += a
            oidx = (y * size + x) * 4
            if sa > 0:
                out[oidx] = int(round(sr / sa))
                out[oidx + 1] = int(round(sg / sa))
                out[oidx + 2] = int(round(sb / sa))
                out[oidx + 3] = int(round(sa / (ss * ss)))
    return out


if __name__ == "__main__":
    for sz in (16, 32, 48, 128):
        write_png_rgba(os.path.join(ICON_DIR, f"icon{sz}.png"), sz, sz, render_icon(sz))
    print("Generated icons in", ICON_DIR)
