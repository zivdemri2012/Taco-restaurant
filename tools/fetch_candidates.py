"""Search Wikimedia Commons and download small preview thumbnails for review."""
import sys, json, os, time, urllib.request, urllib.parse, urllib.error
UA = {"User-Agent": "MayaSiteBuilder/1.0"}

def get(url):
    for attempt in range(5):
        try:
            time.sleep(0.8)
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(5 * (attempt + 1))
    raise RuntimeError("rate limited: " + url)

def get(url):
    for attempt in range(6):
        try:
            time.sleep(1.2)
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(10 * (attempt + 1))
    raise RuntimeError("rate limited: " + url)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
cands = {}
for spec in sys.argv[2:]:
    key, q = spec.split("=", 1)
    u = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": "filetype:bitmap " + q, "gsrnamespace": 6, "gsrlimit": 5,
        "prop": "imageinfo", "iiprop": "url|size|extmetadata", "iiurlwidth": 360})
    r = json.loads(get(u))
    pages = sorted(r.get("query", {}).get("pages", {}).values(), key=lambda p: p["index"])
    for i, p in enumerate(pages):
        ii = p["imageinfo"][0]
        if ii["width"] < 1000: continue
        name = f"{key}-{i}"
        try:
            data = get(ii["thumburl"])
        except Exception as e:
            print("skip", name, e); continue
        open(f"{out}/{name}.jpg", "wb").write(data)
        cands[name] = {"title": p["title"], "w": ii["width"], "h": ii["height"],
                       "license": ii["extmetadata"].get("LicenseShortName", {}).get("value")}
old = json.load(open(f"{out}/index.json")) if os.path.exists(f"{out}/index.json") else {}
old.update(cands); json.dump(old, open(f"{out}/index.json", "w"), indent=1)
print(len(cands), "downloaded")
