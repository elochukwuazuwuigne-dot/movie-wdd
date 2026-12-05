const favoritesContainer =
    document.querySelector("#favorites-container");

function displayFavorites() {

    const favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.length) {
        favoritesContainer.innerHTML =
            "<p>No favorite movies yet.</p>";
        return;
    }

    favoritesContainer.innerHTML = favorites.map(movie => `

        <article class="movie-card">

            <img
                src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                alt="${movie.title} poster"
                loading="lazy"
            >

            <div class="movie-info">

                <h3>${movie.title}</h3>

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

    `).join("");
}

displayFavorites();