const API_KEY = "73dd545a93f3330bf22cec6db543938a";
const BASE_URL = "https://api.themoviedb.org/3"

// 1. Fetches popular movies
export const getPopularMovies = async () => {
        const response = await fetch (`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
        const data = await response.json()
        return data.results
};

// 2. Searches for movies
export const searchMovies = async (query) => {
        const response = await fetch (`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
        const data = await response.json()
        return data.results
};