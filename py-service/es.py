import json

import requests

ES_URL = "http://localhost:9200"
ES_INDEX = "articles"

def es_check_health():
    """Quick check that Elasticsearch is reachable."""
    try:
        resp = requests.get(f"{ES_URL}", timeout=5)
        resp.raise_for_status()
        print(f"Elasticsearch OK: {resp.json().get('cluster_name')}")
    except Exception as e:
        raise RuntimeError(f"Elasticsearch not reachable at {ES_URL}: {e}")


def es_ensure_index():
    """
    Ensure the index exists.
    Dynamic mapping for now (fine for basic document storage).
    """
    url = f"{ES_URL}/{ES_INDEX}"
    resp = requests.get(url, timeout=5)

    if resp.status_code == 200:
        print(f"Index '{ES_INDEX}' already exists.")
        return

    print(f"Creating index '{ES_INDEX}'...")
    create_body = {
        "settings": {
            "number_of_shards": 1,
            "number_of_replicas": 0
        }
    }

    resp = requests.put(url, json=create_body, timeout=5)
    try:
        resp.raise_for_status()
    except Exception as e:
        raise RuntimeError(f"Failed to create index '{ES_INDEX}': {resp.text}") from e

    print(f"Index '{ES_INDEX}' created.")


def es_index_article(doc: dict):
    """
    Index a single article into Elasticsearch using its ID as _id.
    """
    if "id" not in doc:
        raise ValueError("Document missing 'id' field")

    url = f"{ES_URL}/{ES_INDEX}/_create/{doc['id']}"
    resp = requests.put(url, json=doc, timeout=5)

    if resp.status_code == 409:
        # Document already exists — do not overwrite it
        return {"result": "exists"}

    try:
        resp.raise_for_status()
    except Exception as e:
        print(f"Failed to index doc {doc['id']}: {resp.text}")
        raise

    return resp.json()


def es_get_articles_missing_ai_fields(size=50):
    """
    Fetch articles where ANY of the three AI enrichment fields is missing or empty:
      - topics_ai
      - overview_ai
      - summary_ai
    """
    url = f"{ES_URL}/{ES_INDEX}/_search"

    # Helper function generates the "missing or empty" conditions for a single field
    def missing_or_empty(field: str):
        return [
            {"bool": {"must_not": {"exists": {"field": field}}}},  # missing
            {"term": {field: ""}},                                # empty string
            {"term": {f"{field}.keyword": ""}},                   # empty keyword
            {"match": {field: "[]"}},                             # empty list serialized
        ]

    query = {
        "size": size,
        "query": {
            "bool": {
                "should": (
                    missing_or_empty("topics_ai")
                    + missing_or_empty("overview_ai")
                    + missing_or_empty("summary_ai")
                ),
                "minimum_should_match": 1
            }
        }
    }

    resp = requests.get(url, json=query, timeout=10)
    resp.raise_for_status()
    return resp.json()["hits"]["hits"]


def es_update_ai_fields(
    doc_id: str,
    topics_ai: str | None = None,     # JSON string from enrich_article_with_ai
    overview_ai: str | None = None,   # JSON string from generate_ai_overview
    summary_ai: str | None = None     # JSON string from generate_ai_summary
):
    """
    Updates the specified Elasticsearch document with AI-generated fields.
    Accepts JSON strings for topics_ai, overview_ai, and summary_ai.
    Only non-None fields are applied.
    """
    update_doc = {}

    # topics_ai: JSON string -> python list/dict
    if topics_ai:
        try:
            update_doc["topics_ai"] = json.loads(topics_ai)
        except Exception as e:
            raise ValueError(f"Invalid JSON in topics_ai: {e}")

    # overview_ai: JSON string -> python list/dict
    if overview_ai:
        try:
            update_doc["overview_ai"] = json.loads(overview_ai)
        except Exception as e:
            raise ValueError(f"Invalid JSON in overview_ai: {e}")

    # summary_ai: JSON string -> python dict containing "summary_ai"
    if summary_ai:
        try:
            summary_obj = json.loads(summary_ai)
            # summary_ai is nested as {"summary_ai": "..."}
            update_doc["summary_ai"] = summary_obj.get("summary_ai")
        except Exception as e:
            raise ValueError(f"Invalid JSON in summary_ai: {e}")

    if not update_doc:
        raise ValueError("No AI fields provided to update.")

    url = f"{ES_URL}/{ES_INDEX}/_update/{doc_id}"
    body = {"doc": update_doc}

    resp = requests.post(url, json=body, timeout=10)
    resp.raise_for_status()
