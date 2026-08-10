# Tales

Tales is a mood-based discovery app for movies, TV shows, books, and music. It combines catalog data from TMDB, Google Books, and Deezer with conversational recommendations from Claude, helping users find something to watch, read, or listen to based on how they feel.

## Current architecture

Tales contains two applications:

- **Frontend:** React 19, Vite, JavaScript, and CSS. Four views: a text-input landing page for mood-based recommendations, Saved, Favorites, and Profile — navigated via a bottom tab bar (Saved / Landing / Favorites) and a top bar (search + profile button).
- **Backend:** Python, FastAPI, and SQLite. It generates AI recommendations through Claude and proxies all third-party catalog access (TMDB, Google Books, Deezer) so no API keys or third-party request logic live in the browser. It also stores Saved and Favorites items.

The frontend talks only to FastAPI over REST — no third-party API is called directly from the browser.

```text
Browser (React/Vite)
  └── REST ──> FastAPI ──┬──> Claude
                          ├──> TMDB
                          ├──> Google Books
                          ├──> Deezer
                          └──> SQLite
```

Key locations:

- Frontend entry point: `src/main.jsx`
- Main application shell: `src/App.jsx`
- Frontend API services: `src/services/`
- Backend entry point and routes: `backend/main.py`
- SQLite setup: `backend/database.py`

## Prerequisites

- Node.js and npm
- Python 3.9 or newer
- A TMDB API key
- An Anthropic API key (console.anthropic.com)
- A Google Books API key
- No key required for Deezer — its public search/catalog endpoints are used directly

## Environment variables

All API keys are backend-only — the frontend needs no `.env` file. Create `backend/.env`:

```dotenv
ANTHROPIC_API_KEY=
GOOGLE_BOOKS_API_KEY=
TMDB_API_KEY=
```

Do not commit this file or place real secret values in documentation. Deezer's public catalog endpoints need no key.

## Frontend setup

From the repository root:

```bash
npm install
npm run dev
```

The Vite development server normally runs at `http://localhost:5173`.

Available frontend commands:

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
```

The project does not currently define lint or frontend test commands.

## Backend setup

From the repository root:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API normally runs at `http://localhost:8000`. Interactive FastAPI documentation is available at `http://localhost:8000/docs` while the server is running.

The backend does not currently include an automated test suite or database migration command.

## Local development

Run the backend on port `8000` and the frontend on port `5173` in separate terminals. These ports are currently hardcoded in the frontend API services (`src/services/`) and backend CORS configuration.

```bash
# Terminal 1
cd backend
source .venv/bin/activate
uvicorn main:app --reload

# Terminal 2, from the repository root
npm run dev
```

## Deployment overview

The intended deployment is:

- **Frontend:** Vercel
- **Backend:** Render
- **External services:** TMDB, Anthropic (Claude), Google Books, Deezer
- **Current persistence:** SQLite

Production deployment still requires configuration work. The frontend currently calls `http://localhost:8000`, and FastAPI only permits CORS from `http://localhost:5173`. These values need environment-based production URLs and allowed origins before separate Vercel and Render deployments can communicate.

SQLite is suitable for local development but may not provide durable storage across all Render deployment configurations. A managed database should be considered before relying on Saved/Favorites persistence in production.

## Current features

- Landing page: describe a mood in plain text (Enter to submit) and get recommendations across movies, TV, books, and music in one request
- Claude-generated recommendation summaries and per-item reasons, returned as structured tool-call output (not parsed free text)
- Each recommendation resolved into a real catalog item — TMDB for movies/TV, Google Books for books, Deezer for music (with 30-second track previews)
- Debounced movie and TV search from the top bar, available on every page
- Domain-aware media detail views (movies/TV, books, and music each get their own detail layout) with posters, backdrops, genres, ratings, and runtime where applicable
- Two distinct saved-item lists — **Saved** (check out later) and **Favorites** (already loved) — with add/view/remove, reachable from the bottom tab bar
- Minimal Profile page (avatar, name, Saved/Favorites counts)
- All third-party catalog and AI access is backend-owned; no API keys or third-party request logic in the browser

## Planned features

- Configurable API URLs and CORS origins for Vercel and Render deployment
- User accounts (the app is currently single-user, no auth)
- Genre, year, runtime, mood-intensity, and streaming-provider filters
- Streaming availability information for recommended titles
- Durable production database storage and schema migrations
- Loading and empty states across search, recommendations, Saved, and Favorites
- Automated frontend and backend tests, linting, formatting, and CI checks
