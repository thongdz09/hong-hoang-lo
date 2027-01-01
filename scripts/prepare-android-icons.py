from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets" / "icons" / "icon-512.png"
RES = ROOT / "android" / "app" / "src" / "main" / "res"

if not SOURCE.exists():
    raise SystemExit(f"Missing game app icon: {SOURCE}")

# The 512px source is intentionally retained at each density. Android downsizes
# it as needed, while high-density launchers keep the original sharp artwork.
for folder in ("mipmap-mdpi", "mipmap-hdpi", "mipmap-xhdpi", "mipmap-xxhdpi", "mipmap-xxxhdpi"):
    target = RES / folder
    target.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(SOURCE, target / "ic_launcher.png")
    shutil.copyfile(SOURCE, target / "ic_launcher_round.png")

# Remove the template adaptive-icon selectors so the density-specific HHL icons
# are used instead of the default Capacitor placeholder.
for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
    adaptive = RES / "mipmap-anydpi-v26" / name
    if adaptive.exists():
        adaptive.unlink()

print("Applied Hồng Hoang Lộ launcher icon to Android resources.")
