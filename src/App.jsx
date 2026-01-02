import React from "react";
import BubbleGrid from "./BubbleGrid";

export default function App() {
    return (
        <div className="app">
            <h1 className="title">Tales</h1>
            <p className="subtitle">
                Pick what resonates. We’ll handle the rest.
            </p>

            <BubbleGrid />
        </div>
    );
}
