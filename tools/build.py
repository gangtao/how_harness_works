"""Build the site: inline Lucide icon paths and the JS sources into single-file pages."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'src'
icons = json.dumps(json.loads((src / 'icons.json').read_text()))

deck = (src / 'deck.html').read_text()
slides = '\n'.join((src / f).read_text() for f in sorted(p.name for p in src.glob('slides*.js')))
deck = (deck.replace('__ICONS__', icons).replace('__ENGINE__', (src / 'engine.js').read_text())
            .replace('__SLIDES__', slides).replace('__BOOT__', (src / 'boot.js').read_text()))
(root / 'index.html').write_text(deck)
print('wrote index.html')

styles = (src / 'styles.html').read_text().replace('__ICONS__', icons)
(root / 'styles').mkdir(exist_ok=True)
(root / 'styles/index.html').write_text(styles)
print('wrote styles/index.html')
