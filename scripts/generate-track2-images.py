"""Generate Phase 2B Track 2 landing image variants (masters unchanged)."""
from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
GYM = ROOT / "src/assets/images/gym"

# Masters used only as sources; landing imports *-720w / *-1280w variants.
MASTERS = [
    "cardio-zone.webp",
    "cta-banner.webp",
    "facility-overview.webp",
    "functional-zone.webp",
    "group-training.webp",
    "personal-training.webp",
    "strength-zone.webp",
]

WIDTHS = (720, 1280)
QUALITY = 82


def resize_to_width(img: Image.Image, width: int) -> Image.Image:
    if img.width <= width:
        return img.copy()
    height = max(1, int(img.height * (width / img.width)))
    return img.resize((width, height), Image.Resampling.LANCZOS)


def main() -> None:
    rows: list[tuple[str, int, int]] = []
    for name in MASTERS:
        source = GYM / name
        if not source.exists():
            print(f"skip missing {source}")
            continue
        img = Image.open(source)
        stem = source.stem
        for width in WIDTHS:
            out = GYM / f"{stem}-{width}w.webp"
            resized = resize_to_width(img, width)
            resized.save(out, format="WEBP", quality=QUALITY, method=6)
            rows.append((out.name, resized.width, out.stat().st_size))
            print(f"{out.name}\t{resized.width}x{resized.height}\t{out.stat().st_size}\t(from {name} {img.width}x{img.height})")

    master_bytes = sum((GYM / n).stat().st_size for n in MASTERS if (GYM / n).exists())
    variant_bytes = sum(size for _, _, size in rows)
    print(f"---\nmaster total bytes: {master_bytes}")
    print(f"variant total bytes: {variant_bytes}")


if __name__ == "__main__":
    main()