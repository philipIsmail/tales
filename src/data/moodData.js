/* =========================
   1) WORDS
   ========================= */
export const WORDS = [
    // Emotion / Mood
    "Funny", "Playful", "Goofy", "Laughing", "Laughter", "Joy", "Pure joy", "Content", "Satisfied", "Peaceful",
    "Hopeful", "Melancholy", "Bittersweet", "Lonely", "Loved", "In love", "Heartbroken", "Yearning", "Nostalgic",
    "Warm", "Cold", "Detached", "Overwhelmed", "Anxious", "Calm", "Restless", "On edge", "Tender", "Vulnerable",
    "Empowered", "Confident", "Small", "Invisible", "Seen",

    // Energy / Body
    "Tired", "Exhausted", "Sleepy", "Wired", "Buzzing", "Rested", "Heavy", "Light", "Strong", "Athletic", "Powerful",
    "Loose", "Stiff", "Grounded", "Floating", "Adrenaline", "Slow", "Fast", "Lazy", "Motivated",

    // Mental State
    "Focused", "Scattered", "Foggy", "Sharp", "Overthinking", "Clear-headed", "Daydreaming", "Zoned out",
    "Locked in", "Distracted", "Curious", "Inspired", "Bored", "Burned out", "Fresh",

    // Social / Human
    "Loved by friends", "Missing someone", "Wanting company", "Wanting solitude", "Romantic", "Flirty", "Awkward",
    "Socially confident", "Shy", "Misunderstood", "Connected", "Drained by people", "Energized by people",

    // Aesthetic / Vibe
    "Cozy", "Soft", "Dark", "Bright", "Colorful", "Muted", "Dreamy", "Cinematic", "Minimal", "Chaotic", "Elegant",
    "Messy", "Clean", "Intimate", "Grand", "Epic",

    // Time / Era / Nostalgia
    "80s", "90s", "Early 2000s", "Retro", "Vintage", "Old-school", "Modern", "Futuristic", "Timeless", "Medieval",
    "Ancient", "My childhood", "Another era",

    // Genre / Story Cravings
    "Comedy", "Romance", "Love story", "Action", "Adventure", "Fantasy", "Sci-fi", "Mystery", "Drama", "Tragedy",
    "Happy ending", "Sad ending", "Hopeful ending", "Bittersweet ending", "Mind-bending", "Comfort watch",
    "Escapist", "Real",

    // Sensory / Scene
    "Warm light", "Cold rain", "Nighttime", "Golden hour", "Fireplace", "Rainy day", "Snowy", "Summer night",
    "City lights", "Quiet morning", "Loud music",

    // Identity / Power / Fantasy
    "Heroic", "Fearless", "Reckless", "Free", "Wild", "Disciplined", "Determined", "Creative", "Artistic",
    "Romantic at heart", "Dreamer", "Explorer",

    // Random but Relatable
    "Chill", "Vibing", "In my feels", "Main character", "Background character", "Comfort zone",
    "Out of my comfort zone", "Living for the moment", "Stuck in my head", "Feeling lucky", "Feeling behind"
];

/* =========================
   2) STATES
   ========================= */
export const STATE_DEFS = [
    { key: "COMFORT_MODE", label: "Comfort Mode", vibe: "Safety, warmth, and something that holds you." },
    { key: "JOY_PLAY", label: "Joy / Play", vibe: "Lightness and laughter. Keep it bright." },
    { key: "TENDER_EMOTIONAL", label: "Tender / Emotional", vibe: "Soft, honest stories that feel close." },
    { key: "CATHARSIS", label: "Catharsis", vibe: "A real release. Emotional honesty, no pretending." },
    { key: "LOCKED_IN", label: "Locked In / Focused", vibe: "Momentum, competence, and clean arcs." },
    { key: "ESCAPIST_WORLD", label: "Escapist / World-Building", vibe: "A different world. A bigger sky." },
    { key: "MIND_BENDING", label: "Mind-Bending", vibe: "Smart, twisty, concept-driven." },
    { key: "ROMANTIC_ENERGY", label: "Romantic Energy", vibe: "Chemistry, connection, intimacy." },
    { key: "NOSTALGIA", label: "Nostalgia / Time Capsule", vibe: "A feeling you remember." },
    { key: "BACKGROUND", label: "Background / Low-Effort", vibe: "Easy watch. Gentle attention." }
];

export const DEFAULT_STATE = STATE_DEFS[0];

/* =========================
   3) WORD -> STATE mapping
   ========================= */
