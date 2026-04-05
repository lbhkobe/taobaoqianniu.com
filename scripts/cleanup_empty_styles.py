import re

# Read the HTML file
html_file = 'd:/Whale/taobao.com/login.html'
with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Find and remove style tags that only contain comments (no actual CSS)
# Pattern: <style>/** module-name */</style>
pattern = r'<style[^>]*>\s*/\*\*?\s*[^*]+\s*\*/?\s*</style>'

# Count matches
matches = re.findall(pattern, content, re.DOTALL)
print(f"Found {len(matches)} empty/comment-only style tags")

# Remove them
content_cleaned = re.sub(pattern, '', content, flags=re.DOTALL)

# Write back
with open(html_file, 'w', encoding='utf-8') as f:
    f.write(content_cleaned)

print(f"✅ Removed {len(matches)} empty style tags")
print(f"New file size: {len(content_cleaned):,} characters ({len(content_cleaned)//1024} KB)")
