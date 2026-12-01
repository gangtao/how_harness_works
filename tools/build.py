"""Inline the Lucide icon paths into each page in src/ and write the result to the site folders."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
icons = json.loads((root / 'src/icons.json').read_text())
pages = {'styles.html': 'styles/index.html'}
for src, out in pages.items():
    html = (root / 'src' / src).read_text().replace('__ICONS__', json.dumps(icons))
    (root / out).parent.mkdir(parents=True, exist_ok=True)
    (root / out).write_text(html)
    print('wrote', out)
