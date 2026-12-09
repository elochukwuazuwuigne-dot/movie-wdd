import { ACCESS_TOKEN, BASE_URL, IMAGE_URL } from "./config.js";
import { isInWatchlist, toggleWatchlist } from "./watchlist.js";
import { initHeaderSearch } from "./header.js";

initHeaderSearch();

const detailsContainer = document.querySelector("#movie-details");

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");


async function getMovieDetails() {

    if (!movieId) {
        detailsContainer.innerHTML = `
            <h2>No movie selected</h2>
            <p>Please go back to Search and choose a movie.</p>
        `;
        return;
    }

    try {

        const response = await fetch(
            `${BASE_URL}/movie/${movieId}`,
            {
                headers: {
                    Authorization: `Bearer ${ACCESS_TOKEN}`,
                    accept: "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error(`TMDb error: ${response.status}`);
        }

        const movie = await response.json();

        displayMovie(movie);

    } catch (error) {

        console.error("Error loading movie details:", error);

        detailsContainer.innerHTML = `
            <h2>Unable to load movie</h2>
            <p>Please try again later.</p>
        `;
    }
}


function displayMovie(movie) {

    const poster = movie.poster_path
        ? `${IMAGE_URL}${movie.poster_path}`
        : "images/logo.png";

    const genres = movie.genres
        ? movie.genres.map(genre => genre.name).join(", ")
        : "Not available";

    detailsContainer.innerHTML = `
        <article class="details-card">

            <img
                src="${poster}"
                alt="${movie.title} poster"
            >

            <div class="details-info">

                <h2>${movie.title}</h2>

                <p>
                    <strong>Rating:</strong>
                    ⭐ ${movie.vote_average.toFixed(1)}
                </p>

                <p>
                    <strong>Release Date:</strong>
                    ${movie.release_date || "Not available"}
                </p>

                <p>
                    <strong>Genres:</strong>
                    ${genres}
                </p>

                <p>
                    <strong>Runtime:</strong>
                    ${movie.runtime
                        ? `${movie.runtime} minutes`
                        : "Not available"}
                </p>

                <h3>Overview</h3>

                <p>
                    ${movie.overview || "No overview available."}
                </p>

                <button
                    id="favorite-btn"
                    type="button"
                >
                    Add to Favorites
                </button>

                <button
                    id="watchlist-btn"
                    type="button"
                >
                    Add to Watchlist
                </button>

            </div>

        </article>
    `;

    setupFavoriteButton(movie);

    setupWatchlistButton(movie);

    saveRecentlyWatched(movie);
}


function setupFavoriteButton(movie) {

    const button = document.querySelector("#favorite-btn");

    let favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    const alreadyFavorite = favorites.some(
        favorite => favorite.id === movie.id
    );

    if (alreadyFavorite) {
        button.textContent = "Remove from Favorites";
    }

    button.addEventListener("click", () => {

        let favorites =
            JSON.parse(localStorage.getItem("favorites")) || [];

        const alreadyFavorite = favorites.some(
            favorite => favorite.id === movie.id
        );

        if (alreadyFavorite) {

            favorites = favorites.filter(
                favorite => favorite.id !== movie.id
            );

            button.textContent = "Add to Favorites";

        } else {

            favorites.push(movie);

            button.textContent = "Remove from Favorites";
        }

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );
    });
}


function setupWatchlistButton(movie) {

    const button = document.querySelector("#watchlist-btn");

    function updateLabel() {
        button.textContent = isInWatchlist(movie.id)
            ? "Remove from Watchlist"
            : "Add to Watchlist";
    }

    updateLabel();

    button.addEventListener("click", () => {
        toggleWatchlist(movie);
        updateLabel();
    });
}


function saveRecentlyWatched(movie) {

    let recent =
        JSON.parse(localStorage.getItem("recentMovies")) || [];

    // Remove duplicate
    recent = recent.filter(
        item => item.id !== movie.id
    );

    // Put newest movie first
    recent.unshift(movie);

    // Keep only 5 movies
    recent = recent.slice(0, 5);

    localStorage.setItem(
        "recentMovies",
        JSON.stringify(recent)
    );
}


getMovieDetails();