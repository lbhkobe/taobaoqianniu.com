import re

content = open('d:/Whale/taobao.com/login.html', 'r', encoding='utf-8', errors='ignore').read()

links = re.findall(r'<link[^>]*href="([^"]+)"[^>]*>', content)
scripts = re.findall(r'<script[^>]*src="([^"]+)"[^>]*>', content)

print('\n=== Sample CSS References in HTML ===')
for l in links[:5]:
    print(f'  {l}')

print('\n=== Sample JS References in HTML ===')
for s in scripts[:5]:
    print(f'  {s}')

print(f'\nTotal CSS references: {len(links)}')
print(f'Total JS references: {len(scripts)}')
