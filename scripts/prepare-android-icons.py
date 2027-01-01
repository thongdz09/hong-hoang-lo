from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets" / "icons" / "icon-512.png"
RES = ROOT / "android" / "app" / "src" / "main" / "res"

if not SOURCE.exists():
    raise SystemExit(f"Missing game app icon: {SOURCE}")

icon = Image.open(SOURCE).convert("RGBA")
sizes = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}

for folder, size in sizes.items():
    target = RES / folder
    target.mkdir(parents=True, exist_ok=True)
    resized = icon.resize((size, size), Image.Resampling.LANCZOS)
    resized.save(target / "ic_launcher.png", optimize=True)
    resized.save(target / "ic_launcher_round.png", optimize=True)

# The generated Capacitor template contains a default adaptive icon.
# Remove only those XML selectors so Android uses the project-owned
# density-specific icons above instead of the Capacitor placeholder.
for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
    adaptive = RES / "mipmap-anydpi-v26" / name
    if adaptive.exists():
        adaptive.unlink()

print("Applied Hồng Hoang Lộ icon to Android launcher resources.")
