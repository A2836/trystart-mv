"""Verify the V12 archive after building or unpacking. Python 3.9+, stdlib."""
import csv
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]


def table(name):
    with (root / 'archive' / (name + '.csv')).open(encoding='utf-8-sig') as stream:
        return list(csv.DictReader(stream))


def content(name):
    return (root / name).read_text(encoding='utf-8')


def srt_time(frame):
    seconds, ms = divmod(round(int(frame)*1000/24), 1000)
    return f'00:{seconds//60:02}:{seconds%60:02},{ms:03}'


shots, cues, art = map(table, ('shots', 'cues', 'materials'))
data = json.loads(content('archive/data.js').split('=', 1)[1].strip().rstrip(';'))
assert len(shots) == 131 and len(cues) == 62 and len(art) == 20
assert len(data['shots']) == len(shots) and len(data['assets']) == len(art)
assert len(list((root/'pv/public').rglob('*.png'))) == 15
assert len(list((root/'frames').glob('*.jpg'))) == 131
assert sum(row['chapter'] == '大 Solo' for row in shots) == 57
start = 0
comp = content('pv/src/Composition.tsx')
assert comp.count('<Sequence ') == 131
for i, (s, record) in enumerate(zip(shots, data['shots']), 1):
    assert s == {k: str(v) for k, v in record.items()}
    end = int(s['frameOut'])
    assert int(s['id']) == i and int(s['frameIn']) == start == int(s['beatIn'])*8
    assert start <= int(s['poster']) < end and start + int(s['beats'])*8 == end
    assert (root/s['image']).read_bytes().startswith(b'\xff\xd8')
    assert (root/'pv/src'/(s['component'] + '.tsx')).is_file()
    assert f'{i:02} {s["title"]}"' in comp
    assert f'durationInFrames={{{end-start}}}><{s["component"]} k="{s["key"]}" b={{{start//8}}}' in comp
    if start:
        assert f'from={{{start}}}' in comp
    start = end
assert start == 6720
assert not any(s['lyrics'] for s in shots[48:105])
blocks = content('TryStart.srt').strip().split('\n\n')
assert len(blocks) == len(cues)
for s, block in zip(cues, blocks):
    assert block.splitlines() == [s['id'], srt_time(s['frameIn'])+' --> '+srt_time(s['frameOut']), s['text']]
for a, rec in zip(art, data['assets']):
    assert a == {k: str(v) for k, v in rec.items()}
    assert hashlib.sha256((root / a['image']).read_bytes()).hexdigest() == a['sha256']
for src in ['index.html', 'book/index.html', 'README.md', 'pv/README.md', 'docs/production.md', 'RIGHTS.md']:
    page = content(src)
    urls = (re.findall(r'(?:src|href)="([^"]+)"',page) if src.endswith('.html')
            else re.findall(r'\]\(([^)]+)\)',page))
    for link in urls:
        if not link.startswith(('https://', '#')):
            assert (root/src).parent.joinpath(link).exists(), (src, link)
assert content('book/index.html').count('<section') == 16
assert (root/'book/TryStart.pdf').read_bytes().startswith(b'%PDF')
print('OK — 131 shots, 6720 frames, 62 cues, 20 art files, 16-page layout and local links')
