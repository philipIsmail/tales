import React from "react";

const TABS = [
    { key: "saved", label: "Saved", icon: "🔖" },
    { key: "landing", label: "Home", icon: "✦" },
    { key: "favorites", label: "Favorites", icon: "♡" },
];

export default function BottomNav({ view, onNavigate }) {
    return (
        <nav className="bottom-nav">
            {TABS.map((tab) => (
                <button
                    key={tab.key}
                    type="button"
                    className={`bottom-nav-tab ${tab.key === "landing" ? "bottom-nav-tab--center" : ""} ${view === tab.key ? "active" : ""}`}
                    onClick={() => onNavigate(tab.key)}
                >
                    <span className="bottom-nav-icon">{tab.icon}</span>
                    <span>{tab.label}</span>
                </button>
            ))}
        </nav>
    );
}
