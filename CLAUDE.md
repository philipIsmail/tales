# Tales

Tales is a mood-based discovery platform for movies, TV, books, and music. It combines catalog data from TMDB, Google Books, and Deezer with conversational AI recommendations from Claude, helping users find something to watch, read, or listen to based on how they feel.

## Architecture

Two applications:

- **Frontend** (`src/`): React, Vite, JavaScript, CSS. Deployed on Vercel. Talks only to the backend over REST — no third-party API is called directly from the browser. Four views (Landing, Saved, Favorites, Profile) navigated via `BottomNav`/`TopBar` in `App.jsx`.
- **Backend** (`backend/`): Python, FastAPI. Deployed on Render. Owns Claude recommendation generation, all third-party catalog access (TMDB, Google Books, Deezer), data normalization, and Saved/Favorites persistence (one shared `library` table, see `database.py`). `backend/services/` holds one module per third-party integration (`tmdb.py`, `google_books.py`, `deezer.py`).

See [README.md](README.md) for setup, environment variables, and local development instructions.

## Development rules

1. Inspect existing code before making changes.
2. Preserve the existing visual design unless the task requests a redesign.
3. Reuse existing components and service functions where practical.
4. Do not expose API keys or secrets in frontend code.
5. Keep Claude, TMDB, Google Books, Deezer, and other protected third-party API calls in the backend — the frontend has no API keys at all.
6. Normalize results into the existing per-domain shapes (see `backend/services/`) — movies/TV, books, and music each have their own normalized fields but share `id`, `kind`, `title`, and `image`.
7. Do not invent endpoint paths — inspect the current routes first.
8. Avoid adding dependencies unless they provide clear value; explain any new dependency before adding it.
9. Make small, focused changes rather than rewriting unrelated code.
10. Run relevant tests, lint checks, or build commands after editing, and report any failure that could not be resolved.
11. Do not commit or push changes unless explicitly requested.

## Verification

- Frontend changes: `npm run build` (no lint/test command is configured yet).
- Backend changes: verify FastAPI imports successfully; there is no automated test suite yet.
- Changes touching both apps: verify both sides.

## Response format

After completing work, summarize:

1. What changed
2. Which files changed
3. Commands or tests run
4. Any unresolved concerns
5. Suggested next step
