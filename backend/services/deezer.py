import httpx

BASE_URL = "https://api.deezer.com"


def search(query: str, kind: str = "track", limit: int = 20):
    endpoint = "search" if kind == "track" else f"search/{kind}"
    params = {"q": query, "limit": limit}
    res = httpx.get(f"{BASE_URL}/{endpoint}", params=params)
    res.raise_for_status()
    data = res.json()
    return data.get("data", [])


def get_track(track_id: str):
    res = httpx.get(f"{BASE_URL}/track/{track_id}")
    res.raise_for_status()
    return res.json()


def get_artist(artist_id: str):
    res = httpx.get(f"{BASE_URL}/artist/{artist_id}")
    res.raise_for_status()
    return res.json()


def get_album(album_id: str):
    res = httpx.get(f"{BASE_URL}/album/{album_id}")
    res.raise_for_status()
    return res.json()


def normalize_track(t: dict):
    album = t.get("album", {})
    artist = t.get("artist", {})

    return {
        "id": t.get("id"),
        "kind": "track",
        "title": t.get("title", ""),
        "artists": [artist.get("name")] if artist.get("name") else [],
        "album": album.get("title", ""),
        "image": album.get("cover_medium") or album.get("cover"),
        "previewUrl": t.get("preview"),
    }


def normalize_artist(a: dict):
    return {
        "id": a.get("id"),
        "kind": "artist",
        "title": a.get("name", ""),
        "image": a.get("picture_medium") or a.get("picture"),
        "fans": a.get("nb_fan"),
    }


def normalize_album(al: dict):
    artist = al.get("artist", {})

    return {
        "id": al.get("id"),
        "kind": "album",
        "title": al.get("title", ""),
        "artists": [artist.get("name")] if artist.get("name") else [],
        "image": al.get("cover_medium") or al.get("cover"),
        "trackCount": al.get("nb_tracks"),
    }
