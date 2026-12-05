#!/usr/bin/env python3
"""Make one self-contained copy of the Pulse of Life programme page, for reading anywhere
(Ana's claude.ai programme artifact) before a change goes live.

    python3 tools/pulse-of-life/standalone.py out.html
"""
import base64, re, sys
from pathlib import Path

site = Path(__file__).resolve().parent.parent.parent
h = (site / "The-Living-Year/pulse-of-life/index.html").read_text(encoding="utf-8")


def css(m):
    href = m.group(1).split("?")[0]
    if href.startswith("http"):
        return m.group(0)
    c = (site / href.lstrip("/")).read_text(encoding="utf-8")
    return "<style>\n" + re.sub(r"url\(([\"']?)/", r"url(\1https://anaseahawk.com/", c) + "\n</style>"


def js(m):
    src = m.group(1).split("?")[0]
    return "" if src.startswith("http") else "<script>" + (site / src.lstrip("/")).read_text(encoding="utf-8") + "</script>"


def img(m):
    f = site / m.group(1)
    return f'src="data:image/{f.suffix[1:].replace("jpg", "jpeg")};base64,{base64.b64encode(f.read_bytes()).decode()}"'


h = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, h)
h = re.sub(r'<script src="([^"]+)"( defer)?></script>', js, h)
h = re.sub(r' srcset="[^"]*"', "", h)
h = re.sub(r'src="/(assets/[^"]+)"', img, h)
h = re.sub(r'href="/', 'href="https://anaseahawk.com/', h)
h = re.sub(r"<title>.*?</title>", "<title>Pulse of Life Programme</title>", h)
h = re.sub(r'<form action="https://app.kit.com.*?</form>', '<p><a href="https://anaseahawk.com/The-Living-Year/guide/#receive">Receive the guide on AnaSeahawk.com →</a></p>', h, flags=re.S)
Path(sys.argv[1]).write_text(h, encoding="utf-8")
print(sys.argv[1], f"{len(h):,} bytes")
