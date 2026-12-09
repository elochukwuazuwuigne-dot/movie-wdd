import { getTrendingMovies } from "./api.js";
import { GENRES, getMoviesByGenre } from "./genres.js";
import { initHeaderSearch } from "./header.js";

const movieContainer = document.querySelector("#movie-container");
const genreSelect = document.querySelector("#genre-filter");
const heroTitle = document.querySelector(".hero h2");

// Used to ignore old requests when the user switches genres quickly
let latestRequest = 0;

function posterUrl(path, size = "w500") {
    return path
        ? `https://image.tmdb.org/t/p/${size}${path}`
        : "images/logo.png";
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function renderMovies(movies, emptyMessage) {
    if (!movies.length) {
        movieContainer.innerHTML = `<p>${emptyMessage}</p>`;
        return;
    }

    movieContainer.innerHTML = movies.map(movie => {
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

                    <p>⭐ ${(movie.vote_average || 0).toFixed(1)}</p>

                    <p>${escapeHTML(movie.release_date || "Release date unavailable")}</p>

                    <a href="details.html?id=${movie.id}" class="details-button">
                        View Details
                    </a>
                </div>

            </article>
        `;
    }).join("");
}

async function showMovies(genreId = "") {
    const requestId = ++latestRequest;

    movieContainer.innerHTML = "<p>Loading movies...</p>";

    try {
        const movies = genreId
            ? await getMoviesByGenre(genreId)
            : await getTrendingMovies();

        // A newer request started while this one was loading, so ignore this one
        if (requestId !== latestRequest) return;

        renderMovies(
            movies,
            genreId
                ? "No movies found for this genre."
                : "Unable to load movies. Please try again later."
        );
    } catch (error) {
        if (requestId !== latestRequest) return;

        console.error("Error loading movies:", error);
        movieContainer.innerHTML =
            "<p>Unable to load movies. Please try again later.</p>";
    }
}

// Fill the dropdown with the genres from genres.js
genreSelect.innerHTML += GENRES
    .map(genre => `<option value="${genre.id}">${genre.name}</option>`)
    .join("");

genreSelect.addEventListener("change", () => {
    const selected = genreSelect.selectedOptions[0];

    heroTitle.textContent = genreSelect.value
        ? `${selected.textContent} Movies`
        : "Trending Movies";

    showMovies(genreSelect.value);
});

/* ---------- Sidebar: Favorites + Recently Watched ---------- */

function getSavedMovies(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function displaySidebarList(listSelector, storageKey, emptyMessage) {
    const list = document.querySelector(listSelector);

    if (!list) return;

    const movies = getSavedMovies(storageKey);

    if (!movies.length) {
        list.innerHTML = `<p>${emptyMessage}</p>`;
        return;
    }

    list.innerHTML = movies.slice(0, 5).map(movie => `
        <div class="home-favorite">

            <img
                src="${posterUrl(movie.poster_path, "w200")}"
                alt="${escapeHTML(movie.title)} poster"
                loading="lazy"
            >

            <div>
                <h3>${escapeHTML(movie.title)}</h3>

                <a href="details.html?id=${movie.id}">
                    View Details
                </a>
            </div>

        </div>
    `).join("");
}

initHeaderSearch();
showMovies();
displaySidebarList("#favorites-list", "favorites", "No favorite movies yet.");
displaySidebarList("#recent-list", "recentMovies", "No recently watched movies.");