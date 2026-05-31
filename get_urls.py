import urllib.request
import json

items = {
    'amla': 'Phyllanthus_emblica',
    'retha': 'Sapindus_mukorossi',
    'shikakai': 'Senegalia_rugata',
    'curry_leaves': 'Curry_tree',
    'hibiscus': 'Hibiscus_rosa-sinensis',
    'neem': 'Azadirachta_indica',
    'moringa': 'Moringa_oleifera',
    'rose': 'Rose',
    'shampoo': 'Shampoo',
    'hair_oil': 'Essential_oil',
    'mehndi': 'Henna',
    'face_mask': 'Facial'
}

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}

for filename, title in items.items():
    try:
        url = f"https://en.wikipedia.org/w/api.php?action=query&titles={title}&prop=pageimages&format=json&pithumbsize=600"
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            pages = data['query']['pages']
            page = list(pages.values())[0]
            if 'thumbnail' in page:
                print(f"{filename}: {page['thumbnail']['source']}")
            else:
                print(f"{filename}: NO IMAGE")
    except Exception as e:
        print(f"Failed for {title}: {e}")
