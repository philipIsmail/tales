import React, { useEffect, useMemo, useState } from "react";

/* =========================
   1) WORDS
   ========================= */
const WORDS = [
    // Emotion / Mood
    "Funny", "Playful", "Goofy", "Laughing", "Laughter", "Joy", "Pure joy", "Content", "Satisfied", "Peaceful",
    "Hopeful", "Melancholy", "Bittersweet", "Lonely", "Loved", "In love", "Heartbroken", "Yearning", "Nostalgic",
    "Warm", "Cold", "Detached", "Overwhelmed", "Anxious", "Calm", "Restless", "On edge", "Tender", "Vulnerable",
    "Empowered", "Confident", "Small", "Invisible", "Seen",

    // Energy / Body
    "Tired", "Exhausted", "Sleepy", "Wired", "Buzzing", "Rested", "Heavy", "Light", "Strong", "Athletic", "Powerful",
    "Loose", "Stiff", "Grounded", "Floating", "Adrenaline", "Slow", "Fast", "Lazy", "Motivated",

    // Mental State
    "Focused", "Scattered", "Foggy", "Sharp", "Overthinking", "Clear-headed", "Daydreaming", "Zoned out",
    "Locked in", "Distracted", "Curious", "Inspired", "Bored", "Burned out", "Fresh",

    // Social / Human
    "Loved by friends", "Missing someone", "Wanting company", "Wanting solitude", "Romantic", "Flirty", "Awkward",
    "Socially confident", "Shy", "Misunderstood", "Connected", "Drained by people", "Energized by people",

    // Aesthetic / Vibe
    "Cozy", "Soft", "Dark", "Bright", "Colorful", "Muted", "Dreamy", "Cinematic", "Minimal", "Chaotic", "Elegant",
    "Messy", "Clean", "Intimate", "Grand", "Epic",

    // Time / Era / Nostalgia
    "80s", "90s", "Early 2000s", "Retro", "Vintage", "Old-school", "Modern", "Futuristic", "Timeless", "Medieval",
    "Ancient", "My childhood", "Another era",

    // Genre / Story Cravings
    "Comedy", "Romance", "Love story", "Action", "Adventure", "Fantasy", "Sci-fi", "Mystery", "Drama", "Tragedy",
    "Happy ending", "Sad ending", "Hopeful ending", "Bittersweet ending", "Mind-bending", "Comfort watch",
    "Escapist", "Real",

    // Sensory / Scene
    "Warm light", "Cold rain", "Nighttime", "Golden hour", "Fireplace", "Rainy day", "Snowy", "Summer night",
    "City lights", "Quiet morning", "Loud music",

    // Identity / Power / Fantasy
    "Heroic", "Fearless", "Reckless", "Free", "Wild", "Disciplined", "Determined", "Creative", "Artistic",
    "Romantic at heart", "Dreamer", "Explorer",

    // Random but Relatable
    "Chill", "Vibing", "In my feels", "Main character", "Background character", "Comfort zone",
    "Out of my comfort zone", "Living for the moment", "Stuck in my head", "Feeling lucky", "Feeling behind"
];

/* =========================
   2) STATES
   ========================= */
const STATE_DEFS = [
    { key: "COMFORT_MODE", label: "Comfort Mode", vibe: "Safety, warmth, and something that holds you." },
    { key: "JOY_PLAY", label: "Joy / Play", vibe: "Lightness and laughter. Keep it bright." },
    { key: "TENDER_EMOTIONAL", label: "Tender / Emotional", vibe: "Soft, honest stories that feel close." },
    { key: "CATHARSIS", label: "Catharsis", vibe: "A real release. Emotional honesty, no pretending." },
    { key: "LOCKED_IN", label: "Locked In / Focused", vibe: "Momentum, competence, and clean arcs." },
    { key: "ESCAPIST_WORLD", label: "Escapist / World-Building", vibe: "A different world. A bigger sky." },
    { key: "MIND_BENDING", label: "Mind-Bending", vibe: "Smart, twisty, concept-driven." },
    { key: "ROMANTIC_ENERGY", label: "Romantic Energy", vibe: "Chemistry, connection, intimacy." },
    { key: "NOSTALGIA", label: "Nostalgia / Time Capsule", vibe: "A feeling you remember." },
    { key: "BACKGROUND", label: "Background / Low-Effort", vibe: "Easy watch. Gentle attention." }
];

