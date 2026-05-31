import urllib.request
import re

with open('app.js', 'r', encoding='utf-8') as f:
    content = f.read()

urls = re.findall(r"'(https://[^']+)'", content)
urls = list(set(urls))

failed = []
print(f"Checking {len(urls)} urls...")
for url in urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        with urllib.request.urlopen(req) as response:
            if response.status != 200:
                failed.append(url)
    except Exception as e:
        failed.append(f"{url} ({e})")

print("Failed URLs:")
for f in failed:
    print(f)
