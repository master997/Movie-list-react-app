const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

const checkApiKey = () => {
  if (!API_KEY) {
    console.error(
      "Missing VITE_TMDB_API_KEY environment variable. Add it to your .env file or Vercel environment variables."
    );
    return false;
  }
  return true;
};

const handleResponse = async (response) => {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json();
};

export const getPopularMovies = async () => {
  if (!checkApiKey()) {
    throw new Error(
      "API key is not configured. Please add VITE_TMDB_API_KEY to your environment variables."
    );
  }
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await handleResponse(response);
  return data.results ?? [];
};

export const searchMovies = async (query) => {
  if (!checkApiKey()) {
    throw new Error(
      "API key is not configured. Please add VITE_TMDB_API_KEY to your environment variables."
    );
  }
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await handleResponse(response);
  return data.results ?? [];
};

export const getTopRatedMovies = async () => {
  if (!checkApiKey()) {
    throw new Error(
      "API key is not configured. Please add VITE_TMDB_API_KEY to your environment variables."
    );
  }
  const response = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`
  );
  const data = await handleResponse(response);
  return data.results ?? [];
};

export const getUpcomingMovies = async () => {
  if (!checkApiKey()) {
    throw new Error(
      "API key is not configured. Please add VITE_TMDB_API_KEY to your environment variables."
    );
  }
  const response = await fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}`);
  const data = await handleResponse(response);
  return data.results ?? [];
};

export const getGenres = async () => {
  if (!checkApiKey()) {
    throw new Error(
      "API key is not configured. Please add VITE_TMDB_API_KEY to your environment variables."
    );
  }
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
  );
  const data = await handleResponse(response);
  return data.genres ?? [];
};

export const getMoviesByGenre = async (genreId) => {
  if (!checkApiKey()) {
    throw new Error(
      "API key is not configured. Please add VITE_TMDB_API_KEY to your environment variables."
    );
  }
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
  );
  const data = await handleResponse(response);
  return data.results ?? [];
};

export const getMovieDetails = async (movieId) => {
  if (!checkApiKey()) {
    throw new Error(
      "API key is not configured. Please add VITE_TMDB_API_KEY to your environment variables."
    );
  }
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
  );
  return await handleResponse(response);
};

export const getMovieCredits = async (movieId) => {
  if (!checkApiKey()) {
    throw new Error(
      "API key is not configured. Please add VITE_TMDB_API_KEY to your environment variables."
    );
  }
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`
  );
  return await handleResponse(response);
};
