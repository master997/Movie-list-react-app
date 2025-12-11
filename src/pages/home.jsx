import { useEffect, useState } from "react";
import Moviecard from "../components/Moviecard";
import "../css/Home.css";
import {
  getPopularMovies,
  searchMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getGenres,
  getMoviesByGenre,
} from "../services/api";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("popular");
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");

  useEffect(() => {
    const loadGenres = async () => {
      try {
        const genresList = await getGenres();
        setGenres(genresList);
      } catch (err) {
        console.error("Error loading genres:", err);
      }
    };

    loadGenres();
  }, []);

  useEffect(() => {
    // Skip loading if category is "search" - search results are handled in handleSearch
    if (category === "search") {
      return;
    }

    const loadMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        let moviesData = [];
        switch (category) {
          case "popular":
            moviesData = await getPopularMovies();
            break;
          case "top-rated":
            moviesData = await getTopRatedMovies();
            break;
          case "upcoming":
            moviesData = await getUpcomingMovies();
            break;
          case "genre":
            if (selectedGenre) {
              moviesData = await getMoviesByGenre(selectedGenre);
            } else {
              moviesData = await getPopularMovies();
            }
            break;
          default:
            moviesData = await getPopularMovies();
        }
        setMovies(moviesData);
      } catch (err) {
        console.error("Error loading movies:", err);
        setError(`Failed to load ${category} movies`);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [category, selectedGenre]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setLoading(true);
    setCategory("search");
    try {
      const searchResults = await searchMovies(searchQuery.trim());
      setMovies(searchResults);
      setError(null);
    } catch (err) {
      console.error("Error searching movies:", err);
      setError("Failed to search for movies");
    } finally {
      setLoading(false);
    }
    setSearchQuery("");
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setSelectedGenre("");
    setSearchQuery("");
  };

  const handleGenreChange = (e) => {
    const genreId = e.target.value;
    setSelectedGenre(genreId);
    setCategory("genre");
    setSearchQuery("");
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for a movie"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button" disabled={loading}>
          Search
        </button>
      </form>

      <div className="category-selector">
        <div className="category-tabs">
          <button
            className={`category-tab ${category === "popular" ? "active" : ""}`}
            onClick={() => handleCategoryChange("popular")}
          >
            Popular
          </button>
          <button
            className={`category-tab ${
              category === "top-rated" ? "active" : ""
            }`}
            onClick={() => handleCategoryChange("top-rated")}
          >
            Top Rated
          </button>
          <button
            className={`category-tab ${
              category === "upcoming" ? "active" : ""
            }`}
            onClick={() => handleCategoryChange("upcoming")}
          >
            Upcoming
          </button>
        </div>
        <div className="genre-selector">
          <select
            className="genre-dropdown"
            value={selectedGenre}
            onChange={handleGenreChange}
          >
            <option value="">Browse by Genre</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.length === 0 ? (
            <div className="empty-state">No movies found.</div>
          ) : (
            movies.map((movie) => <Moviecard movie={movie} key={movie.id} />)
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
