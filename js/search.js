import { ACCESS_TOKEN, BASE_URL, IMAGE_URL } from "./config.js";

const searchInput = document.querySelector("#movie-search");
const searchButton = document.querySelector("#search-btn");
const resultsContainer = document.querySelector("#results-container");

async function searchMovies() {
    const query = searchInput.value.trim();

    if (!query) {
        resultsContainer.innerHTML = "<p>Please enter a movie title.</p>";
        return;
    }

    resultsContainer.innerHTML = "<p>Searching...</p>";

    try {
        const response = await fetch(
            `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`,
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

        const data = await response.json();

        displayResults(data.results);

    } catch (error) {
        console.error("Search error:", error);
        resultsContainer.innerHTML =
            "<p>Unable to search movies right now.</p>";
    }
}

function displayResults(movies) {

    if (!movies.length) {
        resultsContainer.innerHTML =
            "<p>No movies found. Try another title.</p>";
        return;
    }

    resultsContainer.innerHTML = movies.map(movie => {

        const poster = movie.poster_path
            ? `${IMAGE_URL}${movie.poster_path}`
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

                    <p>
                        ⭐ ${(movie.vote_average || 0).toFixed(1)}
                    </p>

                    <p>
                        ${movie.release_date || "Release date unavailable"}
                    </p>

                    <a
                        href="./details.html?id=${movie.id}"
                        class="details-button"
                    >
                        View Details
                    </a>

                </div>

            </article>
        `;
    }).join("");
}

searchButton.addEventListener("click", searchMovies);

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchMovies();
    }
});

// Run the search automatically when coming from another page's search box
const initialQuery = new URLSearchParams(window.location.search).get("q");

if (initialQuery) {
    searchInput.value = initialQuery;
    searchMovies();
}