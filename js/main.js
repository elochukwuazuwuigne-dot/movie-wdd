import { getTrendingMovies } from "./api.js";
import { GENRES, getMoviesByGenre } from "./genres.js";

const movieContainer = document.querySelector("#movie-container");
const genreSelect = document.querySelector("#genre-filter");
const heroTitle = document.querySelector(".hero h2");

function renderMovies(movies) {
    if (!movies.length) {
        movieContainer.innerHTML = "<p>No movies found for this genre.</p>";
        return;
    }

    movieContainer.innerHTML = movies.map(movie => {
        const poster = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "images/logo.png";

        return `
            <article class="movie-card">

                <img
                    src="${poster}"
                    alt="${movie.title} poster"
                    loading="lazy"
                >

                <div class="movie-info">
                    <h3>${movie.title}</h3>

                    <p>⭐ ${(movie.vote_average || 0).toFixed(1)}</p>

                    <p>${movie.release_date || "Release date unavailable"}</p>

                    <a href="details.html?id=${movie.id}" class="details-button">
                        View Details
                    </a>
                </div>

            </article>
        `;
    }).join("");
}

async function showMovies(genreId = "") {
    movieContainer.innerHTML = "<p>Loading movies...</p>";

    try {
        const movies = genreId
            ? await getMoviesByGenre(genreId)
            : await getTrendingMovies();

        renderMovies(movies);
    } catch (error) {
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

showMovies();

function displayHomeFavorites() {
    const favoritesList = document.querySelector("#favorites-list");

    if (!favoritesList) return;

    const favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.length) {
        favoritesList.innerHTML = `
            <p>No favorite movies yet.</p>
        `;
        return;
    }

    favoritesList.innerHTML = favorites.slice(0, 5).map(movie => `
        <div class="home-favorite">

            <img
                src="https://image.tmdb.org/t/p/w200${movie.poster_path}"
                alt="${movie.title} poster"
                loading="lazy"
            >

            <div>
                <h3>${movie.title}</h3>

                <a href="details.html?id=${movie.id}">
                    View Details
                </a>
            </div>

        </div>
    `).join("");
}

displayHomeFavorites();