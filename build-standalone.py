"""Regenerate the local question script and self-contained desktop app. Python standard library only."""
from pathlib import Path
import json, re, base64

root = Path(__file__).resolve().parent
bank = json.loads((root / 'questions.json').read_text(encoding='utf-8'))
data = 'globalThis.DMV_QUESTIONS=' + json.dumps(bank, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + ';'
(root / 'questions.js').write_text(data, encoding='utf-8')
html = (root / 'index.html').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="./style.css">', '<style>' + (root / 'style.css').read_text(encoding='utf-8') + '</style>')
for script in ['core.js', 'questions.js', 'app.js']:
    source = (root / script).read_text(encoding='utf-8')
    assert '</script' not in source.lower()
    html = html.replace('<script defer src="./' + script + '"></script>', '<script>' + source + '</script>')
# Scripts at the end run after the DOM is ready when opened directly.
scripts = re.findall(r'<script>[\s\S]*?</script>', html)
html = re.sub(r'<script>[\s\S]*?</script>', '', html)
html = html.replace('</body>', ''.join(scripts) + '</body>')
html = re.sub(r'<link rel="(?:manifest|apple-touch-icon|icon)"[^>]*>', '', html)
(root / 'DMV-Practice-Open-Me.html').write_text(html, encoding='utf-8')
assert 'src="./' not in html and 'href="./style.css"' not in html
print(f'Built standalone desktop app with {len(bank)} questions.')
