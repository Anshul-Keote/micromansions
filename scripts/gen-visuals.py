#!/usr/bin/env python3
"""Generate Micromansions website visuals with Gemini (Nano Banana 2).

Fills gaps in the existing renders: dedicated cottage shots, the made-to-order
4BHK / 5BHK mansion concepts, and the social OG image.

Requirements:  pip install google-genai Pillow python-dotenv
Setup:         set GOOGLE_API_KEY in the environment, or in a .env file at the
               repo root (next to package.json). Get a key at
               https://aistudio.google.com/apikey
Run:           python scripts/gen-visuals.py
"""
import os
import sys
from pathlib import Path

from dotenv import load_dotenv
from google import genai
from google.genai import types

# Load .env / .env.local from the project root if present (no absolute paths
# so the script works on any machine).
ROOT = Path(__file__).resolve().parent.parent
for fname in (".env", ".env.local"):
    p = ROOT / fname
    if p.exists():
        load_dotenv(p)
OUT = Path(__file__).resolve().parent.parent / "public" / "img"
OUT.mkdir(parents=True, exist_ok=True)

STYLE = (
    "Photorealistic architectural visualization, professional real estate "
    "photography, warm golden-hour sunlight, soft long shadows, lush natural "
    "setting, ultra premium and aspirational, crisp detail, no text, no "
    "watermark, no logos, no people. "
)

JOBS = {
    "gen-cottage-saltbox": (
        "A single-storey modern prefab saltbox cottage with warm honey "
        "pinewood vertical cladding and a dark charcoal asymmetric shingle "
        "roof, large black-framed windows, a wide front timber deck with "
        "lounge chairs, set in a green wildflower meadow with scattered "
        "birch trees and distant hills.", "16:9"),
    "gen-cottage-cabana": (
        "A compact prefab garden cabana, low-pitch roof, pinewood cladding "
        "with charcoal trim, full-height glass sliding doors opening to a "
        "timber deck, surrounded by manicured garden and tall grasses, "
        "a couple of Adirondack chairs on the deck.", "4:3"),
    "gen-mansion-4bhk": (
        "A large luxury prefab modular mansion, two storeys, two joined "
        "gabled A-frame volumes connected by a flat-roof glass link, honey "
        "pinewood and charcoal cladding, expansive double-height glass "
        "walls, a wraparound timber deck, an infinity pool in front, "
        "landscaped lawns and pine forest behind, mountains on the horizon.",
        "16:9"),
    "gen-mansion-5bhk": (
        "A sprawling ultra-luxury prefab modular estate home, three joined "
        "A-frame and gable volumes on different levels stepping down a "
        "gentle slope, warm pinewood and dark cladding, vast glass facades "
        "glowing from within, multi-level decks, an infinity pool, "
        "fire pit lounge, expansive landscaped grounds at dusk.", "16:9"),
    "gen-usecase-beach": (
        "A cluster of small prefab A-frame cabins on a tropical beachfront, "
        "pinewood cladding, dark roofs, palm trees, white sand, turquoise "
        "sea, used as a boutique beach resort.", "4:3"),
    "gen-og": (
        "An elegant hero composition: a striking honey-pinewood prefab "
        "A-frame cabin with a dark roof and glowing windows on a green "
        "hillside at golden hour, generous warm sky above for a title "
        "overlay, cinematic and luxurious.", "16:9"),
}


def main():
    key = os.environ.get("GOOGLE_API_KEY")
    if not key:
        sys.exit("GOOGLE_API_KEY not found in LinkedIn/.env")
    client = genai.Client(api_key=key)
    for name, (prompt, aspect) in JOBS.items():
        dest = OUT / f"{name}.jpg"
        if dest.exists():
            print(f"skip {name} (exists)")
            continue
        try:
            resp = client.models.generate_content(
                model="gemini-3.1-flash-image-preview",
                contents=STYLE + prompt,
                config=types.GenerateContentConfig(
                    response_modalities=["TEXT", "IMAGE"],
                    image_config=types.ImageConfig(
                        aspect_ratio=aspect, image_size="2K"),
                ),
            )
            saved = False
            for part in resp.parts:
                if part.inline_data is not None:
                    from io import BytesIO
                    from PIL import Image
                    Image.open(BytesIO(part.inline_data.data)).convert(
                        "RGB").save(dest, quality=90)
                    saved = True
            print(f"{'ok  ' if saved else 'FAIL'} {name}")
        except Exception as e:  # noqa: BLE001
            print(f"FAIL {name}: {e}")


if __name__ == "__main__":
    main()
