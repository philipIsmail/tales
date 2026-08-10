import os
import httpx

BASE_URL = "https://api.themoviedb.org/3"
IMG_BASE = "https://image.tmdb.org/t/p/w500"
BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280"


def _api_key():
    api_key = os.getenv("TMDB_API_KEY")
    if not api_key:
        raise RuntimeError("Missing TMDB_API_KEY")
    return api_key


def search(query: str):
    params = {
        "api_key": _api_key(),
        "language": "en-US",
        "query": query,
        "include_adult": "false",
    }
    res = httpx.get(f"{BASE_URL}/search/multi", params=params)
    res.raise_for_status()
    return res.json().get("results", [])


def get_details(kind: str, media_id: str):
    endpoint = "movie" if kind == "movie" else "tv"
    params = {"api_key": _api_key(), "language": "en-US"}
    res = httpx.get(f"{BASE_URL}/{endpoint}/{media_id}", params=params)
    res.raise_for_status()
    return res.json()


def normalize_search_result(item: dict):
    kind = item.get("media_type")
    title = item.get("title") or item.get("name")
    date = item.get("release_date") or item.get("first_air_date")

    return {
        "id": item.get("id"),
        "kind": kind,
        "title": title,
        "type": "Movie" if kind == "movie" else "TV Show",
        "year": (date or "")[:4],
        "image": f"{IMG_BASE}{item['poster_path']}" if item.get("poster_path") else None,
    }


def normalize_details(kind: str, d: dict):
    title = d.get("title") if kind == "movie" else d.get("name")
    date = d.get("release_date") if kind == "movie" else d.get("first_air_date")

    if kind == "movie":
        runtime = f"{d['runtime']} min" if d.get("runtime") else ""
    else:
        seasons = d.get("number_of_seasons")
        runtime = f"{seasons} season{'s' if seasons != 1 else ''}" if seasons else ""

    return {
        "id": d.get("id"),
        "kind": kind,
        "title": title,
        "type": "Movie" if kind == "movie" else "TV Show",
        "year": (date or "")[:4],
        "image": f"{IMG_BASE}{d['poster_path']}" if d.get("poster_path") else None,
        "backdrop": f"{BACKDROP_BASE}{d['backdrop_path']}" if d.get("backdrop_path") else None,
        "overview": d.get("overview", ""),
        "genres": [g["name"] for g in d.get("genres", [])],
        "rating": f"{d['vote_average']:.1f}" if d.get("vote_average") else "",
        "runtime": runtime,
    }
