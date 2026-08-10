const API_BASE = "http://localhost:8000";

export async function getChatHistory() {
    const res = await fetch(`${API_BASE}/chat`);
    return res.json();
}

export async function postChatMessage({ role, content, recommendations = null }) {
    const res = await fetch(`${API_BASE}/chat/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, content, recommendations }),
    });
    return res.json();
}
