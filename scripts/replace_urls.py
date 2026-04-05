import re
import os

# Read the HTML file
html_file = 'd:/Whale/taobao.com/login.html'
with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Read the URL mapping
mapping_file = 'd:/Whale/taobao.com/scripts/url_mapping.txt'
url_mapping = {}
with open(mapping_file, 'r', encoding='utf-8') as f:
    for line in f:
        line = line.strip()
        if '|' in line:
            remote_url, local_path = line.rsplit('|', 1)
            # Convert local path to relative path from HTML file
            # d:/Whale/taobao.com/assets/js/file.js -> assets/js/file.js
            relative_path = local_path.replace('d:/Whale/taobao.com/', '')
            url_mapping[remote_url] = relative_path

print(f"Loaded {len(url_mapping)} URL mappings\n")

# Sort URLs by length (longest first) to avoid partial replacements
sorted_urls = sorted(url_mapping.keys(), key=len, reverse=True)

# Replace URLs in content
replacements = 0
for remote_url in sorted_urls:
    local_path = url_mapping[remote_url]
    
    # Try different variations of the URL
    variations = [
        remote_url,  # Full URL with protocol
        remote_url.replace('https:', '').replace('http:', ''),  # Protocol-relative URL
    ]
    
    for url_var in variations:
        if url_var in content:
            # Replace in the content
            count = content.count(url_var)
            content = content.replace(url_var, local_path)
            print(f"✓ Replaced: {url_var}")
            print(f"  -> {local_path} ({count} times)")
            replacements += count

# Write the updated content back
with open(html_file, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"\n✅ Total replacements: {replacements}")
print(f"Updated file saved to: {html_file}")
