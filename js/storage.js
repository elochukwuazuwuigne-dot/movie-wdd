const FAVORITES_KEY = "favorites";
const RECENT_KEY = "recentMovies";
const MAX_RECENT = 5;

function read(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function write(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Could not save to localStorage:", error);
    }
}

// Keep only the fields the site actually uses
function slimMovie(movie) {
    return {
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date
    };
}

/* ---------- Favorites ---------- */

export function getFavorites() {
    return read(FAVORITES_KEY);
}

export function isFavorite(id) {
    return getFavorites().some(movie => movie.id === Number(id));
}

export function removeFavorite(id) {
    write(
        FAVORITES_KEY,
        getFavorites().filter(movie => movie.id !== Number(id))
    );
}

// Returns true if the movie is a favorite after the toggle
export function toggleFavorite(movie) {
    if (isFavorite(movie.id)) {
        removeFavorite(movie.id);
        return false;
    }

    write(FAVORITES_KEY, [...getFavorites(), slimMovie(movie)]);
    return true;
}

/* ---------- Recently watched ---------- */

export function getRecent() {
    return read(RECENT_KEY);
}

export function addRecent(movie) {
    const recent = getRecent().filter(item => item.id !== movie.id);
    recent.unshift(slimMovie(movie));
    write(RECENT_KEY, recent.slice(0, MAX_RECENT));
}