import React, { useEffect, useRef, useState } from "react";
import { getAiRecommendations } from "../services/talesApi";
import { tmdbSearch } from "../services/tmdb";
import { searchBooks } from "../services/books";
import { searchMusic } from "../services/music";
import { getChatHistory, postChatMessage } from "../services/chatApi";

const MUSIC_KINDS = ["track", "artist", "album"];

async function resolveRecommendation(rec) {
  try {
    if (rec.domain === "movie" || rec.domain === "tv") {
      const raw = await tmdbSearch(rec.title);
      if (!raw.length) return null;
      return { ...raw[0], reason: rec.reason };
    }

    if (rec.domain === "book") {
      const raw = await searchBooks(rec.title);
      if (!raw.length) return null;
      return { ...raw[0], reason: rec.reason };
    }

    if (rec.domain === "music") {
      const raw = await searchMusic(rec.title, "track");
      if (!raw.length) return null;
      return { ...raw[0], reason: rec.reason };
    }
  } catch (error) {
    console.error(error);
  }
  return null;
}

function ResultCard({ item, onOpenDetails }) {
  const subtitle =
    item.kind === "movie" || item.kind === "tv"
      ? [item.year, item.type].filter(Boolean).join(" • ")
      : item.kind === "book"
        ? item.authors?.join(", ")
        : item.artists?.join(", ");

  return (
    <button
      className="result-card"
      type="button"
      onClick={() => onOpenDetails(item)}
    >
      {item.image ? (
        <img src={item.image} alt={item.title} />
      ) : (
        <div className="result-fallback">{item.title?.[0]}</div>
      )}

      <div>
        <strong>{item.title}</strong>
        {subtitle ? <span>{subtitle}</span> : null}
        {item.reason ? <p>{item.reason}</p> : null}
      </div>
    </button>
  );
}

function AssistantMessage({ message, onOpenDetails }) {
  const recs = message.recommendations || [];
  const movies = recs.filter((r) => r.kind === "movie" || r.kind === "tv");
  const books = recs.filter((r) => r.kind === "book");
  const music = recs.filter((r) => MUSIC_KINDS.includes(r.kind));

  return (
    <div className="chat-message chat-message--assistant">
      <p>{message.content}</p>

      {recs.length ? (
        <div className="chat-results">
          {movies.length ? (
            <section className="result-section">
              <h2>Movies &amp; Shows</h2>
              <div className="result-row">
                {movies.map((item) => (
                  <ResultCard key={`${item.kind}-${item.id}`} item={item} onOpenDetails={onOpenDetails} />
                ))}
              </div>
            </section>
          ) : null}

          {books.length ? (
            <section className="result-section">
              <h2>Books</h2>
              <div className="result-row">
                {books.map((item) => (
                  <ResultCard key={`${item.kind}-${item.id}`} item={item} onOpenDetails={onOpenDetails} />
                ))}
              </div>
            </section>
          ) : null}

          {music.length ? (
            <section className="result-section">
              <h2>Music</h2>
              <div className="result-row">
                {music.map((item) => (
                  <ResultCard key={`${item.kind}-${item.id}`} item={item} onOpenDetails={onOpenDetails} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function LandingPage({ onOpenDetails }) {
  const [messages, setMessages] = useState([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    async function loadHistory() {
      try {
        const history = await getChatHistory();
        setMessages(history);
      } catch (error) {
        console.error(error);
      } finally {
        setHistoryLoaded(true);
      }
    }

    loadHistory();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed || loading) return;

    setPrompt("");
    setMessages((prev) => [...prev, { id: `local-${prev.length}-u`, role: "user", content: trimmed }]);
    setLoading(true);
    postChatMessage({ role: "user", content: trimmed }).catch(console.error);

    try {
      const data = await getAiRecommendations({ prompt: trimmed });
      const resolved = (await Promise.all(data.recommendations.map(resolveRecommendation))).filter(Boolean);

      setMessages((prev) => [
        ...prev,
        { id: `local-${prev.length}-a`, role: "assistant", content: data.summary, recommendations: resolved },
      ]);
      postChatMessage({ role: "assistant", content: data.summary, recommendations: resolved }).catch(console.error);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { id: `local-${prev.length}-e`, role: "assistant", content: "Something went wrong finding recommendations — try again?" },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  return (
    <div className="chat-page">
      <div className="chat-messages">
        {historyLoaded && messages.length === 0 && !loading ? (
          <div className="chat-empty">
            <h1>What kind of tale are you looking for?</h1>
            <p>Describe your mood — movies, shows, books, or music.</p>
          </div>
        ) : null}

        {messages.map((message) =>
          message.role === "user" ? (
            <div className="chat-message chat-message--user" key={message.id}>
              <p>{message.content}</p>
            </div>
          ) : (
            <AssistantMessage key={message.id} message={message} onOpenDetails={onOpenDetails} />
          )
        )}

        {loading ? (
          <div className="chat-message chat-message--assistant chat-message--thinking">
            <p>Thinking...</p>
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>

      <form className="chat-input-bar" onSubmit={handleSubmit}>
        <textarea
          className="ai-textarea"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Example: cozy rainy day, something to read and a movie..."
        />

        <button className="recommend-btn" type="submit" disabled={loading}>
          {loading ? "Thinking..." : "Find something"}
        </button>
      </form>
    </div>
  );
}
