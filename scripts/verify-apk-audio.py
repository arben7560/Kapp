"""Verify APK media against the current `npm run audit:audio` inventory."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import zipfile

root = Path(__file__).resolve().parents[1]
inventory = json.loads((root / "tmp/audio-audit/assets.json").read_text(encoding="utf-8"))
apk = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "android/app/build/outputs/apk/release/app-release.apk"
errors = []
# AAPT2 shortens ZIP paths in optimized releases; resolve the original resource names.
sdk_path = os.environ.get("ANDROID_HOME") or os.environ.get("ANDROID_SDK_ROOT")
local_properties = root / "android/local.properties"
if not sdk_path and local_properties.exists():
    match = re.search(r"^sdk\.dir=(.+)$", local_properties.read_text(encoding="utf-8"), re.MULTILINE)
    if match:
        sdk_path = match.group(1).strip().replace("\\:", ":").replace("\\\\", "\\")
if not sdk_path:
    sys.exit("Android SDK not found. Set ANDROID_HOME or android/local.properties.")
sdk = Path(sdk_path)
aapt_candidates = sorted((sdk / "build-tools").glob("*/aapt2.exe"), reverse=True)
if not aapt_candidates:
    sys.exit("aapt2.exe not found. Set ANDROID_HOME to the Android SDK directory.")
dump = subprocess.run([str(aapt_candidates[0]), "dump", "resources", str(apk)], capture_output=True, text=True, encoding="utf-8", check=True).stdout
resource_paths = {}
resource_name = None
for line in dump.splitlines():
    match = re.match(r"\s*resource 0x[0-9a-f]+ raw/(\S+)", line)
    if match:
        resource_name = match.group(1)
    elif re.match(r"\s*resource ", line):
        resource_name = None
    elif resource_name:
        match = re.search(r"\(file\) (\S+)", line)
        if match:
            resource_paths[resource_name] = match.group(1)
with zipfile.ZipFile(apk) as archive:
    names = archive.namelist()
    expected_resources = set()
    for entry in inventory["androidResources"]:
        resource_name = Path(entry["resource"]).stem
        resource = resource_paths.get(resource_name, entry["resource"])
        expected_resources.add(resource)
        if names.count(resource) != 1:
            errors.append({"asset": entry["asset"], "error": "Missing or duplicated APK resource", "resource": resource})
            continue
        # Compare with the current source, so a stale inventory cannot validate an old APK.
        source_hash = hashlib.sha256((root / entry["asset"]).read_bytes()).hexdigest()
        packaged_hash = hashlib.sha256(archive.read(resource)).hexdigest()
        if packaged_hash != source_hash or source_hash != entry["sha256"]:
            errors.append({"asset": entry["asset"], "error": "Packaged/source/inventory bytes differ"})
    packaged_media = [name for name in names if Path(name).suffix.lower() in {".mp3", ".wav", ".m4a", ".aac", ".ogg", ".flac", ".mp4", ".webm", ".mov"}]
    unexpected_media = sorted(set(packaged_media) - expected_resources)
    if unexpected_media:
        errors.append({"error": "Unreferenced media remain in the APK; clean generated release resources", "resources": unexpected_media})
summary = {"apk": str(apk), "checked": len(inventory["androidResources"]), "packagedMedia": len(packaged_media), "errors": errors}
(root / "tmp/audio-audit/apk-verification.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(summary, ensure_ascii=True, indent=2))
sys.exit(1 if errors else 0)
