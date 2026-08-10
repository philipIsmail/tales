import React from "react";
import SearchBar from "./SearchBar";

export default function TopBar({ onNavigate, onSearchSelect }) {
    return (
        <header className="top-bar">
            <button className="brand-link top-bar-brand" onClick={() => onNavigate("landing")} type="button">
                ✦ Tales
            </button>

            <SearchBar onSelect={onSearchSelect} />

            <button className="profile-avatar-btn" onClick={() => onNavigate("profile")} type="button">
                P
            </button>
        </header>
    );
}
