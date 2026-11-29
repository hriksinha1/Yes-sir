#!/usr/bin/env python3
"""Build the optimised, responsive images the page serves.

Source files live in assets/images-source/ (never served). This script writes
resized WebP files, icons and the share image to public/images/. Re-run it after
replacing a source photograph:

    python3 scripts/build-images.py

Requires Pillow. Output names are <name>-<width>.webp, so `srcset` can list the
widths that exist. Widths never exceed the source width (no upscaling).
"""

import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets" / "images-source"
OUTPUT = ROOT / "public" / "images"

PHOTO_WIDTHS = (640, 960, 1280, 1672)
PHOTO_QUALITY = 74

# Photographs used on the page. Keep this list in sync with src/data/images.ts.
PHOTOS = (
    "trust-session-5.webp",
    "trust-session-3.webp",
    "trust-session.webp",
    "trust-session-2.webp",
    "massage-therapy.webp",
    "yesroom.webp",
    "looks-makeover.webp",
    "fitness-training.webp",
    "meditation.webp",
    "body-hair-removal.webp",
)

# Small marks shown at a fixed size: (source, output stem, width in px).
MARKS = (
    ("yes-sir-logo.png", "yes-sir-logo", 320),
    ("trust-badge-1.png", "badge-privacy", 160),
    ("trust-badge-2.png", "badge-lgbtq", 160),
    ("trust-badge-3.png", "badge-certified", 160),
    # Google's official "Get it on Google Play" badge, trimmed of its built-in clear space (3x for retina).
    ("badge-google-play.png", "store-google-play", 444),
)


def save_webp(image: Image.Image, path: Path, quality: int) -> None:
    image.save(path, "WEBP", quality=quality, method=6)
    print(f"{path.relative_to(ROOT)}  {image.size[0]}x{image.size[1]}  {path.stat().st_size // 1024} KB")


def resize_to_width(image: Image.Image, width: int) -> Image.Image:
    height = round(image.height * width / image.width)
    return image.resize((width, height), Image.Resampling.LANCZOS)


def build_photos() -> None:
    for name in PHOTOS:
        image = Image.open(SOURCE / name).convert("RGB")
        stem = Path(name).stem
        widths = [w for w in PHOTO_WIDTHS if w < image.width] + [image.width]
        for width in sorted(set(widths)):
            save_webp(resize_to_width(image, width), OUTPUT / f"{stem}-{width}.webp", PHOTO_QUALITY)


def build_marks() -> None:
    for source, stem, width in MARKS:
        image = Image.open(SOURCE / source).convert("RGBA")
        image = image.crop(image.getbbox())
        save_webp(resize_to_width(image, width), OUTPUT / f"{stem}.webp", 88)
    # A PNG copy of the logo for structured data and email clients.
    logo = Image.open(SOURCE / "yes-sir-logo.png").convert("RGBA")
    logo = resize_to_width(logo.crop(logo.getbbox()), 512)
    logo.save(OUTPUT / "yes-sir-logo.png", optimize=True)
    print(f"public/images/yes-sir-logo.png  {logo.size[0]}x{logo.size[1]}")


def build_icons() -> None:
    """Square app icons from the 'YES' part of the wordmark, on the black canvas."""
    logo = Image.open(SOURCE / "yes-sir-logo.png").convert("RGBA")
    logo = logo.crop(logo.getbbox())
    # The yellow 'YES' sits in the left 47% and the top 72% of the trimmed wordmark.
    mark = logo.crop((0, 0, round(logo.width * 0.47), round(logo.height * 0.72)))
    for size, name in ((32, "favicon-32.png"), (180, "apple-touch-icon.png")):
        canvas = Image.new("RGBA", (size, size), (0, 0, 0, 255))
        inner = round(size * 0.84)
        fitted = mark.copy()
        fitted.thumbnail((inner, inner), Image.Resampling.LANCZOS)
        canvas.alpha_composite(fitted, ((size - fitted.width) // 2, (size - fitted.height) // 2))
        canvas.convert("RGB").save(OUTPUT / name, optimize=True)
        print(f"public/images/{name}")


def build_exact_copies() -> None:
    """Artwork that must not be redrawn or recompressed."""
    # Apple's official "Download on the App Store" badge, byte for byte.
    shutil.copyfile(SOURCE / "badge-app-store.svg", OUTPUT / "store-app-store.svg")
    print("public/images/store-app-store.svg")
    # The business's WhatsApp QR, re-saved losslessly. Verified to decode to wa.me/919147212865?text=Hi.
    qr = Image.open(SOURCE / "whatsapp-qr.jpg").convert("L")
    qr.save(OUTPUT / "whatsapp-qr.png", optimize=True)
    print("public/images/whatsapp-qr.png")


def build_share_image() -> None:
    """1200x630 Open Graph image cropped from the hero photograph."""
    photo = Image.open(SOURCE / "trust-session-5.webp").convert("RGB")
    target_ratio = 1200 / 630
    crop_height = photo.height
    crop_width = round(crop_height * target_ratio)
    left = min(photo.width - crop_width, round(photo.width * 0.12))
    share = photo.crop((left, 0, left + crop_width, crop_height)).resize((1200, 630), Image.Resampling.LANCZOS)
    path = OUTPUT / "og-image.jpg"
    share.save(path, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"public/images/og-image.jpg  {path.stat().st_size // 1024} KB")


if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    build_photos()
    build_marks()
    build_icons()
    build_exact_copies()
    build_share_image()
