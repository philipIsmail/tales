# Tales Development Instructions

## Project overview

Tales is a mood-based film and television discovery platform.

The application helps users discover movies and television shows through:

- Trending media
- Search and autocomplete
- Media detail views
- Mood-based recommendations
- Conversational AI recommendations
- User preference modeling

## Architecture

The project contains two applications:

### Frontend

- React
- Vite
- JavaScript
- CSS
- Deployed on Vercel

The frontend communicates with the backend through REST API requests.

### Backend

- Python
- FastAPI
- TMDB API integration
- OpenAI API integration
- Deployed on Render

The backend is responsible for:

- Searching TMDB
- Fetching media details
- Normalizing movie and television data
- Generating recommendations
- Handling AI requests

## Development rules

1. Inspect existing code before making changes.
2. Preserve the existing visual design unless the task requests a redesign.
3. Reuse existing components and service functions where practical.
4. Do not expose API keys or secrets in frontend code.
5. Keep OpenAI and protected third-party API calls in the backend.
6. Normalize movie and television results into the existing shared media shape.
7. Do not invent endpoint paths; inspect the current routes first.
8. Avoid adding dependencies unless they provide clear value.
9. Explain any new dependency before adding it.
10. Make small, focused changes rather than rewriting unrelated code.
11. Run relevant tests, lint checks, or build commands after editing.
12. Report any test or build failure that could not be resolved.
13. Do not commit or push changes unless explicitly requested.

## Expected verification

For frontend changes, run the appropriate available commands, such as:

- npm run lint
- npm run build

For backend changes, run the available tests and verify that FastAPI imports successfully.

When a task affects both applications, verify both sides.

## Response format

After completing work, summarize:

1. What changed
2. Which files changed
3. Commands or tests run
4. Any unresolved concerns
5. Suggested next step