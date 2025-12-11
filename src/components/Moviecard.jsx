import { Link } from "react-router-dom";
import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContext";

function Moviecard({ movie }) {
  const {
    isFavourite,
    addToFavourites,
    removeFromFavourites,
    isInWatchlist,
    addToWatchlist,
    removeFromWatchlist,
  } = useMovieContext();
  const isFav = isFavourite(movie.id);
  const inWatchlist = isInWatchlist(movie.id);

  function onFavoriteClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (isFav) {
      removeFromFavourites(movie.id);
    } else {
      addToFavourites(movie);
    }
  }

  function onWatchlistClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  }

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <div className="movie-poster">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
          <div className="movie-overlay">
            <button
              className={`favorite-btn ${isFav ? "active" : ""}`}
              onClick={onFavoriteClick}
              aria-label={
                isFav ? "Remove from favourites" : "Add to favourites"
              }
            >
              ♡
            </button>
            <button
              className={`watchlist-btn ${inWatchlist ? "active" : ""}`}
              onClick={onWatchlistClick}
              aria-label={
                inWatchlist ? "Remove from watchlist" : "Add to watchlist"
              }
            >
              +
            </button>
          </div>
        </div>
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <div className="movie-meta-row">
            <p>
              {movie.release_date ? movie.release_date.split("-")[0] : "N/A"}
            </p>
            {movie.vote_average > 0 && (
              <div className="tmdb-rating">
                <span className="star">⭐</span>
                <span>{movie.vote_average.toFixed(1)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default Moviecard;
