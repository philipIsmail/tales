import React from "react";

export default function Sidebar({ activePage, setActivePage }) {
    return (
        <aside className="sidebar">
            <div className="brand">✦ Tales</div>

            <nav className="nav-section">
                <button
                    className={`nav-item ${activePage === "home" ? "active" : ""}`}
                    onClick={() => setActivePage("home")}
                >
                    ⌂ Home
                </button>
            </nav>

            <div className="nav-title">Discover</div>
            <nav className="nav-section">
                <a className="nav-item">🎬 Movies</a>
                <a className="nav-item">📺 Shows</a>
                <a className="nav-item">📚 Books</a>
                <a className="nav-item">👤 People</a>
                <a className="nav-item">🗂 Collections</a>
            </nav>

            <div className="nav-title">My Library</div>
            <nav className="nav-section">
                <button
                    className={`nav-item ${activePage === "watchlist" ? "active" : ""}`}
                    onClick={() => setActivePage("watchlist")}
                >
                    🔖 Watchlist
                </button>
                <a className="nav-item">📖 Reading List</a>
                <a className="nav-item">♡ Favorites</a>
                <a className="nav-item">↺ History</a>
            </nav>

            <div className="sidebar-bottom">
                <a className="nav-item">🌙 Dark Mode</a>
                <a className="nav-item">ⓘ Help & About</a>
            </div>
        </aside>
    );
}