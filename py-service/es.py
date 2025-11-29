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

    url = f"{ES_URL}/{ES_INDEX}/_doc/{doc['id']}"
    resp = requests.put(url, json=doc, timeout=5)
    try:
        resp.raise_for_status()
    except Exception as e:
        print(f"Failed to index doc {doc['id']}: {resp.text}")
        raise

    return resp.json()
