export async function addToWatchlist(item) {
    const res = await fetch("http://localhost:8000/watchlist/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            media_id: item.id,
            title: item.title,
            media_type: item.type,
            poster: item.image,
        }),
    });

    return res.json();
}

export async function getWatchlist() {
    const res = await fetch("http://localhost:8000/watchlist");

    return res.json();
}

export async function removeFromWatchlist(id) {
    const res = await fetch(
        `http://localhost:8000/watchlist/${id}`,
        {
            method: "DELETE",
        }
    );

    return res.json();
}