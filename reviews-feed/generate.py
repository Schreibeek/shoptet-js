#!/usr/bin/env python3
"""
Feed recenzí produktů pro Google Merchant Center (schéma 2.4) - lukaslederer.cz.

Zdroj recenzí: veřejné produktové stránky Shoptetu (schema.org microdata v #ratingsList).
Zdroj produktů: Shoptet Google export + výstupní feed z Mergada (ten samý, co jde do MC),
odkud se berou identifikátory pro párování (GTIN, kód = SKU/MPN, značka).

Výstup: feeds/lederer-google-reviews.xml (+ stats JSON při změně nebo chybě).
Pojistka: když by nový feed měl o víc než 20 % recenzí méně než současný, nepřepíše se
(Google bere feed jako úplný a chybějící recenze by smazal).
"""
import hashlib
import json
import os
import re
import sys
import time
from datetime import datetime
from urllib.parse import urlsplit, urlunsplit
from zoneinfo import ZoneInfo

import requests
from bs4 import BeautifulSoup
from lxml import etree

SHOP = "https://www.lukaslederer.cz"
SHOPTET_EXPORT = SHOP + "/google/export/products.xml"
MERGADO_FEED = "https://feeds.mergado.com/lukaslederereshop-cz-google-nakupy-cz-054b7a361ddefff930dbe07b06d9a879.xml"
XSD_URL = "http://www.google.com/shopping/reviews/schema/product/2.4/product_reviews.xsd"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_XML = os.path.join(ROOT, "feeds", "lederer-google-reviews.xml")
OUT_STATS = os.path.join(ROOT, "feeds", "lederer-google-reviews-stats.json")

TZ = ZoneInfo("Europe/Prague")
G = "{http://base.google.com/ns/1.0}"
UA = "Mozilla/5.0 (compatible; LedererReviewsFeed/1.0; +https://github.com/Schreibeek/shoptet-js)"
MIN_KEEP_RATIO = 0.8

session = requests.Session()
session.headers["User-Agent"] = UA


def get(url, tries=3):
    last = None
    for i in range(tries):
        try:
            r = session.get(url, timeout=30)
            if r.status_code == 200:
                return r
            last = f"HTTP {r.status_code}"
        except requests.RequestException as e:
            last = str(e)
        time.sleep(2 * (i + 1))
    raise RuntimeError(f"{url}: {last}")


def norm_url(u):
    p = urlsplit(u.strip())
    path = p.path if p.path.endswith("/") else p.path + "/"
    return urlunsplit(("https", p.netloc.lower().replace("lukaslederer.cz", "www.lukaslederer.cz").replace("www.www.", "www."), path, "", ""))


def valid_gtin(v):
    v = (v or "").strip()
    return v if re.fullmatch(r"\d{8,14}", v) and set(v) != {"0"} else None


def parse_products_feed(xml_bytes):
    """Vrátí seznam dict(id, link, gtin, brand, title) z Google RSS feedu."""
    out = []
    root = etree.fromstring(xml_bytes)
    for it in root.iter("item"):
        def t(tag):
            e = it.find(tag)
            return (e.text or "").strip() if e is not None and e.text else ""
        link = t(G + "link") or t("link")
        pid = t(G + "id")
        if not link or not pid:
            continue
        out.append({
            "id": pid,
            "link": norm_url(link),
            "gtin": valid_gtin(t(G + "gtin")),
            "brand": t(G + "brand"),
            "title": t(G + "title") or t("title"),
        })
    return out


def load_products(stats):
    by_link = {}
    sources = []
    for name, url in (("shoptet", SHOPTET_EXPORT), ("mergado", MERGADO_FEED)):
        try:
            items = parse_products_feed(get(url).content)
            stats[f"products_{name}"] = len(items)
            sources.append((name, items))
        except Exception as e:  # noqa: BLE001
            stats.setdefault("errors", []).append(f"feed {name}: {e}")
    if not sources:
        raise RuntimeError("Nepodařilo se načíst žádný produktový feed")
    # Shoptet export = všechny produkty; Mergado = přepíše značku/název tak, jak je vidí MC
    for name, items in sources:
        for p in items:
            d = by_link.setdefault(p["link"], {"ids": [], "gtins": [], "brand": "", "title": ""})
            if p["id"] not in d["ids"]:
                d["ids"].append(p["id"])
            if p["gtin"] and p["gtin"] not in d["gtins"]:
                d["gtins"].append(p["gtin"])
            if p["brand"] and (name == "mergado" or not d["brand"]):
                d["brand"] = p["brand"]
            if p["title"] and (name == "mergado" or not d["title"]):
                d["title"] = p["title"]
    return by_link


