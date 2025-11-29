#!/usr/bin/env python3
import hashlib
from datetime import datetime, timezone

from bs4 import BeautifulSoup
from dateutil import parser as date_parser

import feedparser
import requests


def fetch_rss(url: str):
    print(f"Fetching RSS feed: {url}")
    feed = feedparser.parse(url)

    if feed.bozo:
        print(f"Warning: feed parsing error: {feed.bozo_exception}")
    return feed


def make_article_id(link: str) -> str:
    return hashlib.sha256(link.encode("utf-8")).hexdigest()


def normalize_entry(entry, source: str = "thehackernews"):
    link = entry.get("link")
    if not link:
        return None

    article_id = make_article_id(link)
    title = entry.get("title", "").strip()
    summary = entry.get("summary", "").strip()

    published_raw = (
        entry.get("published")
        or entry.get("updated")
        or entry.get("published_parsed")
        or entry.get("updated_parsed")
    )

    if isinstance(published_raw, str):
        try:
            published_at = date_parser.parse(published_raw)
        except Exception:
            published_at = None
    elif published_raw is not None:
        published_at = datetime(*published_raw[:6])
    else:
        published_at = None

    categories = []
    for tag in entry.get("tags", []):
        term = tag.get("term")
        if term:
            categories.append(term.strip())

    doc = {
        "id": article_id,
        "source": source,
        "title": title,
        "url": link,
        "summary": summary,
        "categories": categories,
        "published_at": published_at.isoformat() if published_at else None,
        "ingested_at": datetime.now(timezone.utc).isoformat() + "Z",
        "content": None,
        "image_url": None,
        "topics_ai": None,
        "summary_ai": None,
        "keywords": [],
        "topics": [],
        "embedding": None,
    }

    return doc


def fetch_full_content(url: str) -> str:
    try:
        resp = requests.get(url, timeout=10)
        resp.raise_for_status()
        return resp.text
    except Exception as e:
        print(f"Failed to fetch {url}: {e}")
        return ""


def clean_html(html: str) -> str:
    if not html:
        return ""

    soup = BeautifulSoup(html, "lxml")

    # Extract only the real article container
    container = soup.select_one("div.articlebody.clear.cf")
    if container is None:
        text = soup.get_text(separator="\n", strip=True)
    else:
        text = container.get_text(separator="\n", strip=True)

    # Remove trailing "Found this article interesting?" block
    end_marker = "Found this article interesting?"
    idx = text.find(end_marker)
    if idx != -1:
        text = text[:idx]

    # Normalize whitespace
    lines = [line.strip() for line in text.split("\n")]
    lines = [line for line in lines if line]
    return "\n".join(lines)



def extract_image_url(html: str) -> str | None:
    if not html:
        return None

    soup = BeautifulSoup(html, "lxml")

    # Article container
    container = soup.select_one("div.articlebody.clear.cf")
    if not container:
        return None

    # Image wrapper is the *first direct div child* of articlebody
    image_div = container.find("div", recursive=False)
    if not image_div:
        return None

    # Prefer <a href="..."> around the image
    link = image_div.find("a")
    if link and link.get("href"):
        return link["href"]

    # Fallback: first <img> inside that div
    img = image_div.find("img")
    if img and img.get("src"):
        return img["src"]

    return None

