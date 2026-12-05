import { getTrendingMovies } from "./api.js";

const movieContainer = document.querySelector("#movie-container");

async function displayTrendingMovies() {
    const movies = await getTrendingMovies();

    if (!movies.length) {
        movieContainer.innerHTML = `
            <p>Unable to load movies. Please try again later.</p>
        `;
        return;
    }

    movieContainer.innerHTML = movies.map(movie => `
        <article class="movie-card">

            <img
                src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                alt="${movie.title} poster"
                loading="lazy"
            >

            <div class="movie-info">
                <h3>${movie.title}</h3>

                <p>⭐ ${movie.vote_average.toFixed(1)}</p>

                <p>
                    ${movie.release_date || "Release date unavailable"}
                </p>

                <button type="button">
                    View Details
                </button>
            </div>

        </article>
    `).join("");
}

displayTrendingMovies();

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