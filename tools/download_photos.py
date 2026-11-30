"""Download the chosen Wikimedia Commons photos (1600px) and record attribution."""
import json, os, re, time, html, urllib.request, urllib.parse, urllib.error
UA = {"User-Agent": "MayaSiteBuilder/1.0"}
PHOTOS = {
    "hero-paella": "Paella de marisco 01.jpg",
    "dish-bravas": "Patatas bravas madrid (cropped).jpg",
    "dish-gambas": "Gambas al ajillo.jpg",
    "dish-croquetas": "Croquetas Caseras (7068664101).jpg",
    "dish-pan-tomate": "Pan tostado con tomate de colgar, aceite de oliva y sal.jpg",
    "dish-paella": "Paella de marisco 01 (cropped) 4.3.jpg",
    "dish-pollo": "Pollo al ajillo.jpg",
    "dish-iberico": "SecretoIberico-22032010060.jpg",
    "dish-steak": "Chuletón de Avila.jpg",
    "dish-churros": "Chocolate con churros 20180604 094957.jpg",
    "dish-flan": "Crème au caramel 2.jpg",
    "dish-cheesecake": "Basque-style cheesecake in Pepito, Tokyo.jpg",
    "drink-sangria": "Dos Jarras de Sangría-2009.jpg",
    "drink-lemonade": "Lemonade 2.jpg",
    "drink-espresso": "Cup of espresso 02.jpg",
    "drink-water": "Sparkling Water with Mint in Glass Cup.jpg",
    "about-interior": "Restaurante L'Establiment - Interior.jpg",
    "gallery-tapas": "Tapas en El Raval.jpg",
    "gallery-terrace": "Restaurante - Las Rozas Village - Chic outlet shopping (6926664573).jpg",
    "gallery-albondigas": "Tapas bar a Madrid (6267019130).jpg",
    "gallery-chuleton": "Chuletón de Ávila 0.jpeg",
}
def get(url):
    for attempt in range(5):
        try:
            time.sleep(1)
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(6 * (attempt + 1))
    raise RuntimeError(url)
strip = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()
os.makedirs("raw-photos", exist_ok=True)
credits = {}
for slug, title in PHOTOS.items():
    u = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "format": "json", "titles": "File:" + title,
        "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 1600})
    page = next(iter(json.loads(get(u))["query"]["pages"].values()))
    ii = page["imageinfo"][0]; m = ii["extmetadata"]
    open(f"raw-photos/{slug}.jpg", "wb").write(get(ii.get("thumburl") or ii["url"]))
    credits[slug] = {"title": title, "page": ii["descriptionurl"],
        "author": strip(m.get("Artist", {}).get("value")) or "Unknown",
        "license": m.get("LicenseShortName", {}).get("value"),
        "licenseUrl": m.get("LicenseUrl", {}).get("value", "")}
    print(slug, "|", credits[slug]["author"][:40], "|", credits[slug]["license"])
json.dump(credits, open("raw-photos/credits.json", "w"), indent=2, ensure_ascii=False)
