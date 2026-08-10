import React from "react";
import DetailActions from "./DetailActions";

export default function MusicDetail({ item, onSave, onFavorite }) {
    const metaParts =
        item.kind === "track"
            ? [item.artists?.join(", "), item.album]
            : item.kind === "album"
                ? [item.artists?.join(", "), item.trackCount ? `${item.trackCount} tracks` : null]
                : [item.genres?.join(", "), item.fans ? `${item.fans.toLocaleString()} fans` : null];

    return (
        <div className="detail-content detail-content--no-backdrop">
            <img src={item.image} alt={item.title} className="detail-poster" />

            <div className="detail-info">
                <h1>{item.title}</h1>

                <div className="detail-meta">
                    {metaParts.filter(Boolean).map((part) => (
                        <span key={part}>{part}</span>
                    ))}
                </div>

                {item.kind === "track" && item.previewUrl ? (
                    <audio className="detail-audio" controls src={item.previewUrl} />
                ) : null}

                {item.reason ? (
                    <p className="detail-reason">
                        <strong>Why Tales picked this:</strong> {item.reason}
                    </p>
                ) : null}

                <DetailActions onSave={onSave} onFavorite={onFavorite} />
            </div>
        </div>
    );
}
