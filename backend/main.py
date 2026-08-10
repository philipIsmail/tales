import json
import threading
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import anthropic
from anthropic import Anthropic
from database import conn
from services import google_books, deezer, tmdb
import httpx

_db_lock = threading.Lock()

load_dotenv()

app = FastAPI()
client = Anthropic()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RecommendRequest(BaseModel):
    prompt: str = ""
    vibes: list[str] = []

RECOMMEND_TOOL = {
    "name": "provide_recommendations",
    "description": "Provide Tales' mood-based recommendations across movies, TV shows, books, and music.",
    "input_schema": {
        "type": "object",
        "properties": {
            "summary": {
                "type": "string",
                "description": "A short emotional read of what the user wants.",
            },
            "recommendations": {
                "type": "array",
                "minItems": 3,
                "maxItems": 8,
                "items": {
                    "type": "object",
                    "properties": {
                        "title": {
                            "type": "string",
                            "description": "The movie/show title, book title, or song title and artist to search for.",
                        },
                        "domain": {
                            "type": "string",
                            "enum": ["movie", "tv", "book", "music"],
                        },
                        "reason": {
                            "type": "string",
                            "description": "A short reason this fits the user's mood.",
                        },
                    },
                    "required": ["title", "domain", "reason"],
                },
            },
        },
        "required": ["summary", "recommendations"],
    },
}


@app.post("/recommend")
def recommend(req: RecommendRequest):
    user_input = f"""
User description: {req.prompt}

Selected vibes: {", ".join(req.vibes)}
"""

    try:
        message = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=1200,
            tools=[RECOMMEND_TOOL],
            tool_choice={"type": "tool", "name": "provide_recommendations"},
            messages=[
                {
                    "role": "user",
                    "content": f"""
You are Tales AI, a recommendation assistant covering movies, TV shows, books, and music.

Based on the user's mood and selected vibes, recommend a natural mix of movies, TV shows,
books, and/or music that fits — not necessarily all four domains. A purely book-craving mood
can return only books; a purely movie mood can return only movies. 3 to 8 recommendations total.

{user_input}
""",
                }
            ],
        )
    except anthropic.APIError as e:
        raise HTTPException(status_code=502, detail=f"Claude request failed: {e}")

    tool_use = next(block for block in message.content if block.type == "tool_use")
    return tool_use.input

def _external_call(fn, *args, service_name="service", **kwargs):
    try:
        return fn(*args, **kwargs)
    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except httpx.HTTPError:
        raise HTTPException(status_code=502, detail=f"{service_name} request failed")


@app.get("/tmdb/search")
def search_tmdb(q: str):
    results = _external_call(tmdb.search, q, service_name="TMDB")
    return [
        tmdb.normalize_search_result(item)
        for item in results
        if item.get("media_type") in ("movie", "tv") and item.get("poster_path")
    ]


@app.get("/tmdb/{kind}/{media_id}")
def get_tmdb_details(kind: str, media_id: str):
    details = _external_call(tmdb.get_details, kind, media_id, service_name="TMDB")
    return tmdb.normalize_details(kind, details)


@app.get("/books/search")
def search_books(q: str):
    items = _external_call(google_books.search_books, q, service_name="Google Books")
    return [google_books.normalize_book(item) for item in items]


@app.get("/books/{volume_id}")
def get_book(volume_id: str):
    item = _external_call(google_books.get_book, volume_id, service_name="Google Books")
    return google_books.normalize_book(item)


_DEEZER_NORMALIZERS = {
    "track": deezer.normalize_track,
    "artist": deezer.normalize_artist,
    "album": deezer.normalize_album,
}

@app.get("/music/search")
def search_music(q: str, types: str = "track,artist,album"):
    results = []
    for kind in types.split(","):
        kind = kind.strip()
        normalize = _DEEZER_NORMALIZERS[kind]
        items = _external_call(deezer.search, q, kind=kind, service_name="Deezer")
        results += [normalize(item) for item in items]

    return results


@app.get("/music/track/{track_id}")
def get_track(track_id: str):
    track = _external_call(deezer.get_track, track_id, service_name="Deezer")
    return deezer.normalize_track(track)


@app.get("/music/artist/{artist_id}")
def get_artist(artist_id: str):
    artist = _external_call(deezer.get_artist, artist_id, service_name="Deezer")
    return deezer.normalize_artist(artist)


@app.get("/music/album/{album_id}")
def get_album(album_id: str):
    album = _external_call(deezer.get_album, album_id, service_name="Deezer")
    return deezer.normalize_album(album)


class LibraryItem(BaseModel):
    media_id: str
    title: str
    media_type: str
    poster: str


def _add_item(list_type: str, item: LibraryItem):
    with _db_lock:
        conn.execute("""
        INSERT INTO library
        (list_type, media_id, title, media_type, poster)
        VALUES (?, ?, ?, ?, ?)
        """, (
            list_type,
            item.media_id,
            item.title,
            item.media_type,
            item.poster
        ))

        conn.commit()

    return {"success": True}


def _get_items(list_type: str):
    with _db_lock:
        rows = conn.execute("""
        SELECT id, media_id, title, media_type, poster
        FROM library
        WHERE list_type = ?
        """, (list_type,)).fetchall()

    return [
        {
            "id": row[0],
            "media_id": row[1],
            "title": row[2],
            "media_type": row[3],
            "poster": row[4]
        }
        for row in rows
    ]


def _delete_item(list_type: str, item_id: int):
    with _db_lock:
        conn.execute("""
        DELETE FROM library
        WHERE id = ? AND list_type = ?
        """, (item_id, list_type))

        conn.commit()

    return {"success": True}


@app.post("/saved/add")
def add_saved(item: LibraryItem):
    return _add_item("saved", item)


@app.get("/saved")
def get_saved():
    return _get_items("saved")


@app.delete("/saved/{item_id}")
def delete_saved(item_id: int):
    return _delete_item("saved", item_id)


@app.post("/favorites/add")
def add_favorite(item: LibraryItem):
    return _add_item("favorite", item)


@app.get("/favorites")
def get_favorites():
    return _get_items("favorite")


@app.delete("/favorites/{item_id}")
def delete_favorite(item_id: int):
    return _delete_item("favorite", item_id)


class ChatMessage(BaseModel):
    role: str
    content: str
    recommendations: list[dict] | None = None


@app.post("/chat/message")
def add_message(message: ChatMessage):
    with _db_lock:
        conn.execute("""
        INSERT INTO messages (role, content, recommendations)
        VALUES (?, ?, ?)
        """, (
            message.role,
            message.content,
            json.dumps(message.recommendations) if message.recommendations is not None else None,
        ))

        conn.commit()

    return {"success": True}


@app.get("/chat")
def get_chat_history():
    with _db_lock:
        rows = conn.execute("""
        SELECT id, role, content, recommendations
        FROM messages
        ORDER BY id ASC
        """).fetchall()

    return [
        {
            "id": row[0],
            "role": row[1],
            "content": row[2],
            "recommendations": json.loads(row[3]) if row[3] else None,
        }
        for row in rows
    ]