"""Check conversion completeness, links, figures and the PDF edition (stdlib only)."""
import hashlib
import html
import json
import re
from pathlib import Path

PDF_SHA256 = 'f573b6c63c74f2689add5de7aa97ad88daa908548fc24bb5b1e4ca013b2faace'

root = Path(__file__).resolve().parents[1]
book = json.loads((root / 'content/handbook.json').read_text(encoding='utf8'))
assert len(book) == 31, 'Missing chapters or reference material'
ids = {c['slug']: set(html.unescape(x) for x in re.findall(r'id="([^"]+)"', c['html'])) for c in book}
assert len(ids) == len(book), 'Duplicate chapter slug'
figures = 0
for chapter in book:
    for slug, anchor in re.findall(r'href="/guide/([^"#/]+)/?(?:#([^"]+))?"', chapter['html']):
        assert slug in ids or slug == 'pdf', (chapter['slug'], slug)
        if anchor:
            assert html.unescape(anchor) in ids[slug], (chapter['slug'], anchor)
    assert not re.search(r'\\(?:gui|menu|file|appname|appversion|begin|ref)\b', chapter['text']), chapter['slug']
    assert not re.search(r'<span class="math[^>]*>\s*\\', chapter['html']), f'Unconverted math in {chapter["slug"]}'
    assert not re.search(r'<script\b|\son\w+=', chapter['html']), chapter['slug']
    assert '\ufffd' not in chapter['html'], chapter['slug']
    for src in re.findall(r'<img\b[^>]*\ssrc="([^"]+)"', chapter['html']):
        assert src.startswith('/guide/figures/') and (root / 'public' / src.lstrip('/')).is_file(), (chapter['slug'], src)
        figures += 1
source = '\n'.join(p.read_text(encoding='utf8') for folder in ['chapters', 'backmatter', 'frontmatter'] for p in (root / 'content/guide-source' / folder).glob('*.tex'))
labels = set(re.findall(r'\\label\{([^}]+)\}', source))
assert not labels - set().union(*ids.values()), 'Missing source anchors'
expected_figures = len(re.findall(r'\\screenshot\b', source)) + len(re.findall(r'\\includegraphics\b', source))
assert figures == expected_figures, f'{figures} images online, {expected_figures} in the book'
pdf = root / 'public/docs/e-CALLISTO_FITS_Analyzer_User_Guide_v3.3.0.pdf'
assert hashlib.sha256(pdf.read_bytes()).hexdigest() == PDF_SHA256, 'PDF does not match original'
print(f'Validated {len(book)} chapters/reference pages, {len(labels)} source anchors, {figures} images and the original {pdf.stat().st_size:,}-byte PDF.')
