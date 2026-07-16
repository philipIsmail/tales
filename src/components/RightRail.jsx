import React from "react";

export default function RightRail({ trending, becauseYouLiked }) {
    return (
        <aside className="right-rail">
            <section>
                <div className="section-header">
                    <h2>Trending Now</h2>
                    <span>›</span>
                </div>

                <div className="rank-list">
                    {trending.map((title, index) => (
                        <div className="rank-item" key={title}>
                            <span>{index + 1}</span>
                            <div className="tiny-poster">{title[0]}</div>
                            <p>{title}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="because-section">
                <div className="section-header">
                    <h2>Because You Liked Dune</h2>
                    <span>›</span>
                </div>

                <div className="mini-list">
                    {becauseYouLiked.map((item) => (
                        <div className="mini-item" key={item.title}>
                            <div className="tiny-poster">{item.title[0]}</div>
                            <div>
                                <p>{item.title}</p>
                                <span>{item.type}</span>
                            </div>
                            <strong>{item.match}%</strong>
                        </div>
                    ))}
                </div>
            </section>
        </aside>
    );
}