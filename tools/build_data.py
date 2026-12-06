"""Combine the five lottery JSON files into data.js, which index.html loads.

Usage:  python build_data.py <folder with the JSON files> <path of data.js>
Expected files in the folder: thai.json, lao.json, hanoi.json, gsb.json, baac.json
(each a JSON array of draws, as written by the update_*.ps1 scripts).
"""
import json
import os
import sys
from datetime import datetime, timezone, timedelta

TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']
BKK = timezone(timedelta(hours=7))
IDS = ['thai', 'lao', 'hanoi', 'gsb', 'baac']


def thai_time(dt):
    dt = dt.astimezone(BKK)
    return f"{dt.day} {TH_MONTHS[dt.month - 1]} {dt.year + 543} {dt.hour:02d}:{dt.minute:02d} น."


def main():
    src, out = sys.argv[1], sys.argv[2]
    data = {'meta': {'built': thai_time(datetime.now(timezone.utc))}}
    for lid in IDS:
        path = os.path.join(src, lid + '.json')
        with open(path, encoding='utf-8-sig') as f:
            rows = json.load(f)
        if not isinstance(rows, list) or not rows:
            raise SystemExit(f'{path}: no draws')
        mtime = datetime.fromtimestamp(os.path.getmtime(path), timezone.utc)
        data[lid] = rows
        data['meta'][lid] = {'updated': thai_time(mtime), 'count': len(rows),
                             'latest': max(r['date'] for r in rows), 'oldest': min(r['date'] for r in rows)}
    text = 'window.LOTTO_DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
    with open(out, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)
    for lid in IDS:
        m = data['meta'][lid]
        print(f"{lid}: {m['count']} draws {m['oldest']} .. {m['latest']}")
    print(f'wrote {out} ({len(text.encode("utf-8"))} bytes)')


if __name__ == '__main__':
    main()
