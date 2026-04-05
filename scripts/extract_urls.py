import re
import os

# Read the HTML file
with open('d:/Whale/taobao.com/login.html', 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Find all URLs in src and href attributes
urls = set(re.findall(r'(?:src|href)=["\']((?:https?:)?//[^"\']+)["\']', content))

# Also find URLs in style attributes and inline styles
style_urls = set(re.findall(r'url\(["\']?((?:https?:)?//[^"\')]+)["\']?\)', content))
urls.update(style_urls)

# Filter to only remote URLs
remote_urls = [u for u in urls if u.startswith('http://') or u.startswith('https://') or u.startswith('//')]

# Print unique URLs
for url in sorted(remote_urls):
    print(url)

print(f"\nTotal: {len(remote_urls)} URLs found")