export const WORD_TO_STATES = {
    // Comfort
    "Cozy": ["COMFORT_MODE"],
    "Comfort watch": ["COMFORT_MODE", "BACKGROUND"],
    "Fireplace": ["COMFORT_MODE"],
    "Warm": ["COMFORT_MODE"],
    "Warm light": ["COMFORT_MODE"],
    "Quiet morning": ["COMFORT_MODE"],
    "Rainy day": ["COMFORT_MODE"],
    "Snowy": ["COMFORT_MODE"],
    "Peaceful": ["COMFORT_MODE"],
    "Calm": ["COMFORT_MODE"],
    "Wanting solitude": ["COMFORT_MODE", "BACKGROUND"],
    "Tired": ["COMFORT_MODE", "BACKGROUND"],
    "Exhausted": ["COMFORT_MODE", "BACKGROUND"],
    "Sleepy": ["COMFORT_MODE", "BACKGROUND"],
    "Burned out": ["COMFORT_MODE", "BACKGROUND"],
    "Heavy": ["COMFORT_MODE"],
    "Soft": ["COMFORT_MODE", "TENDER_EMOTIONAL"],

    // Joy / Play
    "Funny": ["JOY_PLAY"],
    "Comedy": ["JOY_PLAY"],
    "Goofy": ["JOY_PLAY"],
    "Playful": ["JOY_PLAY"],
    "Laughing": ["JOY_PLAY"],
    "Laughter": ["JOY_PLAY"],
    "Joy": ["JOY_PLAY"],
    "Pure joy": ["JOY_PLAY"],
    "Bright": ["JOY_PLAY"],
    "Colorful": ["JOY_PLAY"],
    "Vibing": ["JOY_PLAY"],
    "Chill": ["JOY_PLAY", "BACKGROUND"],
    "Feeling lucky": ["JOY_PLAY"],

    // Tender / Emotional
    "Tender": ["TENDER_EMOTIONAL"],
    "Vulnerable": ["TENDER_EMOTIONAL"],
    "In my feels": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Nostalgic": ["TENDER_EMOTIONAL", "NOSTALGIA"],
    "Missing someone": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Yearning": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Bittersweet": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Melancholy": ["TENDER_EMOTIONAL", "CATHARSIS"],
    "Intimate": ["TENDER_EMOTIONAL"],
    "Seen": ["TENDER_EMOTIONAL"],
    "Loved": ["TENDER_EMOTIONAL", "ROMANTIC_ENERGY"],

    // Catharsis
    "Heartbroken": ["CATHARSIS", "ROMANTIC_ENERGY"],
    "Tragedy": ["CATHARSIS"],
    "Sad ending": ["CATHARSIS"],
    "Bittersweet ending": ["CATHARSIS", "TENDER_EMOTIONAL"],
    "Lonely": ["CATHARSIS", "TENDER_EMOTIONAL"],
    "Overwhelmed": ["CATHARSIS", "COMFORT_MODE"],
    "On edge": ["CATHARSIS"],

    // Locked in / Focused
    "Focused": ["LOCKED_IN"],
    "Sharp": ["LOCKED_IN"],
    "Locked in": ["LOCKED_IN"],
    "Motivated": ["LOCKED_IN"],
    "Disciplined": ["LOCKED_IN"],
    "Determined": ["LOCKED_IN"],
    "Strong": ["LOCKED_IN"],
    "Athletic": ["LOCKED_IN"],
    "Powerful": ["LOCKED_IN"],
    "Heroic": ["LOCKED_IN", "ESCAPIST_WORLD"],
    "Adrenaline": ["LOCKED_IN", "JOY_PLAY"],

    // Escapist / World-building
    "Fantasy": ["ESCAPIST_WORLD"],
    "Sci-fi": ["ESCAPIST_WORLD", "MIND_BENDING"],
    "Adventure": ["ESCAPIST_WORLD", "JOY_PLAY"],
    "Epic": ["ESCAPIST_WORLD"],
    "Grand": ["ESCAPIST_WORLD"],
    "Dreamy": ["ESCAPIST_WORLD", "TENDER_EMOTIONAL"],
    "Cinematic": ["ESCAPIST_WORLD"],
    "Futuristic": ["ESCAPIST_WORLD"],
    "Medieval": ["ESCAPIST_WORLD"],
    "Ancient": ["ESCAPIST_WORLD"],
    "Another era": ["ESCAPIST_WORLD", "NOSTALGIA"],
    "Dreamer": ["ESCAPIST_WORLD"],

    // Mind-bending
    "Mind-bending": ["MIND_BENDING"],
    "Mystery": ["MIND_BENDING"],
    "Curious": ["MIND_BENDING"],
    "Overthinking": ["MIND_BENDING"],
    "Stuck in my head": ["MIND_BENDING", "CATHARSIS"],

    // Romantic
    "Romance": ["ROMANTIC_ENERGY"],
    "Love story": ["ROMANTIC_ENERGY"],
    "Romantic": ["ROMANTIC_ENERGY"],
    "Romantic at heart": ["ROMANTIC_ENERGY"],
    "In love": ["ROMANTIC_ENERGY"],
    "Flirty": ["ROMANTIC_ENERGY", "JOY_PLAY"],
    "Wanting company": ["ROMANTIC_ENERGY", "TENDER_EMOTIONAL"],

    // Nostalgia / time capsule
    "80s": ["NOSTALGIA"],
    "90s": ["NOSTALGIA"],
    "Early 2000s": ["NOSTALGIA"],
    "Retro": ["NOSTALGIA"],
    "Vintage": ["NOSTALGIA"],
    "Old-school": ["NOSTALGIA"],
    "My childhood": ["NOSTALGIA"],
    "Timeless": ["NOSTALGIA"],

    // Background / low-effort
    "Zoned out": ["BACKGROUND"],
    "Bored": ["BACKGROUND"],
    "Lazy": ["BACKGROUND"],
    "Background character": ["BACKGROUND"],
    "Slow": ["BACKGROUND", "COMFORT_MODE"]
};

