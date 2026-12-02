"""Build the site: inline Lucide icon paths and the JS sources into single-file pages."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'src'
import base64
_icons = json.loads((src / 'icons.json').read_text())
# project logos (from each project's own repo/site) as <image> data URIs, keyed logo-<name>
for f in sorted((src / 'logos').glob('*')):
    mime = 'image/svg+xml' if f.suffix == '.svg' else 'image/png'
    uri = f'data:{mime};base64,' + base64.b64encode(f.read_bytes()).decode()
    _icons['logo-' + f.stem] = f'<image href="{uri}" x="0" y="0" width="24" height="24" preserveAspectRatio="xMidYMid meet"/>'
icons = json.dumps(_icons)

deck = (src / 'deck.html').read_text()
slides = '\n'.join((src / f).read_text() for f in sorted(p.name for p in src.glob('slides*.js')))
deck = (deck.replace('__ICONS__', icons).replace('__ENGINE__', (src / 'i18n.js').read_text().replace('__ZH__', (src / 'zh.json').read_text()) + '\n' + (src / 'engine.js').read_text())
            .replace('__SLIDES__', slides).replace('__BOOT__', (src / 'boot.js').read_text()))
(root / 'index.html').write_text(deck)
print('wrote index.html')

styles = (src / 'styles.html').read_text().replace('__ICONS__', icons)
(root / 'styles').mkdir(exist_ok=True)
(root / 'styles/index.html').write_text(styles)
print('wrote styles/index.html')
