import { ACCESS_TOKEN, BASE_URL } from "./config.js";

// The genres shown in the dropdown (ids come from TMDb)
export const GENRES = [
    { id: 28, name: "Action" },
    { id: 35, name: "Comedy" },
    { id: 27, name: "Horror" },
    { id: 10749, name: "Romance" }
];

export async function getMoviesByGenre(genreId) {
    const response = await fetch(
        `${BASE_URL}/discover/movie?with_genres=${genreId}&sort_by=popularity.desc`,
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
    return data.results;
}