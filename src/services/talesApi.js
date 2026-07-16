export async function getAiRecommendations({ prompt, vibes }) {
    const res = await fetch("http://localhost:8000/recommend", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            prompt,
            vibes,
        }),
    });

    if (!res.ok) {
        throw new Error("Failed to get AI recommendations");
    }

    return res.json();
}