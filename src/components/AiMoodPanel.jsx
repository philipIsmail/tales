import React, { useState } from "react";
import { getAiRecommendations } from "../services/talesApi";
import { tmdbSearch, normalizeSearchResult } from "../services/tmdb";

const VIBES = [
  { label: "Cozy", icon: "🛋️" },
  { label: "Thoughtful", icon: "💭" },
  { label: "Adventurous", icon: "🏔️" },
  { label: "Emotional", icon: "💖" },
  { label: "Funny", icon: "😀" },
  { label: "Dark", icon: "🌙" },
  { label: "Mind-bending", icon: "🌀" },
  { label: "Romantic", icon: "🌹" },
];

export default function AiMoodPanel({ onOpenDetails }) {
  const [prompt, setPrompt] = useState("");
  const [selectedVibes, setSelectedVibes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [aiMediaItems, setAiMediaItems] = useState([]);

  function toggleVibe(vibe) {
    setSelectedVibes((prev) =>
      prev.includes(vibe)
        ? prev.filter((item) => item !== vibe)
        : [...prev, vibe]
    );
  }

  async function handleRecommend() {
    setLoading(true);

    try {
      const data = await getAiRecommendations({
        prompt,
        vibes: selectedVibes,
      });

      setAiResult(data);

      const mediaResults = await Promise.all(
        data.recommendations.map(async (rec) => {
          const raw = await tmdbSearch(rec.title);

          const match = raw.find(
            (item) =>
              (item.media_type === "movie" || item.media_type === "tv") &&
              item.poster_path
          );

          if (!match) return null;

          const normalized = normalizeSearchResult(match);

          return {
            ...normalized,
            reason: rec.reason,
            match: 95,
          };
        })
      );

      setAiMediaItems(mediaResults.filter(Boolean));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="ai-mood-panel">
      <div className="ai-label">✦ Tales AI</div>

      <h1>What kind of tale are you looking for?</h1>

      <p>Describe your mood, your night, or tap a few vibes.</p>

      <textarea
        className="ai-textarea"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Example: I want something emotional but hopeful, like Interstellar without being too heavy..."
      />

      <div className="vibe-heading">Can’t put it into words? Tap your vibe</div>

      <div className="vibe-bubble-grid">
        {VIBES.map((vibe) => (
          <button
            key={vibe.label}
            className={`vibe-bubble ${selectedVibes.includes(vibe.label) ? "selected" : ""
              }`}
            onClick={() => toggleVibe(vibe.label)}
            type="button"
          >
            <span>{vibe.icon}</span>
            {vibe.label}
          </button>
        ))}
      </div>

      <div className="ai-divider" />
      {aiResult ? (
        <div className="ai-results">
          <p className="ai-summary">{aiResult.summary}</p>

          <div className="ai-media-row">
            {aiMediaItems.map((item) => (
              <button
                key={`${item.kind}-${item.id}`}
                className="ai-media-card"
                onClick={() => onOpenDetails(item)}
                type="button"
              >
                <img src={item.image} alt={item.title} />

                <div>
                  <strong>{item.title}</strong>
                  <span>
                    {item.year} • {item.type}
                  </span>
                  <p>{item.reason}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <button className="recommend-btn" type="button" onClick={handleRecommend}>
        {loading ? "Thinking..." : "✨ Recommend Something"}
      </button>
    </section>
  );
}