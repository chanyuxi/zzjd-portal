"""Rebuild the local WOFF2 files from the upstream Noto SC variable fonts."""
from pathlib import Path
import re
import sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
text = ''.join(path.read_text(encoding='utf-8') for path in (root / 'src').rglob('*.ts*'))
characters = {ord(c) for c in text if ord(c) > 127} | set(range(32, 127))
# Include literal headings and data-driven page, brand, service and guide titles.
headings = ''.join(re.findall(r'<h[12][^>]*>(.*?)</h[12]>', text, re.S))
headings += ''.join(re.findall(r"(?:name|heading): '([^']+)'", text))
headings = re.sub(r'<[^>]+>|{[^}]+}', '', headings)


def build(source, name, weights, points):
    font = TTFont(source)
    options = subset.Options()
    options.layout_features = ['kern', 'tnum']
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=points)
    subsetter.subset(font)
    instantiateVariableFont(font, {'wght': weights}, inplace=True)
    font.flavor = 'woff2'
    output = root / 'public' / 'fonts' / f'zzjd-{name}.woff2'
    font.save(output)
    print(name, len(font.getBestCmap()), 'characters,', output.stat().st_size, 'bytes')


build(sys.argv[1], 'sans', (400, 400, 600), characters)
build(sys.argv[2], 'display', 700, set(map(ord, headings)))
build(sys.argv[3], 'latin', (400, 400, 600), set(range(32, 127)))
