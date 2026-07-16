from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI
from database import conn, cursor
import json

load_dotenv()

app = FastAPI()
client = OpenAI()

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

@app.post("/recommend")
def recommend(req: RecommendRequest):
    user_input = f"""
User description: {req.prompt}

Selected vibes: {", ".join(req.vibes)}
"""

    response = client.responses.create(
        model="gpt-4.1-mini",
        input=f"""
You are Tales AI, an entertainment recommendation assistant.

Based on the user's mood and selected vibes, recommend 5 movies or TV shows.
Return ONLY valid JSON.

Format:
{{
  "summary": "short emotional read of what the user wants",
  "recommendations": [
    {{
      "title": "Movie or show title",
      "type": "movie or tv",
      "reason": "short reason"
    }}
  ]
}}

{user_input}
"""
    )

    text = response.output_text
    return json.loads(text)

class WatchlistItem(BaseModel):
    media_id: int
    title: str
    media_type: str
    poster: str

@app.post("/watchlist/add")
def add_watchlist(item: WatchlistItem):

    cursor.execute("""
    INSERT INTO watchlist
    (media_id, title, media_type, poster)
    VALUES (?, ?, ?, ?)
    """, (
        item.media_id,
        item.title,
        item.media_type,
        item.poster
    ))

    conn.commit()

    return {"success": True}

@app.get("/watchlist")
def get_watchlist():

    rows = cursor.execute("""
    SELECT *
    FROM watchlist
    """).fetchall()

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

@app.delete("/watchlist/{item_id}")
def delete_watchlist(item_id: int):

    cursor.execute("""
    DELETE FROM watchlist
    WHERE id = ?
    """, (item_id,))

    conn.commit()

    return {"success": True}