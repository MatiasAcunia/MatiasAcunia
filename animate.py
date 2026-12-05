"""Generate the profile's extended one-shot opening animation."""
from pathlib import Path
from io import BytesIO
import re
from PIL import Image
import cairosvg

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
W, H = 840, 340

def render(svg):
    return Image.open(BytesIO(cairosvg.svg2png(bytestring=svg.encode(), output_width=W, output_height=H))).convert("RGB")

def opening(source, target):
    header = re.sub(r"<animateTransform[^>]*/>", "", source.read_text(encoding="utf8"))
    final = render(header)
    first = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
    frames, delays = [], []
    for i in range(40):
        theta = i * 19
        ring = ''.join(f'<circle cx="420" cy="132" r="{j}" fill="none" stroke="#45483d" stroke-width=".75"/>' for j in range(35, 112, 4))
        body = f'<rect width="840" height="340" fill="#171916"/><rect x=".5" y=".5" width="839" height="339" rx="4" fill="none" stroke="#45473d"/><circle cx="420" cy="132" r="112" fill="#10120f" stroke="#65665a"/>{ring}<g transform="rotate({theta} 420 132)"><path d="M329 103Q345 57 390 33" fill="none" stroke="#888a7c" stroke-width="2.5"/><circle cx="420" cy="132" r="36" fill="#c66a40"/><path d="M397 118H443" stroke="#211e19"/><text x="420" y="142" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="24" fill="#171916">MA</text><circle cx="420" cy="132" r="2" fill="#171916"/></g><text x="420" y="282" text-anchor="middle" font-family="DejaVu Sans" font-size="25" font-weight="bold" fill="#e9e2d3">SOFTWARE DISCOGRAPHY</text><text x="420" y="309" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="11" letter-spacing="2" fill="#d5a16e">INDEPENDENT SOFTWARE RECORDS</text>'
        frame = render(first + body + '</svg>')
        if i >= 31:
            frame = Image.blend(frame, final, (i - 31) / 8)
        frames.append(frame)
        delays.append(100)
    frames.append(final)
    delays.append(5000)
    frames[0].save(target, save_all=True, append_images=frames[1:], duration=delays, optimize=True, disposal=1)
    with Image.open(target) as check:
        assert check.n_frames >= 30 and check.size == (W,H)
        assert "loop" not in check.info

for lang in ("es", "en"):
    suffix = "" if lang == "es" else "-en"
    opening(ASSETS / f"header{suffix}.svg", ASSETS / f"opening{suffix}.gif")
