import urllib.request
import json
import urllib.parse

def search_commons(query):
    try:
        q = urllib.parse.quote(query)
        url = f"https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch={q}&srnamespace=6&format=json"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            results = data['query']['search']
            if results:
                title = results[0]['title']
                url2 = f"https://en.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(title)}&prop=imageinfo&iiprop=url&format=json"
                req2 = urllib.request.Request(url2, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req2) as resp2:
                    d2 = json.loads(resp2.read().decode())
                    pages = d2['query']['pages']
                    page = list(pages.values())[0]
                    if 'imageinfo' in page:
                        print(f"{query}: {page['imageinfo'][0]['url']}")
                    else:
                        print(f"{query}: No imageinfo")
            else:
                print(f"{query}: No results")
    except Exception as e:
        print(f"Error {query}: {e}")

search_commons("Curry leaves")
search_commons("Neem leaves")
search_commons("Moringa pods")
search_commons("Rose petals")
search_commons("Shampoo bottle")
search_commons("Hair oil")
search_commons("Henna powder")
search_commons("Face cream")
