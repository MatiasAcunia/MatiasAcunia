"""Render a one-shot animated masthead from the canonical SVGs."""
from pathlib import Path
from io import BytesIO
import math, re
from PIL import Image
import cairosvg

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"

def render(svg):
    return Image.open(BytesIO(cairosvg.svg2png(bytestring=svg.encode(), output_width=840, output_height=212))).convert("RGB")

def opening(source, target, lang):
    header = source.read_text(encoding="utf8")
    header = re.sub(r"<animateTransform[^>]*/>", "", header)
    first = '<svg xmlns="http://www.w3.org/2000/svg" width="840" height="212" viewBox="0 0 840 212">'
    frames = []
    delays = []
    final = render(header)
    for i in range(16):
        t = i / 15
        r = 68
        theta = i * 24
        ring = ''.join(f'<circle cx="420" cy="91" r="{j}" fill="none" stroke="#45483d" stroke-width=".8"/>' for j in range(24, 68, 4))
        body = f'<rect width="840" height="212" fill="#171916"/><circle cx="420" cy="91" r="{r}" fill="#10120f" stroke="#65665a"/>{ring}<g transform="rotate({theta} 420 91)"><path d="M365 73Q374 43 400 32" fill="none" stroke="#888a7c" stroke-width="2"/><circle cx="420" cy="91" r="22" fill="#c66a40"/><text x="420" y="96" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="14" fill="#171916">MA</text></g><text x="420" y="181" text-anchor="middle" font-family="DejaVu Sans" font-size="17" font-weight="bold" fill="#e9e2d3">SOFTWARE DISCOGRAPHY</text><text x="420" y="200" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="9" letter-spacing="2" fill="#d5a16e">INDEPENDENT SOFTWARE RECORDS</text>'
        frame = render(first + body + '</svg>')
        if t > .65:
            frame = Image.blend(frame, final, (t - .65) / .35)
        frames.append(frame)
        delays.append(95)
    frames.append(final)
    delays.append(4000)
    # No loop extension: keep the final masthead visible.
    frames[0].save(target, save_all=True, append_images=frames[1:], duration=delays, optimize=True, disposal=1)
    with Image.open(target) as check:
        assert check.n_frames >= 10 and check.size == (840, 212)

for lang in ("es", "en"):
    suffix = "" if lang == "es" else "-en"
    opening(ASSETS / f"header{suffix}.svg", ASSETS / f"opening{suffix}.gif", lang)
