# database.py

import sqlite3

conn = sqlite3.connect("watchlist.db", check_same_thread=False)

conn.execute("""
CREATE TABLE IF NOT EXISTS library (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    list_type TEXT,
    media_id TEXT,
    title TEXT,
    media_type TEXT,
    poster TEXT
)
""")

conn.execute("""
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT,
    content TEXT,
    recommendations TEXT
)
""")

conn.commit()