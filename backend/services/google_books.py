import html
import os
import re
import time
import httpx

BASE_URL = "https://www.googleapis.com/books/v1"

_BREAK_RE = re.compile(r"<br\s*/?>|</p>", re.IGNORECASE)
_TAG_RE = re.compile(r"<[^>]+>")
_BLANK_LINES_RE = re.compile(r"\n{2,}")


def _strip_html(text: str) -> str:
    text = _BREAK_RE.sub("\n", text)
    text = _TAG_RE.sub("", text)
    text = html.unescape(text).replace("\xa0", " ")
    text = _BLANK_LINES_RE.sub("\n\n", text)
    return text.strip()


def _api_key():
    api_key = os.getenv("GOOGLE_BOOKS_API_KEY")
    if not api_key:
        raise RuntimeError("Missing GOOGLE_BOOKS_API_KEY")
    return api_key


def _get(url: str, params: dict, retries: int = 2):
    for attempt in range(retries + 1):
        res = httpx.get(url, params=params)
        if res.status_code != 503 or attempt == retries:
            res.raise_for_status()
            return res
        time.sleep(0.5 * (attempt + 1))


def search_books(query: str, max_results: int = 20):
    params = {
        "q": query,
        "maxResults": max_results,
        "key": _api_key(),
    }
    res = _get(f"{BASE_URL}/volumes", params)
    data = res.json()
    return data.get("items", [])


def get_book(volume_id: str):
    params = {"key": _api_key()}
    res = _get(f"{BASE_URL}/volumes/{volume_id}", params)
    return res.json()


def normalize_book(item: dict):
    info = item.get("volumeInfo", {})
    images = info.get("imageLinks", {})

    return {
        "id": item.get("id"),
        "kind": "book",
        "title": info.get("title", ""),
        "authors": info.get("authors", []),
        "year": (info.get("publishedDate") or "")[:4],
        "image": images.get("thumbnail") or images.get("smallThumbnail"),
        "overview": _strip_html(info.get("description", "")),
        "genres": info.get("categories", []),
        "rating": info.get("averageRating", ""),
        "pageCount": info.get("pageCount", ""),
    }