const DEFAULT_STATE = STATE_DEFS[0];

/* =========================
   3) WORD -> STATE mapping
   ========================= */
const WORD_TO_STATES = {
    // Comfort
    "Cozy": ["COMFORT_MODE"],
    "Comfort watch": ["COMFORT_MODE", "BACKGROUND"],
    "Fireplace": ["COMFORT_MODE"],
    "Warm": ["COMFORT_MODE"],
    "Warm light": ["COMFORT_MODE"],
    "Quiet morning": ["COMFORT_MODE"],
    "Rainy day": ["COMFORT_MODE"],
    "Snowy": ["COMFORT_MODE"],
    "Peaceful": ["COMFORT_MODE"],
    "Calm": ["COMFORT_MODE"],
    "Wanting solitude": ["COMFORT_MODE", "BACKGROUND"],
    "Tired": ["COMFORT_MODE", "BACKGROUND"],
    "Exhausted": ["COMFORT_MODE", "BACKGROUND"],
    "Sleepy": ["COMFORT_MODE", "BACKGROUND"],
    "Burned out": ["COMFORT_MODE", "BACKGROUND"],
    "Heavy": ["COMFORT_MODE"],
    "Soft": ["COMFORT_MODE", "TENDER_EMOTIONAL"],

    // Joy / Play
    "Funny": ["JOY_PLAY"],
    "Comedy": ["JOY_PLAY"],
    "Goofy": ["JOY_PLAY"],
    "Playful": ["JOY_PLAY"],
    "Laughing": ["JOY_PLAY"],
    "Laughter": ["JOY_PLAY"],
    "Joy": ["JOY_PLAY"],
    "Pure joy": ["JOY_PLAY"],
    "Bright": ["JOY_PLAY"],
    "Colorful": ["JOY_PLAY"],
    "Vibing": ["JOY_PLAY"],
    "Chill": ["JOY_PLAY", "BACKGROUND"],
    "Feeling lucky": ["JOY_PLAY"],

    // Tender / Emotional
    "Tender": ["TENDER_EMOTIONAL"],
    "Vulnerable": ["TENDER_EMOTIONAL"],
    "In my feels": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Nostalgic": ["TENDER_EMOTIONAL", "NOSTALGIA"],
    "Missing someone": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Yearning": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Bittersweet": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Melancholy": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Intimate": ["TENDER_EMOTIONAL"],
    "Seen": ["TENDER_EMOTIONAL"],
    "Loved": ["TENDER_EMOTIONAL", "ROMANTIC_ENERGY"],

    // Catharsis
    "Heartbroken": ["CATHARSIS", "ROMANTIC_ENERGY"],
    "Tragedy": ["CATHARSIS"],
    "Sad ending": ["CATHARSIS"],
    "Bittersweet ending": ["CATHARSIS", "TENDER_EMOTIONAL"],
    "Lonely": ["CATHARSIS", "TENDER_EMOTIONAL"],
    "Overwhelmed": ["CATHARSIS", "COMFORT_MODE"],
    "On edge": ["CATHARSIS"],

    // Locked in / Focused
    "Focused": ["LOCKED_IN"],
    "Sharp": ["LOCKED_IN"],
    "Locked in": ["LOCKED_IN"],
    "Motivated": ["LOCKED_IN"],
    "Disciplined": ["LOCKED_IN"],
    "Determined": ["LOCKED_IN"],
    "Strong": ["LOCKED_IN"],
    "Athletic": ["LOCKED_IN"],
    "Powerful": ["LOCKED_IN"],
    "Heroic": ["LOCKED_IN", "ESCAPIST_WORLD"],
    "Adrenaline": ["LOCKED_IN", "JOY_PLAY"],

    // Escapist / World-building
    "Fantasy": ["ESCAPIST_WORLD"],
    "Sci-fi": ["ESCAPIST_WORLD", "MIND_BENDING"],
    "Adventure": ["ESCAPIST_WORLD", "JOY_PLAY"],
    "Epic": ["ESCAPIST_WORLD"],
    "Grand": ["ESCAPIST_WORLD"],
    "Dreamy": ["ESCAPIST_WORLD", "TENDER_EMOTIONAL"],
    "Cinematic": ["ESCAPIST_WORLD"],
    "Futuristic": ["ESCAPIST_WORLD"],
    "Medieval": ["ESCAPIST_WORLD"],
    "Ancient": ["ESCAPIST_WORLD"],
    "Another era": ["ESCAPIST_WORLD", "NOSTALGIA"],
    "Dreamer": ["ESCAPIST_WORLD"],

    // Mind-bending
    "Mind-bending": ["MIND_BENDING"],
    "Mystery": ["MIND_BENDING"],
    "Curious": ["MIND_BENDING"],
    "Overthinking": ["MIND_BENDING"],
    "Stuck in my head": ["MIND_BENDING", "CATHARSIS"],

    // Romantic
    "Romance": ["ROMANTIC_ENERGY"],
    "Love story": ["ROMANTIC_ENERGY"],
    "Romantic": ["ROMANTIC_ENERGY"],
    "Romantic at heart": ["ROMANTIC_ENERGY"],
    "In love": ["ROMANTIC_ENERGY"],
    "Flirty": ["ROMANTIC_ENERGY", "JOY_PLAY"],
    "Wanting company": ["ROMANTIC_ENERGY", "TENDER_EMOTIONAL"],

    // Nostalgia / time capsule
    "80s": ["NOSTALGIA"],
    "90s": ["NOSTALGIA"],
    "Early 2000s": ["NOSTALGIA"],
    "Retro": ["NOSTALGIA"],
    "Vintage": ["NOSTALGIA"],
    "Old-school": ["NOSTALGIA"],
    "My childhood": ["NOSTALGIA"],
    "Timeless": ["NOSTALGIA"],

    // Background / low-effort
    "Zoned out": ["BACKGROUND"],
    "Bored": ["BACKGROUND"],
    "Lazy": ["BACKGROUND"],
    "Background character": ["BACKGROUND"],
    "Slow": ["BACKGROUND", "COMFORT_MODE"]
};

