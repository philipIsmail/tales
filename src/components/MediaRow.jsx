import React from "react";
import MediaCard from "./MediaCard";

export default function MediaRow({ title, items, tabs = false, onCardClick, }) {
    return (
        <section className="media-section">
            <div className="section-header">
                <h2>{title}</h2>
                <span>›</span>
            </div>

            {tabs ? (
                <div className="tabs">
                    <button className="active">All</button>
                    <button>Movies</button>
                    <button>Shows</button>
                    <button>Books</button>
                </div>
            ) : null}

            <div className="media-row">
                {items.map((item) => (
                    <MediaCard
                        key={item.title}
                        item={item}
                        onClick={() => onCardClick?.(item)}
                    />
                ))}
            </div>
        </section>
    );
}