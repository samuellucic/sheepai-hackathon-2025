import json

from es import es_check_health, es_ensure_index, es_index_article, ES_INDEX
from gad import fetch_rss, normalize_entry, fetch_full_content, clean_html, extract_image_url

THN_RSS_URL = "https://feeds.feedburner.com/TheHackersNews"

# def main():
#     feed = fetch_rss(THN_RSS_URL)
#     articles = []
#     for entry in feed.entries:
#         doc = normalize_entry(entry)
#         if not doc:
#             continue
#         full_html = fetch_full_content(doc["url"])
#         doc["image_url"] = extract_image_url(full_html)
#         doc["content"] = clean_html(full_html)
#         articles.append(doc)
#     print(f"Parsed {len(articles)} articles.")
#     for a in articles[:2]:
#         print("=" * 80)
#         print(json.dumps(a, indent=2)[:4000])


def main():
    # 1) Fetch RSS
    feed = fetch_rss(THN_RSS_URL)
    articles = []
    for entry in feed.entries:
        doc = normalize_entry(entry)
        if not doc:
            continue
        # 2) Fetch + clean full content
        full_html = fetch_full_content(doc["url"])
        doc["image_url"] = extract_image_url(full_html)
        doc["content"] = clean_html(full_html)
        articles.append(doc)
    print(f"Parsed {len(articles)} articles from RSS.")
    if not articles:
        print("No articles parsed, nothing to index.")
        return
    # 3) Elasticsearch setup
    es_check_health()
    es_ensure_index()
    # 4) Index all articles
    indexed = 0
    for doc in articles:
        es_index_article(doc)
        indexed += 1
    print(f"Indexed {indexed} articles into '{ES_INDEX}'.")


if __name__ == "__main__":
    main()
