import { ACCESS_TOKEN, BASE_URL } from "./config.js";

export async function getTrendingMovies() {
    try {
        const response = await fetch(
            `${BASE_URL}/trending/movie/week`,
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

    } catch (error) {
        console.error("Error loading trending movies:", error);
        return [];
    }
}