/* =========================
   4) TMDb recipes (modern bias)
   ========================= */
const TMDB_IMG = "https://image.tmdb.org/t/p/w342";

const STATE_RECIPES = {
    COMFORT_MODE: {
        movie: { with_genres: "35,18,10749,10751", without_genres: "27", sort_by: "popularity.desc", yearMin: 2000, voteCountMin: 150 },
        tv: { with_genres: "35,18,10751", without_genres: "27", sort_by: "popularity.desc", yearMin: 2005, voteCountMin: 100 }
    },
    JOY_PLAY: {
        movie: { with_genres: "35,12", without_genres: "27", sort_by: "popularity.desc", yearMin: 2014, voteCountMin: 120 },
        tv: { with_genres: "35", without_genres: "27", sort_by: "popularity.desc", yearMin: 2014, voteCountMin: 80 }
    },
    TENDER_EMOTIONAL: {
        movie: { with_genres: "18,10749", without_genres: "27,28", sort_by: "vote_average.desc", yearMin: 2012, voteCountMin: 120 },
        tv: { with_genres: "18", without_genres: "27,28", sort_by: "vote_average.desc", yearMin: 2012, voteCountMin: 80 }
    },
    CATHARSIS: {
        movie: { with_genres: "18", without_genres: "35,10751", sort_by: "vote_average.desc", yearMin: 2008, voteCountMin: 80 },
        tv: { with_genres: "18", without_genres: "35,10751", sort_by: "vote_average.desc", yearMin: 2008, voteCountMin: 60 }
    },
    LOCKED_IN: {
        movie: { with_genres: "18,53,28", without_genres: "27", sort_by: "popularity.desc", yearMin: 2014, voteCountMin: 150 },
        tv: { with_genres: "18,80", without_genres: "27", sort_by: "popularity.desc", yearMin: 2014, voteCountMin: 80 }
    },
    ESCAPIST_WORLD: {
        movie: { with_genres: "12,14,878", without_genres: "27", sort_by: "popularity.desc", yearMin: 2012, voteCountMin: 120 },
        tv: { with_genres: "10765,10759,18", without_genres: "27", sort_by: "popularity.desc", yearMin: 2012, voteCountMin: 70 }
    },
    MIND_BENDING: {
        movie: { with_genres: "53,9648,878", without_genres: "27", sort_by: "vote_average.desc", yearMin: 2010, voteCountMin: 90 },
        tv: { with_genres: "9648,18", without_genres: "27", sort_by: "vote_average.desc", yearMin: 2010, voteCountMin: 60 }
    },
    ROMANTIC_ENERGY: {
        movie: { with_genres: "10749,35,18", without_genres: "27,53", sort_by: "popularity.desc", yearMin: 2012, voteCountMin: 120 },
        tv: { with_genres: "18,10749", without_genres: "27,53", sort_by: "popularity.desc", yearMin: 2012, voteCountMin: 70 }
    },
    NOSTALGIA: {
        movie: { with_genres: "35,18,12", without_genres: "27", sort_by: "popularity.desc", yearMin: 1980, voteCountMin: 200 },
        tv: { with_genres: "35,18,10751", without_genres: "27", sort_by: "popularity.desc", yearMin: 1980, voteCountMin: 120 }
    },
    BACKGROUND: {
        tv: { with_genres: "35,18", without_genres: "27,53", sort_by: "popularity.desc", yearMin: 2000, voteCountMin: 80 },
        movie: { with_genres: "35,18", without_genres: "27,53", sort_by: "popularity.desc", yearMin: 2000, voteCountMin: 120 }
    }
};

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

