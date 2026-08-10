const KIND_LABELS = {
    movie: "Movie",
    tv: "TV Show",
    book: "Book",
    track: "Song",
    artist: "Artist",
    album: "Album",
};

export function labelForKind(kind) {
    return KIND_LABELS[kind] || kind;
}
