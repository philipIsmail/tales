import React, { useEffect, useState } from "react";
import { labelForKind } from "../utils/media";

export default function LibraryList({ heading, description, fetchItems, removeItem, onOpenDetails }) {
    const [items, setItems] = useState([]);

    async function load() {
        const data = await fetchItems();
        setItems(data);
    }

    useEffect(() => {
        load();
    }, []);

    async function handleRemove(id) {
        await removeItem(id);
        load();
    }

    return (
        <section className="library-page">
            <div className="page-header">
                <h1>{heading}</h1>
                <p>{description}</p>
            </div>

            <div className="library-grid">
                {items.map((item) => (
                    <article className="library-card" key={item.id}>
                        <img src={item.poster} alt={item.title} />

                        <div>
                            <h3>{item.title}</h3>
                            <p>{labelForKind(item.media_type)}</p>

                            <div className="library-actions">
                                <button onClick={() => onOpenDetails({
                                    id: item.media_id,
                                    kind: item.media_type,
                                    title: item.title,
                                    image: item.poster,
                                })}>
                                    View
                                </button>

                                <button onClick={() => handleRemove(item.id)}>
                                    Remove
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
