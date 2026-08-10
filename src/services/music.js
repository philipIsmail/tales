const API_BASE = "http://localhost:8000";

export async function searchMusic(query, types = "track,artist,album") {
    const params = new URLSearchParams({ q: query, types });
    const res = await fetch(`${API_BASE}/music/search?${params.toString()}`);
    if (!res.ok) throw new Error(`Music search error: ${res.status}`);
    return res.json();
}

export async function getTrackDetails(trackId) {
    const res = await fetch(`${API_BASE}/music/track/${trackId}`);
    if (!res.ok) throw new Error(`Music track error: ${res.status}`);
    return res.json();
}

export async function getArtistDetails(artistId) {
    const res = await fetch(`${API_BASE}/music/artist/${artistId}`);
    if (!res.ok) throw new Error(`Music artist error: ${res.status}`);
    return res.json();
}

export async function getAlbumDetails(albumId) {
    const res = await fetch(`${API_BASE}/music/album/${albumId}`);
    if (!res.ok) throw new Error(`Music album error: ${res.status}`);
    return res.json();
}