def parse_reviews(html):
    soup = BeautifulSoup(html, "lxml")
    page = {"sku": None, "gtin": None, "brand": None, "canonical": None}
    e = soup.select_one('[itemprop="sku"]')
    if e:
        page["sku"] = (e.get("content") or e.get_text()).strip() or None
    for prop in ("gtin13", "gtin", "gtin14", "gtin8", "gtin12"):
        e = soup.select_one(f'[itemprop="{prop}"]')
        if e:
            page["gtin"] = valid_gtin(e.get("content") or e.get_text())
            if page["gtin"]:
                break
    e = soup.select_one('[itemprop="brand"] [itemprop="name"]')
    if e:
        page["brand"] = (e.get("content") or e.get_text()).strip() or None
    e = soup.select_one('link[rel="canonical"]')
    if e and e.get("href"):
        page["canonical"] = norm_url(e["href"])

    reviews = []
    for r in soup.select('#ratingsList [itemprop="review"], .votes-wrap [itemprop="review"]'):
        val = r.select_one('[itemprop="ratingValue"]')
        try:
            rating = int(float((val.get("content") or val.get_text()).strip().replace(",", "."))) if val else None
        except ValueError:
            rating = None
        if rating is None:
            rating = len(r.select(".star.star-on")) or None
        name_el = r.select_one('[itemprop="author"] [itemprop="name"]') or r.select_one(".vote-name")
        body_el = r.select_one('[itemprop="reviewBody"]') or r.select_one(".vote-content")
        time_el = r.select_one('[itemprop="datePublished"]') or r.select_one(".vote-time")
        date_raw = ""
        if time_el is not None:
            date_raw = (time_el.get("content") or time_el.get("datetime") or time_el.get_text()).strip()
        reviews.append({
            "rating": rating,
            "author": name_el.get_text(" ", strip=True) if name_el else "",
            "text": body_el.get_text("\n", strip=True) if body_el else "",
            "date": date_raw,
        })
    # deduplikace (pokud by selektory chytly stejný blok dvakrát)
    seen, uniq = set(), []
    for rv in reviews:
        k = (rv["author"], rv["date"], rv["text"], rv["rating"])
        if k not in seen:
            seen.add(k)
            uniq.append(rv)
    return page, uniq


def to_timestamp(raw):
    raw = raw.strip()
    m = re.fullmatch(r"(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})", raw)
    if m:
        d, mo, y = map(int, m.groups())
        return datetime(y, mo, d, 12, 0, tzinfo=TZ).isoformat()
    m = re.match(r"(\d{4})-(\d{2})-(\d{2})", raw)
    if m:
        y, mo, d = map(int, m.groups())
        return datetime(y, mo, d, 12, 0, tzinfo=TZ).isoformat()
    return None


def sub(parent, tag, text=None, **attrs):
    e = etree.SubElement(parent, tag, **attrs)
    if text is not None:
        e.text = text
    return e


def build_feed(entries):
    XSI = "http://www.w3.org/2001/XMLSchema-instance"
    feed = etree.Element("feed", nsmap={"vc": "http://www.w3.org/2007/XMLSchema-versioning", "xsi": XSI})
    feed.set(f"{{{XSI}}}noNamespaceSchemaLocation", XSD_URL)
    sub(feed, "version", "2.4")
    pub = sub(feed, "publisher")
    sub(pub, "name", "Lukáš Lederer")
    sub(pub, "favicon", SHOP + "/favicon.ico")
    revs = sub(feed, "reviews")
    for en in entries:
        r = sub(revs, "review")
        sub(r, "review_id", en["review_id"])
        rv = sub(r, "reviewer")
        if en["author"]:
            sub(rv, "name", en["author"])
        else:
            sub(rv, "name", "Anonym", is_anonymous="true")
        sub(r, "review_timestamp", en["timestamp"])
        sub(r, "content", en["text"])
        sub(r, "review_url", en["url"], type="group")
        ratings = sub(r, "ratings")
        sub(ratings, "overall", str(en["rating"]), min="1", max="5")
        prods = sub(r, "products")
        p = sub(prods, "product")
        ids = sub(p, "product_ids")
        if en["gtins"]:
            g = sub(ids, "gtins")
            for v in en["gtins"]:
                sub(g, "gtin", v)
        if en["mpns"] and en["brand"]:
            g = sub(ids, "mpns")
            for v in en["mpns"]:
                sub(g, "mpn", v)
        if en["skus"]:
            g = sub(ids, "skus")
            for v in en["skus"]:
                sub(g, "sku", v)
        if en["brand"]:
            g = sub(ids, "brands")
            sub(g, "brand", en["brand"])
        if len(ids) == 0:
            p.remove(ids)
        if en["product_name"]:
            sub(p, "product_name", en["product_name"])
        sub(p, "product_url", en["url"])
    return etree.tostring(feed, xml_declaration=True, encoding="UTF-8", pretty_print=True)


