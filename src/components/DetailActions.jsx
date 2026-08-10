import React from "react";

export default function DetailActions({ onSave, onFavorite }) {
    return (
        <div className="detail-actions">
            <button onClick={onSave}>+ Save</button>
            <button onClick={onFavorite}>♡ Favorite</button>
        </div>
    );
}
