import React, { useState } from "react";
import TopBar from "./components/TopBar";
import BottomNav from "./components/BottomNav";
import DetailModal from "./components/DetailModal";
import LandingPage from "./components/LandingPage";
import SavedPage from "./components/SavedPage";
import FavoritesPage from "./components/FavoritesPage";
import ProfilePage from "./components/ProfilePage";
import { tmdbGetDetails } from "./services/tmdb";
import { getBookDetails } from "./services/books";
import { getTrackDetails, getArtistDetails, getAlbumDetails } from "./services/music";

export default function App() {
    const [selectedItem, setSelectedItem] = useState(null);
    const [detailOpen, setDetailOpen] = useState(false);
    const [view, setView] = useState("landing");

    async function openDetails(item) {
        setSelectedItem(item);
        setDetailOpen(true);

        try {
            let fullDetails = null;

            if (item.kind === "movie" || item.kind === "tv") {
                fullDetails = await tmdbGetDetails(item.kind, item.id);
            } else if (item.kind === "book") {
                fullDetails = await getBookDetails(item.id);
            } else if (item.kind === "track") {
                fullDetails = await getTrackDetails(item.id);
            } else if (item.kind === "artist") {
                fullDetails = await getArtistDetails(item.id);
            } else if (item.kind === "album") {
                fullDetails = await getAlbumDetails(item.id);
            }

            if (fullDetails) {
                setSelectedItem({ ...fullDetails, reason: item.reason });
            }
        } catch (error) {
            console.error(error);
        }
    }

    function closeDetails() {
        setDetailOpen(false);
        setSelectedItem(null);
    }

    return (
        <div className={`app-shell ${view === "landing" ? "app-shell--chat" : ""}`}>
            <TopBar onNavigate={setView} onSearchSelect={openDetails} />

            <main className="main-content">
                {view === "landing" ? <LandingPage onOpenDetails={openDetails} /> : null}
                {view === "saved" ? <SavedPage onOpenDetails={openDetails} /> : null}
                {view === "favorites" ? <FavoritesPage onOpenDetails={openDetails} /> : null}
                {view === "profile" ? <ProfilePage /> : null}
            </main>

            <BottomNav view={view} onNavigate={setView} />

            <DetailModal
                item={selectedItem}
                open={detailOpen}
                onClose={closeDetails}
            />
        </div>
    );
}