def validate(xml_bytes, stats):
    try:
        xsd = etree.XMLSchema(etree.fromstring(get(XSD_URL).content))
    except Exception as e:  # noqa: BLE001
        stats["xsd_validation"] = f"přeskočeno ({e})"
        return True
    doc = etree.fromstring(xml_bytes)
    ok = xsd.validate(doc)
    stats["xsd_validation"] = "OK" if ok else [str(x) for x in list(xsd.error_log)[:20]]
    return ok


def existing_count():
    if not os.path.exists(OUT_XML):
        return 0
    try:
        return len(etree.parse(OUT_XML).getroot().findall("./reviews/review"))
    except Exception:  # noqa: BLE001
        return 0


def write_stats(stats):
    os.makedirs(os.path.dirname(OUT_STATS), exist_ok=True)
    with open(OUT_STATS, "w", encoding="utf-8") as f:
        json.dump(stats, f, ensure_ascii=False, indent=2)


def main():
    stats = {"generated_at": datetime.now(TZ).isoformat(timespec="seconds"), "errors": []}
    products = load_products(stats)
    stats["product_pages"] = len(products)

    entries, failed_pages, pages_with_reviews = [], 0, 0
    skipped_no_text = skipped_no_date = 0
    for link, prod in products.items():
        try:
            html = get(link).text
        except Exception as e:  # noqa: BLE001
            failed_pages += 1
            if len(stats["errors"]) < 30:
                stats["errors"].append(str(e))
            continue
        time.sleep(0.4)
        page, reviews = parse_reviews(html)
        if not reviews:
            continue
        pages_with_reviews += 1
        url = page["canonical"] or link
        skus = list(prod["ids"])
        if page["sku"] and page["sku"] not in skus:
            skus.insert(0, page["sku"])
        skus = skus[:10]
        gtins = list(prod["gtins"])
        if page["gtin"] and page["gtin"] not in gtins:
            gtins.insert(0, page["gtin"])
        brand = prod["brand"] or page["brand"] or ""
        for rv in reviews:
            if not rv["text"]:
                skipped_no_text += 1
                continue
            ts = to_timestamp(rv["date"])
            if not ts or not rv["rating"]:
                skipped_no_date += 1
                continue
            key = f"{skus[0]}|{rv['author']}|{rv['date']}|{rv['text'][:80]}"
            entries.append({
                "review_id": "ll-" + hashlib.sha1(key.encode("utf-8")).hexdigest()[:16],
                "author": rv["author"],
                "timestamp": ts,
                "text": rv["text"],
                "rating": max(1, min(5, rv["rating"])),
                "url": url,
                "gtins": gtins[:10],
                "mpns": skus,
                "skus": skus,
                "brand": brand,
                "product_name": prod["title"],
            })

    # stejná recenze může viset na víc URL (varianty) - nech jen první
    seen, uniq = set(), []
    for en in entries:
        if en["review_id"] not in seen:
            seen.add(en["review_id"])
            uniq.append(en)
    entries = sorted(uniq, key=lambda x: x["timestamp"], reverse=True)

    stats.update({
        "pages_failed": failed_pages,
        "pages_with_reviews": pages_with_reviews,
        "reviews": len(entries),
        "reviews_with_gtin": sum(1 for e in entries if e["gtins"]),
        "reviews_with_brand": sum(1 for e in entries if e["brand"]),
        "skipped_no_text": skipped_no_text,
        "skipped_no_date_or_rating": skipped_no_date,
    })

    old = existing_count()
    stats["previous_reviews"] = old
    if failed_pages > max(10, 0.1 * len(products)):
        stats["result"] = "NEPŘEPSÁNO - moc stránek se nenačetlo"
        write_stats(stats)
        print(json.dumps(stats, ensure_ascii=False, indent=2))
        return 1
    if old and len(entries) < MIN_KEEP_RATIO * old:
        stats["result"] = f"NEPŘEPSÁNO - recenzí je {len(entries)}, předtím {old}"
        write_stats(stats)
        print(json.dumps(stats, ensure_ascii=False, indent=2))
        return 1

    xml = build_feed(entries)
    if not validate(xml, stats):
        stats["result"] = "NEPŘEPSÁNO - feed neprošel XSD validací"
        write_stats(stats)
        print(json.dumps(stats, ensure_ascii=False, indent=2))
        return 1

    old_bytes = open(OUT_XML, "rb").read() if os.path.exists(OUT_XML) else b""
    if xml != old_bytes:
        os.makedirs(os.path.dirname(OUT_XML), exist_ok=True)
        with open(OUT_XML, "wb") as f:
            f.write(xml)
        stats["result"] = "AKTUALIZOVÁNO"
        write_stats(stats)
    else:
        stats["result"] = "beze změny"
    print(json.dumps(stats, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
