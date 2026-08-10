const API_BASE = "http://localhost:8000";

export async function searchBooks(query) {
    const params = new URLSearchParams({ q: query });
    const res = await fetch(`${API_BASE}/books/search?${params.toString()}`);
    if (!res.ok) throw new Error(`Books search error: ${res.status}`);
    return res.json();
}

export async function getBookDetails(volumeId) {
    const res = await fetch(`${API_BASE}/books/${volumeId}`);
    if (!res.ok) throw new Error(`Books details error: ${res.status}`);
    return res.json();
}