function yearFromDate(dateStr) {
    if (!dateStr || typeof dateStr !== "string") return "";
    return dateStr.slice(0, 4);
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

async function tmdbDiscover({ type, recipe }) {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    if (!apiKey) throw new Error("Missing VITE_TMDB_API_KEY");

    const params = new URLSearchParams({
        api_key: apiKey,
        language: "en-US",
        include_adult: "false",
        include_video: "false",
        sort_by: recipe.sort_by,
        with_genres: recipe.with_genres,
        ...(recipe.without_genres ? { without_genres: recipe.without_genres } : {}),
        "vote_count.gte": String(recipe.voteCountMin ?? 120)
    });

    const yearMin = recipe.yearMin ?? 2014;
    const yearMax = 2026;

    if (type === "movie") {
        params.set("primary_release_date.gte", `${yearMin}-01-01`);
        params.set("primary_release_date.lte", `${yearMax}-12-31`);
    } else {
        params.set("first_air_date.gte", `${yearMin}-01-01`);
        params.set("first_air_date.lte", `${yearMax}-12-31`);
    }

    const url = `https://api.themoviedb.org/3/discover/${type}?${params.toString()}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDb error: ${res.status}`);
    const data = await res.json();
    return Array.isArray(data?.results) ? data.results : [];
}

function normalizeMovie(m) {
    return {
        id: m.id,
        kind: "movie",
        title: m.title,
        year: yearFromDate(m.release_date),
        posterUrl: m.poster_path ? `${TMDB_IMG}${m.poster_path}` : null
    };
}

function normalizeShow(s) {
    return {
        id: s.id,
        kind: "tv",
        title: s.name,
        year: yearFromDate(s.first_air_date),
        posterUrl: s.poster_path ? `${TMDB_IMG}${s.poster_path}` : null
    };
}

async function tmdbGetDetails(kind, id) {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    if (!apiKey) throw new Error("Missing VITE_TMDB_API_KEY");

    const params = new URLSearchParams({ api_key: apiKey, language: "en-US" });
    const url = `https://api.themoviedb.org/3/${kind === "movie" ? "movie" : "tv"}/${id}?${params.toString()}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Details failed");
    const d = await res.json();

    const title = kind === "movie" ? d.title : d.name;
    const date = kind === "movie" ? d.release_date : d.first_air_date;

    const runtime =
        kind === "movie"
            ? (typeof d.runtime === "number" ? `${d.runtime} min` : "")
            : (typeof d.number_of_seasons === "number"
                ? `${d.number_of_seasons} season${d.number_of_seasons === 1 ? "" : "s"}`
                : "");

    const genres = Array.isArray(d.genres) ? d.genres.map((g) => g.name).slice(0, 3) : [];
    const rating = typeof d.vote_average === "number" ? d.vote_average.toFixed(1) : "";

    return {
        kind,
        id,
        title,
        year: yearFromDate(date),
        posterUrl: d.poster_path ? `${TMDB_IMG}${d.poster_path}` : null,
        overview: d.overview || "",
        genres,
        runtime,
        rating
    };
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