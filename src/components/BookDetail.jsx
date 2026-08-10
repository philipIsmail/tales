import React from "react";
import DetailActions from "./DetailActions";

export default function BookDetail({ item, onSave, onFavorite }) {
    return (
        <div className="detail-content detail-content--no-backdrop">
            <img src={item.image} alt={item.title} className="detail-poster" />

            <div className="detail-info">
                <h1>{item.title}</h1>

                <div className="detail-meta">
                    {item.authors?.length ? <span>{item.authors.join(", ")}</span> : null}
                    {item.year ? <span>{item.year}</span> : null}
                    {item.pageCount ? <span>{item.pageCount} pages</span> : null}
                    {item.rating ? <span>★ {item.rating}</span> : null}
                </div>

                {item.genres?.length ? (
                    <div className="detail-genres">
                        {item.genres.slice(0, 4).map((genre) => (
                            <span key={genre}>{genre}</span>
                        ))}
                    </div>
                ) : null}

                <p className="detail-overview">{item.overview || "Overview coming soon."}</p>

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
