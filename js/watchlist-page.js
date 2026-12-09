import { getWatchlist, removeFromWatchlist } from "./watchlist.js";
import { initHeaderSearch } from "./header.js";

initHeaderSearch();

const container = document.querySelector("#watchlist-container");

// Stops movie titles from breaking the HTML
function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function displayWatchlist() {
    const movies = getWatchlist();

    if (!movies.length) {
        container.innerHTML = `
            <p>
                Your watchlist is empty.
                Open a movie's details page and click "Add to Watchlist".
            </p>
        `;
        return;
    }

    container.innerHTML = movies.map(movie => {
        const title = escapeHTML(movie.title);

        const poster = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "images/logo.png";

        return `
            <article class="movie-card">

                <img
                    src="${poster}"
                    alt="${title} poster"
                    loading="lazy"
                >

                <div class="movie-info">

                    <h3>${title}</h3>

                    <p>⭐ ${(movie.vote_average || 0).toFixed(1)}</p>

                    <p>${escapeHTML(movie.release_date || "Release date unavailable")}</p>

                    <a href="details.html?id=${movie.id}" class="details-button">
                        View Details
                    </a>

                    <button type="button" class="remove-btn" data-id="${movie.id}">
                        Remove
                    </button>

                </div>

            </article>
        `;
    }).join("");
}

// One listener handles every Remove button
container.addEventListener("click", event => {
    const button = event.target.closest(".remove-btn");

    if (!button) return;

    removeFromWatchlist(button.dataset.id);
    displayWatchlist();
});

displayWatchlist();