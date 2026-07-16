import React, { useEffect, useMemo, useState } from "react";
import {
    WORDS,
    STATE_DEFS,
    DEFAULT_STATE,
    WORD_TO_STATES,
    STATE_RECIPES,
} from "../data/moodData";
import {
    tmdbDiscover,
    normalizeMovie,
    normalizeShow,
    tmdbGetDetails,
} from "../services/tmdb";

/* =========================
   Helpers
   ========================= */
function inferStateFromSelections(selections) {
    const scores = {};
    for (const [word, intensity] of Object.entries(selections)) {
        const hits = WORD_TO_STATES[word];
        if (!hits) continue;
        const w = Math.max(1, intensity);
        for (const key of hits) scores[key] = (scores[key] || 0) + w;
    }
    const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topKey = ranked[0]?.[0] || DEFAULT_STATE.key;
    return STATE_DEFS.find((s) => s.key === topKey) || DEFAULT_STATE;
}

function pickUniqueRandom(items, count) {
    const copy = [...items];
    const out = [];
    while (copy.length && out.length < count) {
        const idx = Math.floor(Math.random() * copy.length);
        out.push(copy[idx]);
        copy.splice(idx, 1);
    }
    return out;
}

function useLockBodyScroll(locked) {
    useEffect(() => {
        if (!locked) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = prev; };
    }, [locked]);
}

/* =========================
   BubbleGrid
   ========================= */
