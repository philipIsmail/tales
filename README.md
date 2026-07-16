# Tales

Tales is a mood-based movie and television discovery app. It combines trending and search data from TMDB with conversational recommendations from OpenAI, helping users find something to watch based on how they feel.

## Current architecture

Tales contains two applications:

- **Frontend:** React 19, Vite, JavaScript, and CSS. It renders the dashboard, mood input, search results, media details, and watchlist views.
- **Backend:** Python, FastAPI, and SQLite. It generates AI recommendations through OpenAI and stores watchlist items.

The frontend communicates with FastAPI through REST requests. In the current implementation, AI and watchlist requests go to the backend, while TMDB trending, search, discovery, and detail requests are made directly by the frontend.

```text
Browser (React/Vite)
  ├── REST ──> FastAPI ──> OpenAI
  ├── REST ──> FastAPI ──> SQLite
  └── HTTPS ─> TMDB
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
- An OpenAI API key

## Environment variables

Create a `.env` file in the repository root:

```dotenv
VITE_TMDB_API_KEY=
```

Create a separate `backend/.env` file:

```dotenv
OPENAI_API_KEY=
```

Do not commit either file or place real secret values in documentation. Variables prefixed with `VITE_` are included in the browser bundle, so the current TMDB key should be treated as client-visible.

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

Run the backend on port `8000` and the frontend on port `5173` in separate terminals. These ports are currently hardcoded in the frontend API services and backend CORS configuration.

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
- **External services:** TMDB and OpenAI
- **Current persistence:** SQLite

Production deployment still requires configuration work. The frontend currently calls `http://localhost:8000`, and FastAPI only permits CORS from `http://localhost:5173`. These values need environment-based production URLs and allowed origins before separate Vercel and Render deployments can communicate.

SQLite is suitable for local development but may not provide durable storage across all Render deployment configurations. A managed database should be considered before relying on watchlist persistence in production.

## Current features

- Daily trending movies and television shows
- Debounced movie and TV search with autocomplete
- Media detail views with posters, backdrops, genres, ratings, and runtime information
- Conversational mood input and selectable vibe filters
- OpenAI-generated recommendation summaries, titles, and reasons
- TMDB enrichment of AI-recommended titles into rendered media cards
- Add, view, and remove watchlist items
- Local mood-to-TMDB discovery recipes in the currently unmounted `BubbleGrid` experience

Some visible controls, including ratings, reviews, several sidebar destinations, and media-type tabs, are placeholders and are not yet functional.

## Planned features

- A unified backend recommendation endpoint that validates structured OpenAI output, resolves TMDB matches, and returns normalized media cards
- Backend-owned TMDB access so third-party credentials and API logic are not exposed in the frontend
- Configurable API URLs and CORS origins for Vercel and Render deployment
- User accounts with private watchlists, favorites, ratings, and recommendation feedback
- Personalized home rows based on real viewing and preference signals
- Genre, year, runtime, mood-intensity, and streaming-provider filters
- Streaming availability information for recommended titles
- Durable production database storage and schema migrations
- Loading, empty, and error states across search, recommendations, and watchlist flows
- Automated frontend and backend tests, linting, formatting, and CI checks
