import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import MediaRow from "./components/MediaRow";
import RightRail from "./components/RightRail";
import DetailModal from "./components/DetailModal";
import {
    tmdbTrending,
    normalizeTrending,
    tmdbGetDetails,
} from "./services/tmdb";
import SearchBar from "./components/SearchBar";
import AiMoodPanel from "./components/AiMoodPanel";
import WatchlistPage from "./components/WatchlistPage";

export default function App() {
    const [trendingItems, setTrendingItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [detailOpen, setDetailOpen] = useState(false);
    const [activePage, setActivePage] = useState("home");

    useEffect(() => {
        async function loadTrending() {
            try {
                const raw = await tmdbTrending("all");

                const normalized = raw
                    .filter((item) => item.media_type === "movie" || item.media_type === "tv")
                    .filter((item) => item.poster_path)
                    .map(normalizeTrending)
                    .slice(0, 15);

                setTrendingItems(normalized);
            } catch (error) {
                console.error(error);
            }
        }

        loadTrending();
    }, []);

    async function openDetails(item) {
        setSelectedItem(item);
        setDetailOpen(true);

        try {
            const fullDetails = await tmdbGetDetails(item.kind, item.id);
            setSelectedItem(fullDetails);
        } catch (error) {
            console.error(error);
        }
    }

    function closeDetails() {
        setDetailOpen(false);
        setSelectedItem(null);
    }

    const continueWatching = trendingItems.slice(0, 8).map((item, index) => ({
        ...item,
        progress: [65, 42, 78, 36, 60, 25, 50, 33][index] || 40,
    }));

    const topPicks = trendingItems.slice(8, 15);

    const trendingTitles = trendingItems.slice(0, 5).map((item) => item.title);

    const becauseYouLiked = trendingItems.slice(5, 8).map((item) => ({
        ...item,
        match: item.match || 90,
    }));

    return (
        <div className="app-shell">
            <Sidebar activePage={activePage} setActivePage={setActivePage} />

            <main className="main-shell">
                <div className="top-nav">
                    <SearchBar onSelect={openDetails} />

                    <div className="profile-pill">
                        <div className="profile-avatar">P</div>
                        <span>Philip</span>
                    </div>
                </div>

                <section className="dashboard-panel">
                    
                    {activePage === "home" ? (
                        <>
                            <AiMoodPanel onOpenDetails={openDetails} />

                            <div className="content-grid">
                                <div className="left-content">
                                    <MediaRow
                                        title="Trending Today"
                                        items={continueWatching}
                                        onCardClick={openDetails}
                                    />

                                    <MediaRow
                                        title="Top Picks For You"
                                        items={topPicks}
                                        tabs
                                        onCardClick={openDetails}
                                    />
                                </div>

                                <RightRail
                                    trending={trendingTitles}
                                    becauseYouLiked={becauseYouLiked}
                                />
                            </div>
                        </>
                    ) : (
                        <WatchlistPage onOpenDetails={openDetails} />
                    )}
                </section>
            </main>

            <DetailModal
                item={selectedItem}
                open={detailOpen}
                onClose={closeDetails}
            />
        </div>
    );
}
