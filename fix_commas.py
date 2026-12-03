import re

# Fix regulatory.js - add comma after last existing entry before new block
with open('data/regulatory.js', 'r') as f:
    content = f.read()

# Find the pattern where a } is followed by \n  {date: (missing comma)
# My new entries start with "  {date:\"2026-12-02\",region:\"US\",title:\"CMS publishes"
# The entry before that should have a comma after }
old = 'new:true,src:\"Applying AI\"},\n  {date:"2026-12-02",region:"US",title:"CMS publishes'
new = 'new:true,src:\"Applying AI\"},\n  {date:"2026-12-02",region:"US",title:"CMS publishes'
# Actually the issue is the entry before CMS. Let me find it.

# Let me just find all cases where } is at end of line and next line starts with {
# but there's no comma
lines = content.split('\n')
for i in range(len(lines) - 1):
    stripped = lines[i].rstrip()
    if stripped.endswith('}') and not stripped.endswith('},') and not stripped.endswith('];') and not stripped.endswith('];;'):
        next_stripped = lines[i+1].lstrip()
        if next_stripped.startswith('{'):
            lines[i] = stripped + ','

content = '\n'.join(lines)

with open('data/regulatory.js', 'w') as f:
    f.write(content)

print('regulatory.js fixed')

# Fix emergingTrends.js
with open('data/emergingTrends.js', 'r') as f:
    content = f.read()

lines = content.split('\n')
for i in range(len(lines) - 1):
    stripped = lines[i].rstrip()
    if stripped.endswith('}') and not stripped.endswith('},') and not stripped.endswith('];') and not stripped.endswith('];;'):
        next_stripped = lines[i+1].lstrip()
        if next_stripped.startswith('{'):
            lines[i] = stripped + ','

content = '\n'.join(lines)

with open('data/emergingTrends.js', 'w') as f:
    f.write(content)

print('emergingTrends.js fixed')

# Fix globalMatrix.js
with open('data/globalMatrix.js', 'r') as f:
    content = f.read()

lines = content.split('\n')
for i in range(len(lines) - 1):
    stripped = lines[i].rstrip()
    if stripped.endswith('}') and not stripped.endswith('},') and not stripped.endswith('];') and not stripped.endswith('];;'):
        next_stripped = lines[i+1].lstrip()
        if next_stripped.startswith('{'):
            lines[i] = stripped + ','

content = '\n'.join(lines)

with open('data/globalMatrix.js', 'w') as f:
    f.write(content)

print('globalMatrix.js fixed')
