import React from "react";

export default function MediaCard({
    item,
    wide = false,
    onClick,
}) {
    return (
        <article
            className={`media-card ${wide ? "wide" : ""}`}
            onClick={onClick}
        >
            <div className="poster-image">
                {item.image ? (
                    <img
                        src={item.image}
                        alt={item.title}
                    />
                ) : (
                    <div className="poster-fallback">
                        {item.title?.[0]}
                    </div>
                )}
            </div>

            {item.progress ? (
                <div className="progress-track">
                    <div
                        style={{
                            width: `${item.progress}%`,
                        }}
                    />
                </div>
            ) : null}

            <div className="media-info">
                <h3>{item.title}</h3>

                <p>
                    {item.season || item.year || item.author || ""}
                    {item.type ? ` • ${item.type}` : ""}
                </p>

                {item.match ? (
                    <span className="match">
                        {item.match}% Match
                    </span>
                ) : null}
            </div>
        </article>
    );
}