export default function BubbleGrid() {
    const [selections, setSelections] = useState({});
    const [loading, setLoading] = useState(false);

    // ✅ results popup state
    const [resultsOpen, setResultsOpen] = useState(false);
    const [result, setResult] = useState(null);

    // ✅ tale modal state
    const [taleOpen, setTaleOpen] = useState(false);
    const [taleLoading, setTaleLoading] = useState(false);
    const [tale, setTale] = useState(null);

    const selectedCount = useMemo(() => Object.keys(selections).length, [selections]);

    useLockBodyScroll(resultsOpen || taleOpen);

    useEffect(() => {
        function onKey(e) {
            if (e.key === "Escape") {
                if (taleOpen) setTaleOpen(false);
                else if (resultsOpen) setResultsOpen(false);
            }
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [resultsOpen, taleOpen]);

    function tap(word) {
        setSelections((prev) => {
            const current = prev[word] || 0;
            const next = current === 3 ? 0 : current + 1;

            const updated = { ...prev };
            if (next === 0) delete updated[word];
            else updated[word] = next;
            return updated;
        });
    }

    function handleClear() {
        setSelections({});
        setResult(null);
        setResultsOpen(false);
    }

    async function handleDone() {
        const state = inferStateFromSelections(selections);
        const pack = STATE_RECIPES[state.key] || STATE_RECIPES.COMFORT_MODE;

        setLoading(true);
        try {
            const [movieRaw, tvRaw] = await Promise.all([
                tmdbDiscover({ type: "movie", recipe: pack.movie }),
                tmdbDiscover({ type: "tv", recipe: pack.tv })
            ]);

            const moviePool = movieRaw.filter((m) => m.poster_path).slice(0, 50).map(normalizeMovie);
            const tvPool = tvRaw.filter((t) => t.poster_path).slice(0, 50).map(normalizeShow);

            const movies = pickUniqueRandom(moviePool, 2);
            const shows = pickUniqueRandom(tvPool, 2);

            setResult({ state, movies, shows, source: "tmdb" });
            setResultsOpen(true);
        } catch {
            setResult({ state, movies: [], shows: [], source: "fallback", error: "Couldn’t reach TMDb right now." });
            setResultsOpen(true);
        } finally {
            setLoading(false);
        }
    }

    async function openTaleFromRec(item) {
        setTaleOpen(true);
        setTaleLoading(true);
        setTale(null);

        try {
            const details = await tmdbGetDetails(item.kind, item.id);
            setTale(details);
        } catch {
            setTale(null);
        } finally {
            setTaleLoading(false);
        }
    }

    return (
        <>
            <div className="bubble-grid">
                {WORDS.map((word) => {
                    const intensity = selections[word] || 0;
                    return (
                        <button
                            key={word}
                            className={`bubble intensity-${intensity}`}
                            onClick={() => tap(word)}
                            aria-pressed={intensity > 0}
                            type="button"
                        >
                            {word}
                        </button>
                    );
                })}
            </div>

            <div className="bottom-bar">
                <button className="clear-btn" onClick={handleClear} type="button">
                    Clear
                </button>

                <button
                    className="done-btn"
                    onClick={handleDone}
                    type="button"
                    disabled={selectedCount < 2 || loading}
                    title={selectedCount < 2 ? "Pick at least 2 words" : "Done"}
                >
                    {loading ? "Finding…" : "Done"}
                </button>
            </div>

            {/* ✅ RESULTS POPUP */}
            {resultsOpen && result && (
                <div className="results-overlay" role="dialog" aria-modal="true" aria-label="Results">
                    <div className="results-modal">
                        <div className="results-top">
                            <div className="results-state">
                                <div className="results-label">Where you are</div>
                                <div className="results-value">{result.state.label}</div>
                            </div>

                            <button className="results-close" onClick={() => setResultsOpen(false)} type="button">
                                ✕
                            </button>
                        </div>

                        <div className="results-vibe">{result.state.vibe}</div>

                        {result.source === "fallback" ? (
                            <div className="results-movie">
                                <div className="results-label">Tonight</div>
                                <div className="results-why">{result.error}</div>
                            </div>
                        ) : (
                            <>
                                <div className="rec-section">
                                    <div className="results-label">Movies</div>
                                    <div className="rec-grid">
                                        {result.movies.map((m, i) => (
                                            <button
                                                key={`m-${m.id}`}
                                                className="rec-card rec-click"
                                                onClick={() => openTaleFromRec(m)}
                                                type="button"
                                                title="View tale"
                                            >
                                                <div className="rec-poster">
                                                    <img src={m.posterUrl} alt={`${m.title} poster`} loading="lazy" />
                                                </div>
                                                <div className="rec-meta">
                                                    <div className="rec-title">
                                                        {i === 0 ? "Primary: " : "Alt: "}
                                                        {m.title} {m.year ? <span className="results-year">({m.year})</span> : null}
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="rec-section">
                                    <div className="results-label">Shows</div>
                                    <div className="rec-grid">
                                        {result.shows.map((s, i) => (
                                            <button
                                                key={`t-${s.id}`}
                                                className="rec-card rec-click"
                                                onClick={() => openTaleFromRec(s)}
                                                type="button"
                                                title="View tale"
                                            >
                                                <div className="rec-poster">
                                                    <img src={s.posterUrl} alt={`${s.title} poster`} loading="lazy" />
                                                </div>
                                                <div className="rec-meta">
                                                    <div className="rec-title">
                                                        {i === 0 ? "Primary: " : "Alt: "}
                                                        {s.title} {s.year ? <span className="results-year">({s.year})</span> : null}
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>

                                    <div className="movie-source">Powered by TMDb</div>
                                </div>
                            </>
                        )}
                    </div>

                    <button className="overlay-backdrop" onClick={() => setResultsOpen(false)} aria-label="Close results" />
                </div>
            )}

            {/* ✅ TALE MODAL */}
            {taleOpen && (
                <div className="tale-overlay" role="dialog" aria-modal="true" aria-label="Tale details">
                    <div className="tale-sheet">
                        <div className="tale-top">
                            <div className="tale-title">Tale</div>
                            <button className="tale-close" onClick={() => setTaleOpen(false)} type="button">
                                ✕
                            </button>
                        </div>

                        {taleLoading ? (
                            <div className="muted" style={{ padding: "10px 0" }}>
                                Loading…
                            </div>
                        ) : tale ? (
                            <div className="tale-card">
                                <div className="tale-header">
                                    <div className="tale-poster">
                                        {tale.posterUrl ? <img src={tale.posterUrl} alt={`${tale.title} poster`} /> : null}
                                    </div>

                                    <div className="tale-meta">
                                        <div className="tale-name">
                                            {tale.title} {tale.year ? <span className="muted">({tale.year})</span> : null}
                                        </div>

                                        <div className="tale-sub">
                                            {tale.genres?.length ? tale.genres.join(" • ") : ""}
                                            {tale.runtime ? (tale.genres?.length ? ` • ${tale.runtime}` : tale.runtime) : ""}
                                            {tale.rating ? ` • ★ ${tale.rating}` : ""}
                                        </div>
                                    </div>
                                </div>

                                <div className="tale-overview">{tale.overview || "No overview available."}</div>

                                <div className="movie-source">Powered by TMDb</div>
                            </div>
                        ) : (
                            <div className="muted" style={{ padding: "10px 0" }}>
                                Couldn’t load details.
                            </div>
                        )}
                    </div>

                    <button className="overlay-backdrop" onClick={() => setTaleOpen(false)} aria-label="Close tale" />
                </div>
            )}
        </>
    );
}