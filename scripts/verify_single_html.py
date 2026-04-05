content = open('d:/Whale/taobao.com/login.html', 'r', encoding='utf-8').read()
import re

html_tags = re.findall(r'<html', content)
print(f'HTML tags found: {len(html_tags)}')
print(f'File size: {len(content):,} chars ({len(content)//1024} KB)')
print(f'Ends with closing html tag: {content.strip().endswith("</html>")}')
print(f'Only one HTML document: {len(html_tags) == 1}')
