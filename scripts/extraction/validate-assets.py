import hashlib
import json
import os
from PIL import Image

ASSETS = [
    ("hg", "assets-source/original/hero/HG.png", "research/reference/webflow-images/HG.png"),
    ("mg", "assets-source/original/hero/MG.png", "research/reference/webflow-images/MG.png"),
    ("vg", "assets-source/original/hero/VG.png", "research/reference/webflow-images/VG.png"),
    ("01", "assets-source/original/editorial/01.png", "research/reference/webflow-images/01.png"),
    ("02", "assets-source/original/editorial/02.png", "research/reference/webflow-images/02.png"),
    ("03", "assets-source/original/editorial/03.png", "research/reference/webflow-images/03.png"),
]

def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()

def inspect_img(path):
    im = Image.open(path)
    has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
    alpha_bounds = None
    min_a = None
    max_a = None
    transparent_rows_top = 0
    transparent_rows_bottom = 0
    bottom_edge_sample = None
    if has_alpha:
        rgba = im.convert("RGBA")
        alpha = rgba.getchannel("A")
        alpha_bounds = alpha.getbbox()
        ext = alpha.getextrema()
        min_a, max_a = ext[0], ext[1]
        if alpha_bounds:
            transparent_rows_top = alpha_bounds[1]
            transparent_rows_bottom = im.height - alpha_bounds[3]
        bottom_edge_sample = list(rgba.getpixel((im.width // 2, im.height - 1)))
    else:
        rgb = im.convert("RGB")
        bottom_edge_sample = list(rgb.getpixel((im.width // 2, im.height - 1)))

    return {
        "path": path,
        "bytes": os.path.getsize(path),
        "sha256": sha256_file(path),
        "width": im.width,
        "height": im.height,
        "aspectRatio": round(im.width / im.height, 4),
        "mode": im.mode,
        "format": im.format,
        "hasAlpha": has_alpha,
        "alphaExtrema": [min_a, max_a],
        "alphaBounds": alpha_bounds,
        "transparentRowsTop": transparent_rows_top,
        "transparentRowsBottom": transparent_rows_bottom,
        "bottomEdgeCenterPixel": bottom_edge_sample,
        "iccProfile": bool(im.info.get("icc_profile")),
    }

report = {}
for aid, master, webflow in ASSETS:
    m_info = inspect_img(master)
    w_info = inspect_img(webflow)
    report[aid] = {
        "master": m_info,
        "webflow": w_info,
        "exactBinaryMatch": m_info["sha256"] == w_info["sha256"],
    }

with open("research/manifests/image-validation.json", "w", encoding="utf-8") as f:
    json.dump(report, f, indent=2)

print(json.dumps(report, indent=2))
