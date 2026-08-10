import React from "react";
import { addSaved, addFavorite } from "../services/libraryApi";
import BookDetail from "./BookDetail";
import MusicDetail from "./MusicDetail";
import DetailActions from "./DetailActions";

const MUSIC_KINDS = ["track", "artist", "album"];

export default function DetailModal({ item, open, onClose }) {
    if (!open || !item) return null;

    async function handleSave() {
        try {
            await addSaved(item);
            alert(`${item.title} added to Saved`);
        } catch (error) {
            console.error(error);
        }
    }

    async function handleFavorite() {
        try {
            await addFavorite(item);
            alert(`${item.title} added to Favorites`);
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

                {item.kind === "book" ? (
                    <BookDetail item={item} onSave={handleSave} onFavorite={handleFavorite} />
                ) : MUSIC_KINDS.includes(item.kind) ? (
                    <MusicDetail item={item} onSave={handleSave} onFavorite={handleFavorite} />
                ) : (
                    <>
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

                                {item.reason ? (
                                    <p className="detail-reason">
                                        <strong>Why Tales picked this:</strong> {item.reason}
                                    </p>
                                ) : null}

                                <DetailActions onSave={handleSave} onFavorite={handleFavorite} />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}