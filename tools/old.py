# Some phones from before 2024 do not know the CSS function light-dark(). They get old.css: the same look, light colours only.
# Run after every change to style.css: python3 tools/old.py
import pathlib, re

here = pathlib.Path(__file__).resolve().parent.parent
css = (here / 'style.css').read_text()
out, i = [], 0
while (j := css.find('light-dark(', i)) >= 0:
    out.append(css[i:j])
    k = start = j + len('light-dark(')
    depth, comma = 0, None
    while depth >= 0:
        depth += {'(': 1, ')': -1}.get(css[k], 0)
        if css[k] == ',' and depth == 0 and comma is None:
            comma = k
        k += 1
    css = css[:start] + css[start:comma] + css[k:]      # keep the light value, drop the dark one
    css, i = css[:j] + css[start:], j
out.append(css[i:])
css = ''.join(out)
css = css.replace('color-scheme:light dark', 'color-scheme:light').replace('@media(prefers-color-scheme:dark){:root{--night:1}}', '')
css = re.sub(r':root\[data-theme=dark\]\{[^}]*\}', '', css)
(here / 'old.css').write_text(css)
