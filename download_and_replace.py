import os
import re
import urllib.request
import time

if not os.path.exists('images'):
    os.makedirs('images')

with open('app.js', 'r', encoding='utf-8') as f:
    content = f.read()

urls = re.findall(r"'(https://[^']+)'", content)
urls = list(set(urls))

new_content = content

print(f"Downloading {len(urls)} images...")
for i, url in enumerate(urls):
    filename = f"img_{i}.jpg"
    filepath = os.path.join('images', filename)
    print(f"Downloading {url} to {filepath}...")
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
        with urllib.request.urlopen(req) as response:
            with open(filepath, 'wb') as f:
                f.write(response.read())
        
        # Replace in app.js
        new_content = new_content.replace(url, f"images/{filename}")
        print("Success.")
        time.sleep(1.5)
    except Exception as e:
        print(f"Failed to download {url}: {e}")

with open('app.js', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Done.")
