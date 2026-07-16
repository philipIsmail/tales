# database.py

import sqlite3

conn = sqlite3.connect("watchlist.db", check_same_thread=False)

cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS watchlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    media_id INTEGER,
    title TEXT,
    media_type TEXT,
    poster TEXT
)
""")

conn.commit() 