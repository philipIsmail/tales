const API_BASE = "http://localhost:8000";

export async function tmdbSearch(query) {
    const params = new URLSearchParams({ q: query });
    const res = await fetch(`${API_BASE}/tmdb/search?${params.toString()}`);
    if (!res.ok) throw new Error(`TMDB search error: ${res.status}`);
    return res.json();
}

export async function tmdbGetDetails(kind, id) {
    const res = await fetch(`${API_BASE}/tmdb/${kind}/${id}`);
    if (!res.ok) throw new Error(`TMDB details error: ${res.status}`);
    return res.json();
}
