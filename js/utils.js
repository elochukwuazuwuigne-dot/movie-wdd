import { IMAGE_URL, FALLBACK_POSTER } from "./config.js";

// Prevents API text from breaking your HTML
export function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

export function posterUrl(path, base = IMAGE_URL) {
    return path ? `${base}${path}` : FALLBACK_POSTER;
}

export function formatRating(value) {
    return Number(value || 0).toFixed(1);
}

// One card template shared by Home, Search and Favorites
export function movieCardHTML(movie, { showRemove = false } = {}) {
    const title = escapeHTML(movie.title);

    return `
        <article class="movie-card">

            <img
                src="${posterUrl(movie.poster_path)}"
                alt="${title} poster"
                loading="lazy"
            >

            <div class="movie-info">
                <h3>${title}</h3>

                <p>⭐ ${formatRating(movie.vote_average)}</p>

                <p>${escapeHTML(movie.release_date || "Release date unavailable")}</p>

                <a href="details.html?id=${movie.id}" class="details-button">
                    View Details
                </a>

                ${showRemove ? `
                    <button type="button" class="remove-btn" data-id="${movie.id}">
                        Remove
                    </button>
                ` : ""}
            </div>

        </article>
    `;
}