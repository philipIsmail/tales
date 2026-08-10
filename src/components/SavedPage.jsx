import React from "react";
import LibraryList from "./LibraryList";
import { getSaved, removeSaved } from "../services/libraryApi";

export default function SavedPage({ onOpenDetails }) {
    return (
        <LibraryList
            heading="Saved"
            description="Things you want to check out later."
            fetchItems={getSaved}
            removeItem={removeSaved}
            onOpenDetails={onOpenDetails}
        />
    );
}
