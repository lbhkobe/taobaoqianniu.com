import re
import os
from html.parser import HTMLParser

# Read the HTML file
html_file = 'd:/Whale/taobao.com/login.html'
with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

print(f"Original file size: {len(content):,} characters")
print("=" * 80)

# Create output directories
css_dir = 'd:/Whale/taobao.com/assets/inline-css'
js_dir = 'd:/Whale/taobao.com/assets/inline-js'
os.makedirs(css_dir, exist_ok=True)
os.makedirs(js_dir, exist_ok=True)

# Track extracted files
css_files = []
js_files = []

# ============ EXTRACT INLINE CSS ============
print("\n📝 Extracting inline CSS styles...")

# Find all <style> blocks
style_pattern = r'<style[^>]*>(.*?)</style>'
style_matches = list(re.finditer(style_pattern, content, re.DOTALL))

print(f"Found {len(style_matches)} <style> blocks")

css_counter = 0
for idx, match in enumerate(style_matches):
    css_content = match.group(1).strip()
    
    if not css_content or len(css_content) < 50:  # Skip very small blocks
        continue
    
    # Try to extract module name from comments
    module_name = None
    comment_match = re.search(r'/\*\*?\s*(.+?)\s*\*/', css_content)
    if comment_match:
        # Clean up the module name
        module_name = comment_match.group(1).strip()
        module_name = re.sub(r'[^a-zA-Z0-9_-]', '-', module_name)
        module_name = re.sub(r'-+', '-', module_name).strip('-')
    
    # Generate filename
    if module_name and len(module_name) > 3:
        filename = f"{module_name}.css"
    else:
        css_counter += 1
        filename = f"login-style-{css_counter:03d}.css"
    
    # Check for duplicate names
    base_name = filename.replace('.css', '')
    counter = 1
    while filename in [f['filename'] for f in css_files]:
        filename = f"{base_name}-{counter}.css"
        counter += 1
    
    # Write CSS file
    filepath = os.path.join(css_dir, filename)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(css_content)
    
    css_files.append({
        'filename': filename,
        'filepath': filepath,
        'position': match.start(),
        'size': len(css_content)
    })

print(f"✅ Extracted {len(css_files)} CSS files")

# ============ EXTRACT INLINE JAVASCRIPT ============
print("\n📝 Extracting inline JavaScript...")

# Find all <script> blocks with content (not src references)
script_pattern = r'<script([^>]*)>(.*?)</script>'
script_matches = list(re.finditer(script_pattern, content, re.DOTALL))

print(f"Found {len(script_matches)} <script> blocks")

js_counter = 0
for idx, match in enumerate(script_matches):
    attrs = match.group(1)
    js_content = match.group(2).strip()
    
    # Skip if it has src attribute (external reference)
    if 'src=' in attrs:
        continue
    
    # Skip if it's a template or data script
    if 'type=' in attrs and ('template' in attrs or 'json' in attrs or 'text/html' in attrs):
        continue
    
    if not js_content or len(js_content) < 100:  # Skip very small blocks
        continue
    
    # Try to identify the purpose
    module_name = None
    
    # Check for common patterns
    if 'polyfill' in js_content.lower():
        module_name = 'polyfills'
    elif 'webpack' in js_content.lower():
        module_name = 'webpack-bundle'
    elif 'analytics' in js_content.lower() or 'tracker' in js_content.lower():
        module_name = 'analytics'
    elif 'login' in js_content.lower():
        module_name = 'login-init'
    else:
        # Try to find function names or module identifiers
        func_match = re.search(r'(?:function|const|let|var)\s+(\w+)', js_content)
        if func_match:
            module_name = func_match.group(1).lower()
    
    # Generate filename
    if module_name:
        filename = f"{module_name}.js"
    else:
        js_counter += 1
        filename = f"login-script-{js_counter:03d}.js"
    
    # Check for duplicate names
    base_name = filename.replace('.js', '')
    counter = 1
    while filename in [f['filename'] for f in js_files]:
        filename = f"{base_name}-{counter}.js"
        counter += 1
    
    # Write JS file
    filepath = os.path.join(js_dir, filename)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    js_files.append({
        'filename': filename,
        'filepath': filepath,
        'position': match.start(),
        'size': len(js_content),
        'attrs': attrs.strip()
    })

print(f"✅ Extracted {len(js_files)} JS files")

# ============ REPLACE IN HTML ============
print("\n🔄 Replacing inline code with external references...")

# Sort by position (reverse order) to maintain correct positions during replacement
all_replacements = []

# Add CSS replacements
for css_info in css_files:
    all_replacements.append({
        'type': 'css',
        'position': css_info['position'],
        'filename': css_info['filename'],
        'replacement': f'<link rel="stylesheet" href="assets/inline-css/{css_info["filename"]}">'
    })

# Add JS replacements
for js_info in js_files:
    # Preserve original attributes except remove type if it's application/javascript
    attrs = js_info['attrs']
    if 'type=' in attrs:
        attrs = re.sub(r'type=["\'](?:text/javascript|application/javascript)["\']\s*', '', attrs)
    
    all_replacements.append({
        'type': 'js',
        'position': js_info['position'],
        'filename': js_info['filename'],
        'replacement': f'<script {attrs.strip()} src="assets/inline-js/{js_info["filename"]}" defer></script>' if attrs else f'<script src="assets/inline-js/{js_info["filename"]}" defer></script>'
    })

# Sort by position in reverse order
all_replacements.sort(key=lambda x: x['position'], reverse=True)

# Perform replacements
for replacement in all_replacements:
    # Find the corresponding tag
    if replacement['type'] == 'css':
        pattern = r'<style[^>]*>.*?</style>'
    else:
        pattern = r'<script(?![^>]*src=)[^>]*>.*?</script>'
    
    # Find all matches and get the one at the right position
    matches = list(re.finditer(pattern, content, re.DOTALL))
    for match in matches:
        if match.start() == replacement['position']:
            content = content[:match.start()] + replacement['replacement'] + content[match.end():]
            break

# Write the updated HTML
with open(html_file, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"✅ Updated {html_file}")

# ============ SUMMARY ============
print("\n" + "=" * 80)
print("📊 EXTRACTION SUMMARY")
print("=" * 80)
print(f"\nCSS Files: {len(css_files)}")
for css in css_files[:10]:  # Show first 10
    print(f"  - {css['filename']} ({css['size']:,} chars)")
if len(css_files) > 10:
    print(f"  ... and {len(css_files) - 10} more")

print(f"\nJS Files: {len(js_files)}")
for js in js_files[:10]:  # Show first 10
    print(f"  - {js['filename']} ({js['size']:,} chars)")
if len(js_files) > 10:
    print(f"  ... and {len(js_files) - 10} more")

print(f"\nOriginal HTML size: {len(content):,} characters")
print(f"\n✅ Extraction complete!")
