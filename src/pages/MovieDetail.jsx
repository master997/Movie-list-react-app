import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieDetails, getMovieCredits } from "../services/api";
import { useMovieContext } from "../contexts/MovieContext";
import "../css/MovieDetail.css";

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [credits, setCredits] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const {
    isFavourite,
    addToFavourites,
    removeFromFavourites,
    isInWatchlist,
    addToWatchlist,
    removeFromWatchlist,
  } = useMovieContext();

  useEffect(() => {
    const loadMovieData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [movieData, creditsData] = await Promise.all([
          getMovieDetails(id),
          getMovieCredits(id),
        ]);
        setMovie(movieData);
        setCredits(creditsData);
      } catch (err) {
        console.error("Error loading movie:", err);
        setError("Failed to load movie details");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadMovieData();
    }
  }, [id]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error || !movie) {
    return (
      <div className="error-container">
        <div className="error">{error || "Movie not found"}</div>
        <button onClick={() => navigate("/")} className="back-button">
          Go Back
        </button>
      </div>
    );
  }

  const isFav = isFavourite(movie.id);
  const inWatchlist = isInWatchlist(movie.id);
  const topCast = credits?.cast?.slice(0, 6) || [];
  const directors =
    credits?.crew?.filter((person) => person.job === "Director") || [];

  return (
    <div className="movie-detail">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>
      <div className="movie-detail-content">
        <div className="movie-poster-section">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="detail-poster"
          />
          <div className="action-buttons">
            <button
              className={`action-btn ${isFav ? "active" : ""}`}
              onClick={() =>
                isFav ? removeFromFavourites(movie.id) : addToFavourites(movie)
              }
            >
              {isFav ? "♥ Favourited" : "♡ Add to Favourites"}
            </button>
            <button
              className={`action-btn ${inWatchlist ? "active" : ""}`}
              onClick={() =>
                inWatchlist
                  ? removeFromWatchlist(movie.id)
                  : addToWatchlist(movie)
              }
            >
              {inWatchlist ? "✓ In Watchlist" : "+ Add to Watchlist"}
            </button>
          </div>
        </div>
        <div className="movie-info-section">
          <h1>{movie.title}</h1>
          <div className="movie-meta">
            <span>{movie.release_date?.split("-")[0]}</span>
            {movie.runtime && (
              <>
                <span>•</span>
                <span>
                  {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </span>
              </>
            )}
            {movie.vote_average > 0 && (
              <>
                <span>•</span>
                <span className="rating">
                  <span className="star">⭐</span>{" "}
                  {movie.vote_average.toFixed(1)}/10
                </span>
              </>
            )}
          </div>
          <div className="genres">
            {movie.genres?.map((genre) => (
              <span key={genre.id} className="genre-tag">
                {genre.name}
              </span>
            ))}
          </div>
          <p className="overview">{movie.overview}</p>
          {directors.length > 0 && (
            <div className="directors">
              <strong>Director:</strong>{" "}
              {directors.map((d) => d.name).join(", ")}
            </div>
          )}
          {topCast.length > 0 && (
            <div className="cast-section">
              <h3>Cast</h3>
              <div className="cast-grid">
                {topCast.map((actor) => (
                  <div key={actor.id} className="cast-member">
                    <img
                      src={
                        actor.profile_path
                          ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                          : "https://via.placeholder.com/200x300?text=No+Image"
                      }
                      alt={actor.name}
                      className="cast-image"
                    />
                    <p className="cast-name">{actor.name}</p>
                    <p className="cast-character">{actor.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;

