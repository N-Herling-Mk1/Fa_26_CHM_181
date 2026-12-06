#!/usr/bin/env python3
"""Clear PowerPoint's "Hide Slide" flag on every slide of one or more .pptx files, in place.

Edits only the show="0" attribute on each <p:sld> root; every other byte of every part is copied
unchanged. Usage:  python tools/unhide_slides.py slides/decks/*.pptx
"""
import os, re, sys, zipfile

FLAG = re.compile(rb'(<p:sld\b[^>]*?)\s+show="0"')
SLIDE = re.compile(r"ppt/slides/slide\d+\.xml")

def unhide(path):
    tmp = path + ".tmp"
    n = 0
    with zipfile.ZipFile(path) as zin, zipfile.ZipFile(tmp, "w") as zout:
        for info in zin.infolist():
            data = zin.read(info.filename)
            if SLIDE.fullmatch(info.filename):
                data, k = FLAG.subn(rb"\1", data, count=1)
                n += k
            zout.writestr(info, data, compress_type=info.compress_type)
    os.replace(tmp, path)
    return n

if __name__ == "__main__":
    files = sys.argv[1:]
    total = 0
    for i, f in enumerate(files, 1):
        k = unhide(f)
        total += k
        print(f"[{i:2d}/{len(files)}] {os.path.basename(f):32s} unhid {k:3d} slides", flush=True)
    print(f"done: {total} slides unhidden across {len(files)} decks")