export const STATE_RECIPES = {
    COMFORT_MODE: {
        movie: { with_genres: "35,18,10749,10751", without_genres: "27", sort_by: "popularity.desc", yearMin: 2000, voteCountMin: 150 },
        tv: { with_genres: "35,18,10751", without_genres: "27", sort_by: "popularity.desc", yearMin: 2005, voteCountMin: 100 }
    },
    JOY_PLAY: {
        movie: { with_genres: "35,12", without_genres: "27", sort_by: "popularity.desc", yearMin: 2014, voteCountMin: 120 },
        tv: { with_genres: "35", without_genres: "27", sort_by: "popularity.desc", yearMin: 2014, voteCountMin: 80 }
    },
    TENDER_EMOTIONAL: {
        movie: { with_genres: "18,10749", without_genres: "27,28", sort_by: "vote_average.desc", yearMin: 2012, voteCountMin: 120 },
        tv: { with_genres: "18", without_genres: "27,28", sort_by: "vote_average.desc", yearMin: 2012, voteCountMin: 80 }
    },
    CATHARSIS: {
        movie: { with_genres: "18", without_genres: "35,10751", sort_by: "vote_average.desc", yearMin: 2008, voteCountMin: 80 },
        tv: { with_genres: "18", without_genres: "35,10751", sort_by: "vote_average.desc", yearMin: 2008, voteCountMin: 60 }
    },
    LOCKED_IN: {
        movie: { with_genres: "18,53,28", without_genres: "27", sort_by: "popularity.desc", yearMin: 2014, voteCountMin: 150 },
        tv: { with_genres: "18,80", without_genres: "27", sort_by: "popularity.desc", yearMin: 2014, voteCountMin: 80 }
    },
    ESCAPIST_WORLD: {
        movie: { with_genres: "12,14,878", without_genres: "27", sort_by: "popularity.desc", yearMin: 2012, voteCountMin: 120 },
        tv: { with_genres: "10765,10759,18", without_genres: "27", sort_by: "popularity.desc", yearMin: 2012, voteCountMin: 70 }
    },
    MIND_BENDING: {
        movie: { with_genres: "53,9648,878", without_genres: "27", sort_by: "vote_average.desc", yearMin: 2010, voteCountMin: 90 },
        tv: { with_genres: "9648,18", without_genres: "27", sort_by: "vote_average.desc", yearMin: 2010, voteCountMin: 60 }
    },
    ROMANTIC_ENERGY: {
        movie: { with_genres: "10749,35,18", without_genres: "27,53", sort_by: "popularity.desc", yearMin: 2012, voteCountMin: 120 },
        tv: { with_genres: "18,10749", without_genres: "27,53", sort_by: "popularity.desc", yearMin: 2012, voteCountMin: 70 }
    },
    NOSTALGIA: {
        movie: { with_genres: "35,18,12", without_genres: "27", sort_by: "popularity.desc", yearMin: 1980, voteCountMin: 200 },
        tv: { with_genres: "35,18,10751", without_genres: "27", sort_by: "popularity.desc", yearMin: 1980, voteCountMin: 120 }
    },
    BACKGROUND: {
        tv: { with_genres: "35,18", without_genres: "27,53", sort_by: "popularity.desc", yearMin: 2000, voteCountMin: 80 },
        movie: { with_genres: "35,18", without_genres: "27,53", sort_by: "popularity.desc", yearMin: 2000, voteCountMin: 120 }
    }
};