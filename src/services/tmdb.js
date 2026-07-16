/* =========================
   4) TMDb recipes (modern bias)
   ========================= */
const TMDB_IMG = "https://image.tmdb.org/t/p/w342";


function yearFromDate(dateStr) {
    if (!dateStr || typeof dateStr !== "string") return "";
    return dateStr.slice(0, 4);
}

export async function tmdbDiscover({ type, recipe }) {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    if (!apiKey) throw new Error("Missing VITE_TMDB_API_KEY");

    const params = new URLSearchParams({
        api_key: apiKey,
        language: "en-US",
        include_adult: "false",
        include_video: "false",
        sort_by: recipe.sort_by,
        with_genres: recipe.with_genres,
        ...(recipe.without_genres ? { without_genres: recipe.without_genres } : {}),
        "vote_count.gte": String(recipe.voteCountMin ?? 120)
    });

    const yearMin = recipe.yearMin ?? 2014;
    const yearMax = 2026;

    if (type === "movie") {
        params.set("primary_release_date.gte", `${yearMin}-01-01`);
        params.set("primary_release_date.lte", `${yearMax}-12-31`);
    } else {
        params.set("first_air_date.gte", `${yearMin}-01-01`);
        params.set("first_air_date.lte", `${yearMax}-12-31`);
    }

    const url = `https://api.themoviedb.org/3/discover/${type}?${params.toString()}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDb error: ${res.status}`);
    const data = await res.json();
    return Array.isArray(data?.results) ? data.results : [];
}

export function normalizeMovie(m) {
    return {
        id: m.id,
        kind: "movie",
        title: m.title,
        year: yearFromDate(m.release_date),
        posterUrl: m.poster_path ? `${TMDB_IMG}${m.poster_path}` : null
    };
}

export function normalizeShow(s) {
    return {
        id: s.id,
        kind: "tv",
        title: s.name,
        year: yearFromDate(s.first_air_date),
        posterUrl: s.poster_path ? `${TMDB_IMG}${s.poster_path}` : null
    };
}

export async function tmdbGetDetails(kind, id) {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    if (!apiKey) throw new Error("Missing VITE_TMDB_API_KEY");

    const params = new URLSearchParams({
        api_key: apiKey,
        language: "en-US",
    });

    const endpoint = kind === "movie" ? "movie" : "tv";
    const url = `https://api.themoviedb.org/3/${endpoint}/${id}?${params.toString()}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDb details error: ${res.status}`);

    const d = await res.json();

    const title = kind === "movie" ? d.title : d.name;
    const date = kind === "movie" ? d.release_date : d.first_air_date;

    return {
        id: d.id,
        kind,
        title,
        type: kind === "movie" ? "Movie" : "TV Show",
        year: date ? date.slice(0, 4) : "",
        image: d.poster_path
            ? `https://image.tmdb.org/t/p/w500${d.poster_path}`
            : null,
        backdrop: d.backdrop_path
            ? `https://image.tmdb.org/t/p/w1280${d.backdrop_path}`
            : null,
        overview: d.overview || "",
        genres: d.genres?.map((g) => g.name) || [],
        rating: d.vote_average ? d.vote_average.toFixed(1) : "",
        runtime:
            kind === "movie"
                ? d.runtime
                    ? `${d.runtime} min`
                    : ""
                : d.number_of_seasons
                    ? `${d.number_of_seasons} season${d.number_of_seasons === 1 ? "" : "s"}`
                    : "",
    };
}

export async function tmdbTrending(type = "all") {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    if (!apiKey) throw new Error("Missing VITE_TMDB_API_KEY");

    const params = new URLSearchParams({
        api_key: apiKey,
        language: "en-US",
    });

    const url = `https://api.themoviedb.org/3/trending/${type}/day?${params.toString()}`;
    const res = await fetch(url);

    if (!res.ok) throw new Error(`TMDb trending error: ${res.status}`);

    const data = await res.json();
    return Array.isArray(data.results) ? data.results : [];
}

export function normalizeTrending(item) {
    const kind = item.media_type;
    const title = item.title || item.name;
    const date = item.release_date || item.first_air_date;

    return {
        id: item.id,
        kind,
        title,
        type: kind === "movie" ? "Movie" : kind === "tv" ? "TV Show" : "Person",
        year: date ? date.slice(0, 4) : "",
        image: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : null,
        match: Math.round((item.vote_average || 8.5) * 10),
    };
}

export async function tmdbSearch(query) {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    if (!apiKey) throw new Error("Missing VITE_TMDB_API_KEY");

    const params = new URLSearchParams({
        api_key: apiKey,
        language: "en-US",
        query,
        include_adult: "false",
    });

    const url = `https://api.themoviedb.org/3/search/multi?${params.toString()}`;
    const res = await fetch(url);

    if (!res.ok) throw new Error(`TMDb search error: ${res.status}`);

    const data = await res.json();
    return Array.isArray(data.results) ? data.results : [];
}

export function normalizeSearchResult(item) {
    const kind = item.media_type;
    const title = item.title || item.name;
    const date = item.release_date || item.first_air_date;

    return {
        id: item.id,
        kind,
        title,
        type: kind === "movie" ? "Movie" : "TV Show",
        year: date ? date.slice(0, 4) : "",
        image: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : null,
    };
}