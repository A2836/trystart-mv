from pathlib import Path
p=Path('shots.txt')
s=p.read_text().splitlines()
beat=lambda row:int(row.split('|')[0])
rows=[l for l in s if beat(l)<240]
for file in ('verse2.txt','solo.txt','reprise.txt'):
 rows.extend(Path(file).read_text().splitlines())
rows.extend(l for l in s if beat(l)>=820)
assert all(beat(a)<beat(b) for a,b in zip(rows,rows[1:]))
p.write_text('\n'.join(rows)+'\n')
