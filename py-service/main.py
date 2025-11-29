import json

from es import es_check_health, es_ensure_index, es_index_article, ES_INDEX, es_get_articles_missing_ai_fields, \
    es_update_ai_fields
from gad import fetch_rss, normalize_entry, fetch_full_content, clean_html, extract_image_url
from open_ai import generate_ai_topics, generate_ai_overview, generate_ai_summary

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

    # 5) AI ENRICHMENT: find docs with ANY missing AI fields
    #    (topics_ai, overview_ai, summary_ai)
    print("Searching for articles needing AI enrichment...")
    # use a reasonable batch size; here: up to number of freshly indexed docs
    hits = es_get_articles_missing_ai_fields(size=indexed)

    if not hits:
        print("No articles need AI enrichment.")
        return

    print(f"Found {len(hits)} articles requiring AI enrichment.")

    enriched_count = 0

    for h in hits:
        doc_id = h["_id"]
        source = h.get("_source", {})

        content = source.get("content", "")
        title = source.get("title", "")
        summary = source.get("summary", "")

        if not content.strip():
            print(f"- Skipping {doc_id}: empty content.")
            continue

        print(f"- Enriching article {doc_id}...")

        topics_json = None
        overview_json = None
        summary_json = None

        # Only generate what is missing/empty
        if not source.get("topics_ai"):
            topics_json = generate_ai_topics(content=content, title=title, summary=summary)

        if not source.get("overview_ai"):
            overview_json = generate_ai_overview(
                content=content,
                title=title
            )

        if not source.get("summary_ai"):
            summary_json = generate_ai_summary(content=content, title=title)

        # If nothing was missing for this doc, skip update
        if not any([topics_json, overview_json, summary_json]):
            print(f"  Nothing to update for {doc_id}.")
            continue

        # Update ES doc with whatever we generated
        es_update_ai_fields(
            doc_id=doc_id,
            topics_ai=topics_json,
            overview_ai=overview_json,
            summary_ai=summary_json,
        )

        enriched_count += 1
        print(f"  ✔ Enriched {doc_id}.")

    print(f"AI enrichment complete. Enriched {enriched_count} documents.")

if __name__ == "__main__":
    main()
