import React, { useEffect, useState } from "react";
import { tmdbSearch, normalizeSearchResult } from "../services/tmdb";

export default function SearchBar({ onSelect }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (query.trim().length < 2) {
            setResults([]);
            setOpen(false);
            return;
        }

        const timeout = setTimeout(async () => {
            try {
                const raw = await tmdbSearch(query);

                const normalized = raw
                    .filter((item) => item.media_type === "movie" || item.media_type === "tv")
                    .filter((item) => item.poster_path)
                    .map(normalizeSearchResult)
                    .slice(0, 6);

                setResults(normalized);
                setOpen(true);
            } catch (error) {
                console.error(error);
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, [query]);

    function handleSelect(item) {
        onSelect(item);
        setQuery("");
        setResults([]);
        setOpen(false);
    }

    return (
        <div className="search-wrap">
            <input
                className="search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="⌕ Search movies, shows, books, people, anything..."
            />

            {open && results.length > 0 ? (
                <div className="search-results">
                    {results.map((item) => (
                        <button
                            key={`${item.kind}-${item.id}`}
                            className="search-result"
                            onClick={() => handleSelect(item)}
                            type="button"
                        >
                            <img src={item.image} alt={item.title} />

                            <div>
                                <strong>{item.title}</strong>
                                <span>
                                    {item.year} • {item.type}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            ) : null}
        </div>
    );
}