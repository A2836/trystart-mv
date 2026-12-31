"""Extract the final wide-aperture frames from a local 4K master."""
from pathlib import Path
import csv
import os
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
with (root / 'archive/shots.csv').open(encoding='utf-8-sig') as source:
    shots = list(csv.DictReader(source))
targets = {int(s['poster']): root / s['image'] for s in shots}
studies = [731, 807, 808, 830, 910, 1566, 1572, 1578, 1584, 6193, 6223, 6224, 6259, 6277]
targets.update({n: root / f'book/studies/{n}.jpg' for n in studies})
if '--studies' in sys.argv:
    targets = {n: targets[n] for n in studies}
terms = [f'eq(n\\,{n})' for n in sorted(targets)]
while len(terms) > 1:
    terms = ['(' + '+'.join(terms[i:i+5]) + ')' for i in range(0, len(terms), 5)]
from tempfile import TemporaryDirectory
with TemporaryDirectory(dir=root) as temp:
    subprocess.run([os.getenv('ff', 'ffmpeg'), '-v', 'error', '-i', sys.argv[1],
                    '-vf', f'select={terms[0]},crop=iw:ih*536/720:0:ih*92/720,scale=1440:604:flags=lanczos',
                    '-fps_mode', 'vfr', '-q:v', '2', '-start_number', '1', f'{temp}/%03d.jpg'], check=True)
    assert len(list(Path(temp).glob('*.jpg'))) == len(targets)
    for i, frame in enumerate(sorted(targets), 1):
        targets[frame].parent.mkdir(exist_ok=True, parents=True)
        (Path(temp) / f'{i:03}.jpg').replace(targets[frame])
