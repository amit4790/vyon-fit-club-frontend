"""One-off asset generation for Phase 2B Track 1 (hero + logo + favicon)."""
from __future__ import annotations

import struct
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
HERO_SRC = ROOT / "src/assets/images/gym/hero-interior.webp"
LOGO_SRC = ROOT / "src/assets/images/logo/vyon-logo.jpg"
PUBLIC = ROOT / "public"

HERO_960 = ROOT / "src/assets/images/gym/hero-interior-960w.webp"
LOGO_NAV = ROOT / "src/assets/images/logo/vyon-logo-nav.webp"
LOGO_FOOTER = ROOT / "src/assets/images/logo/vyon-logo-footer.webp"
FAVICON_PNG = PUBLIC / "favicon-32x32.png"
APPLE_TOUCH = PUBLIC / "apple-touch-icon.png"
FAVICON_ICO = PUBLIC / "favicon.ico"


def save_webp(img: Image.Image, path: Path, quality: int = 84) -> None:
    img.save(path, format="WEBP", quality=quality, method=6)


def fit_max_side(img: Image.Image, max_side: int) -> Image.Image:
    w, h = img.size
    scale = min(max_side / w, max_side / h, 1.0)
    if scale >= 1.0:
        return img.copy()
    nw, nh = max(1, int(w * scale)), max(1, int(h * scale))
    return img.resize((nw, nh), Image.Resampling.LANCZOS)


def write_ico(png_path: Path, ico_path: Path) -> None:
    img = Image.open(png_path).convert("RGBA")
    img = img.resize((32, 32), Image.Resampling.LANCZOS)
    ico_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(ico_path, format="ICO", sizes=[(32, 32)])


def main() -> None:
    hero = Image.open(HERO_SRC)
    hero_960 = hero.resize(
        (960, int(hero.height * (960 / hero.width))),
        Image.Resampling.LANCZOS,
    )
    save_webp(hero_960, HERO_960, quality=82)

    logo = Image.open(LOGO_SRC)
    save_webp(fit_max_side(logo, 96), LOGO_NAV, quality=88)
    save_webp(fit_max_side(logo, 48), LOGO_FOOTER, quality=88)

    fav = fit_max_side(logo, 32).convert("RGBA")
    fav.save(FAVICON_PNG, format="PNG", optimize=True)

    apple = fit_max_side(logo, 180)
    if apple.mode != "RGB":
        apple = apple.convert("RGB")
    apple.save(APPLE_TOUCH, format="PNG", optimize=True)

    write_ico(FAVICON_PNG, FAVICON_ICO)

    for label, path in [
        ("hero-960w", HERO_960),
        ("logo-nav", LOGO_NAV),
        ("logo-footer", LOGO_FOOTER),
        ("favicon-32", FAVICON_PNG),
        ("apple-touch", APPLE_TOUCH),
        ("favicon-ico", FAVICON_ICO),
    ]:
        print(f"{label}\t{path.stat().st_size}\t{path}")


if __name__ == "__main__":
    main()