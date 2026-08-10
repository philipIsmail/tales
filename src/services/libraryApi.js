const API_BASE = "http://localhost:8000";

function toLibraryItem(item) {
    return {
        media_id: String(item.id),
        title: item.title,
        media_type: item.kind,
        poster: item.image,
    };
}

export async function addSaved(item) {
    const res = await fetch(`${API_BASE}/saved/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toLibraryItem(item)),
    });
    return res.json();
}

export async function getSaved() {
    const res = await fetch(`${API_BASE}/saved`);
    return res.json();
}

export async function removeSaved(id) {
    const res = await fetch(`${API_BASE}/saved/${id}`, { method: "DELETE" });
    return res.json();
}

export async function addFavorite(item) {
    const res = await fetch(`${API_BASE}/favorites/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toLibraryItem(item)),
    });
    return res.json();
}

export async function getFavorites() {
    const res = await fetch(`${API_BASE}/favorites`);
    return res.json();
}

export async function removeFavorite(id) {
    const res = await fetch(`${API_BASE}/favorites/${id}`, { method: "DELETE" });
    return res.json();
}
