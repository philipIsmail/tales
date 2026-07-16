import React from "react";
import { addToWatchlist } from "../services/watchlistApi";

export default function DetailModal({ item, open, onClose }) {
    if (!open || !item) return null;

    async function handleWatchlist() {
        try {
            await addToWatchlist(item);
            alert(`${item.title} added to watchlist`);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="modal-overlay">
            <div className="detail-modal">
                <button className="modal-close" onClick={onClose}>
                    ✕
                </button>

                {item.backdrop ? (
                    <div
                        className="detail-backdrop"
                        style={{ backgroundImage: `url(${item.backdrop})` }}
                    />
                ) : null}

                <div className="detail-content">
                    <img src={item.image} alt={item.title} className="detail-poster" />

                    <div className="detail-info">
                        <h1>{item.title}</h1>

                        <div className="detail-meta">
                            {item.year ? <span>{item.year}</span> : null}
                            {item.type ? <span>{item.type}</span> : null}
                            {item.runtime ? <span>{item.runtime}</span> : null}
                            {item.rating ? <span>★ {item.rating}</span> : null}
                        </div>

                        {item.genres?.length ? (
                            <div className="detail-genres">
                                {item.genres.slice(0, 4).map((genre) => (
                                    <span key={genre}>{genre}</span>
                                ))}
                            </div>
                        ) : null}

                        <p className="detail-overview">
                            {item.overview || "Overview coming soon."}
                        </p>

                        <div className="detail-actions">
                            <button onClick={handleWatchlist}>
                                + Watchlist
                            </button>
                            <button>★ Rate</button>
                            <button>Review</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}