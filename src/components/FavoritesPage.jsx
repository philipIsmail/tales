import React from "react";
import LibraryList from "./LibraryList";
import { getFavorites, removeFavorite } from "../services/libraryApi";

export default function FavoritesPage({ onOpenDetails }) {
    return (
        <LibraryList
            heading="Favorites"
            description="Things you loved."
            fetchItems={getFavorites}
            removeItem={removeFavorite}
            onOpenDetails={onOpenDetails}
        />
    );
}
