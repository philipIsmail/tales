import React, { useEffect, useState } from "react";
import { getWatchlist, removeFromWatchlist } from "../services/watchlistApi";

export default function WatchlistPage({ onOpenDetails }) {
    const [items, setItems] = useState([]);

    async function loadWatchlist() {
        const data = await getWatchlist();
        setItems(data);
    }

    useEffect(() => {
        loadWatchlist();
    }, []);

    async function handleRemove(id) {
        await removeFromWatchlist(id);
        loadWatchlist();
    }

    return (
        <section className="watchlist-page">
            <div className="page-header">
                <h1>My Watchlist</h1>
                <p>Everything you saved for later.</p>
            </div>

            <div className="watchlist-grid">
                {items.map((item) => (
                    <article className="watchlist-card" key={item.id}>
                        <img src={item.poster} alt={item.title} />

                        <div>
                            <h3>{item.title}</h3>
                            <p>{item.media_type}</p>

                            <div className="watchlist-actions">
                                <button onClick={() => onOpenDetails({
                                    id: item.media_id,
                                    title: item.title,
                                    type: item.media_type,
                                    kind: item.media_type === "Movie" ? "movie" : "tv",
                                    image: item.poster,
                                })}>
                                    View
                                </button>

                                <button onClick={() => handleRemove(item.id)}>
                                    Remove
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}