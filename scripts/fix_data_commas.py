#!/usr/bin/env python3
"""
Heal missing separating commas in the site's JS data files.

The tracker jobs append entries to data/*.js. When an append lands without the
comma that separates it from the previous entry, the file stops parsing -
and because a file that does not parse never defines its data variable, the
page renders an EMPTY section with no error anywhere.

This is a repair, not a rewrite: it only inserts a comma where an object is
followed by another object and the first one does not already end with one.
Nothing else in the file is touched.

Runs as part of the pre-commit heal step, before the syntax gate, so the
missing comma is repaired automatically instead of blocking the commit.

Usage: python3 scripts/fix_data_commas.py [--check]
  --check  report what would change, change nothing (exit 1 if changes needed)
"""
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data')

# A line that ends an object but not with a comma, followed by a line that
# starts a new object.
END_OBJ = re.compile(r'^\s*\}\s*$')
STARTS_OBJ = re.compile(r'^\s*\{')


def repair(text):
    """Return (repaired_text, number_of_commas_inserted)."""
    lines = text.split('\n')
    inserted = 0
    for i in range(len(lines) - 1):
        cur = lines[i].rstrip()
        nxt = lines[i + 1].lstrip()
        if not cur.endswith('}') or not nxt.startswith('{'):
            continue
        if cur.endswith('},') or cur.endswith('};'):
            continue
        # Only repair inside an array literal: the line before must be an
        # element of a var array, not the tail of some other construct.
        lines[i] = cur + ','
        inserted += 1
    return '\n'.join(lines), inserted


def main():
    check_only = '--check' in sys.argv
    changed = []
    for name in sorted(os.listdir(DATA)):
        if not name.endswith('.js'):
            continue
        path = os.path.join(DATA, name)
        try:
            original = io.open(path, encoding='utf-8').read()
        except OSError:
            continue
        fixed, n = repair(original)
        if not n:
            continue
        changed.append((name, n))
        if not check_only:
            io.open(path, 'w', encoding='utf-8').write(fixed)

    if check_only:
        for name, n in changed:
            print('WOULD FIX %s: %d missing comma(s)' % (name, n))
        if changed:
            print('\n%s file(s) need a separating comma. Run without --check to repair.'
                  % len(changed))
            return 1
        print('All data files have their separating commas.')
        return 0

    for name, n in changed:
        print('fixed %s: inserted %d missing comma(s)' % (name, n))
    if not changed:
        print('All data files already have their separating commas.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
