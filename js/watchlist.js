const WATCHLIST_KEY = "watchlist";

export function getWatchlist() {
    try {
        const value = JSON.parse(localStorage.getItem(WATCHLIST_KEY));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function saveWatchlist(list) {
    try {
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
    } catch (error) {
        console.error("Could not save watchlist:", error);
    }
}

export function isInWatchlist(id) {
    return getWatchlist().some(movie => movie.id === Number(id));
}

export function removeFromWatchlist(id) {
    saveWatchlist(getWatchlist().filter(movie => movie.id !== Number(id)));
}

// Returns true if the movie is in the watchlist after the toggle
export function toggleWatchlist(movie) {
    if (isInWatchlist(movie.id)) {
        removeFromWatchlist(movie.id);
        return false;
    }

    saveWatchlist([
        ...getWatchlist(),
        {
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
            vote_average: movie.vote_average,
            release_date: movie.release_date
        }
    ]);

    return true;
}