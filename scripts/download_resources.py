import re
import os
import requests
from urllib.parse import urlparse, urljoin

# Read the HTML file
html_file = 'd:/Whale/taobao.com/login.html'
with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Find all URLs in src and href attributes
urls = set(re.findall(r'(?:src|href)=["\']((?:https?:)?//[^"\']+)["\']', content))

# Also find URLs in style attributes and inline styles
style_urls = set(re.findall(r'url\(["\']?((?:https?:)?//[^"\')]+)["\']?\)', content))
urls.update(style_urls)

# Filter to only remote static resources (exclude navigation links)
static_extensions = ['.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.woff', '.woff2', '.ttf', '.eot']
remote_urls = []
for u in urls:
    if u.startswith('//'):
        u = 'https:' + u
    
    parsed = urlparse(u)
    path = parsed.path.lower()
    
    # Check if it's a static resource
    if any(path.endswith(ext) for ext in static_extensions):
        remote_urls.append(u)

print(f"Found {len(remote_urls)} static resources to download\n")

# Create directories
base_dir = 'd:/Whale/taobao.com/assets'
dirs = {
    'css': os.path.join(base_dir, 'css'),
    'js': os.path.join(base_dir, 'js'),
    'img': os.path.join(base_dir, 'img'),
    'fonts': os.path.join(base_dir, 'fonts')
}

for d in dirs.values():
    os.makedirs(d, exist_ok=True)

# Mapping of remote URL to local path
url_mapping = {}

# Download each resource
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
}

for idx, url in enumerate(remote_urls, 1):
    try:
        parsed = urlparse(url)
        path = parsed.path
        filename = os.path.basename(path)
        
        # Determine resource type
        if path.endswith('.css'):
            local_path = os.path.join(dirs['css'], filename)
            resource_type = 'css'
        elif path.endswith('.js'):
            local_path = os.path.join(dirs['js'], filename)
            resource_type = 'js'
        elif path.endswith(('.png', '.jpg', '.jpeg', '.gif', '.svg')):
            local_path = os.path.join(dirs['img'], filename)
            resource_type = 'img'
        elif path.endswith(('.woff', '.woff2', '.ttf', '.eot', '.svg')):
            local_path = os.path.join(dirs['fonts'], filename)
            resource_type = 'fonts'
        else:
            continue
        
        # Check if file already exists
        if os.path.exists(local_path):
            print(f"[{idx}/{len(remote_urls)}] SKIP (exists): {filename}")
            url_mapping[url] = local_path
            continue
        
        # Download the file
        print(f"[{idx}/{len(remote_urls)}] Downloading: {filename}")
        response = requests.get(url, headers=headers, timeout=30)
        response.raise_for_status()
        
        with open(local_path, 'wb') as f:
            f.write(response.content)
        
        url_mapping[url] = local_path
        
    except Exception as e:
        print(f"[{idx}/{len(remote_urls)}] ERROR: {url} - {str(e)}")

print(f"\n\nDownloaded {len(url_mapping)} resources")
print("\nURL Mapping:")
for remote, local in url_mapping.items():
    print(f"{remote} -> {local}")

# Save mapping to file for later use
mapping_file = 'd:/Whale/taobao.com/scripts/url_mapping.txt'
with open(mapping_file, 'w', encoding='utf-8') as f:
    for remote, local in url_mapping.items():
        f.write(f"{remote}|{local}\n")

print(f"\nMapping saved to {mapping_file}")
