import { initHeaderSearch } from "./header.js";

const favoritesContainer =
    document.querySelector("#favorites-container");

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getFavorites() {
    try {
        const value = JSON.parse(localStorage.getItem("favorites"));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function displayFavorites() {

    const favorites = getFavorites();

    if (!favorites.length) {
        favoritesContainer.innerHTML =
            "<p>No favorite movies yet.</p>";
        return;
    }

    favoritesContainer.innerHTML = favorites.map(movie => {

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

                <p>
                    ⭐ ${(movie.vote_average || 0).toFixed(1)}
                </p>

                <a
                    href="details.html?id=${movie.id}"
                    class="details-button"
                >
                    View Details
                </a>

            </div>

        </article>

        `;
    }).join("");
}

initHeaderSearch();
displayFavorites();