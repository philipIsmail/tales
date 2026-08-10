import React, { useEffect, useState } from "react";
import { getSaved, getFavorites } from "../services/libraryApi";

export default function ProfilePage() {
    const [savedCount, setSavedCount] = useState(0);
    const [favoritesCount, setFavoritesCount] = useState(0);

    useEffect(() => {
        async function loadCounts() {
            const [saved, favorites] = await Promise.all([getSaved(), getFavorites()]);
            setSavedCount(saved.length);
            setFavoritesCount(favorites.length);
        }

        loadCounts();
    }, []);

    return (
        <section className="profile-page">
            <div className="profile-avatar-large">P</div>
            <h1>Philip</h1>

            <div className="profile-stats">
                <div>
                    <strong>{savedCount}</strong>
                    <span>Saved</span>
                </div>
                <div>
                    <strong>{favoritesCount}</strong>
                    <span>Favorites</span>
                </div>
            </div>
        </section>
    );
}
