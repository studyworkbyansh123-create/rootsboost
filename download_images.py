import urllib.request
import json
import os
import time

os.makedirs('images', exist_ok=True)

items = {
    'amla.jpg': 'Phyllanthus_emblica',
    'retha.jpg': 'Sapindus_mukorossi',
    'shikakai.jpg': 'Senegalia_rugata',
    'curry_leaves.jpg': 'Curry_tree',
    'hibiscus.jpg': 'Hibiscus_rosa-sinensis',
    'neem.jpg': 'Azadirachta_indica',
    'moringa.jpg': 'Moringa_oleifera',
    'rose.jpg': 'Rose',
    'shampoo.jpg': 'Shampoo',
    'hair_oil.jpg': 'Hair_care',
    'mehndi.jpg': 'Henna',
    'face_mask.jpg': 'Facial'
}

headers = {'User-Agent': 'RootBoostBot/1.0 (contact@example.com)'}

for filename, title in items.items():
    try:
        url = f"https://en.wikipedia.org/w/api.php?action=query&titles={title}&prop=pageimages&format=json&pithumbsize=600"
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            pages = data['query']['pages']
            page = list(pages.values())[0]
            if 'thumbnail' in page:
                img_url = page['thumbnail']['source']
                
                # Download image with headers
                img_req = urllib.request.Request(img_url, headers=headers)
                with urllib.request.urlopen(img_req) as img_resp, open(f'images/{filename}', 'wb') as out_file:
                    out_file.write(img_resp.read())
                    
                print(f"Downloaded {filename}")
            else:
                print(f"No image found for {title}")
        time.sleep(1) # Be nice to the API
    except Exception as e:
        print(f"Failed for {title}: {e}")
