#!/usr/bin/env python3
"""Fetch, subset, and convert the project's OFL fonts from Google Fonts."""

from pathlib import Path
import subprocess
import sys
import tempfile
from urllib.request import urlretrieve


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "fonts"
SOURCE_REVISION = "5026800714d07231937d92eb4cceabf06e05d74e"
BASE_URL = f"https://raw.githubusercontent.com/google/fonts/{SOURCE_REVISION}/ofl"
LATIN_UNICODES = (
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,"
    "U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,"
    "U+2212,U+2215,U+FEFF,U+FFFD"
)


def build_font(source_url: str, output_name: str, unicode_range: str, workdir: Path) -> None:
    source = workdir / Path(source_url).name
    urlretrieve(source_url, source)
    target = OUTPUT / output_name
    subprocess.run(
        [
            sys.executable,
            "-m",
            "fontTools.subset",
            str(source),
            f"--output-file={target}",
            "--flavor=woff2",
            f"--unicodes={unicode_range}",
            "--layout-features=*",
            "--name-IDs=*",
            "--name-languages=*",
        ],
        check=True,
    )


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    fonts = [
        ("leaguespartan/LeagueSpartan[wght].ttf", "league-spartan-latin.woff2", LATIN_UNICODES),
        ("poppins/Poppins-Regular.ttf", "poppins-400-latin.woff2", LATIN_UNICODES),
        ("poppins/Poppins-Medium.ttf", "poppins-500-latin.woff2", LATIN_UNICODES),
        ("poppins/Poppins-SemiBold.ttf", "poppins-600-latin.woff2", LATIN_UNICODES),
        ("poppins/Poppins-Bold.ttf", "poppins-700-latin.woff2", LATIN_UNICODES),
    ]
    rupee_fonts = [
        ("poppins/Poppins-Regular.ttf", "poppins-400-rupee.woff2"),
        ("poppins/Poppins-Medium.ttf", "poppins-500-rupee.woff2"),
        ("poppins/Poppins-SemiBold.ttf", "poppins-600-rupee.woff2"),
        ("poppins/Poppins-Bold.ttf", "poppins-700-rupee.woff2"),
    ]

    with tempfile.TemporaryDirectory(prefix="yes-sir-fonts-") as directory:
        workdir = Path(directory)
        for source, output, unicode_range in fonts:
            build_font(f"{BASE_URL}/{source}", output, unicode_range, workdir)
        for source, output in rupee_fonts:
            build_font(f"{BASE_URL}/{source}", output, "U+20B9", workdir)
        for family, output in (
            ("leaguespartan", "OFL-League-Spartan.txt"),
            ("poppins", "OFL-Poppins.txt"),
        ):
            urlretrieve(f"{BASE_URL}/{family}/OFL.txt", OUTPUT / output)


if __name__ == "__main__":
    main()
