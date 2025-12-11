import "../css/Watchlist.css";
import { useMovieContext } from "../contexts/MovieContext";
import Moviecard from "../components/Moviecard";

function Watchlist() {
  const { watchlist } = useMovieContext();

  if (watchlist && watchlist.length > 0) {
    return (
      <div className="watchlist">
        <h2>Your Watchlist</h2>
        <div className="movies-grid">
          {watchlist.map((movie) => (
            <Moviecard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="watchlist-empty">
      <h2>No movies in watchlist yet</h2>
      <p>
        Start adding movies to your watchlist by clicking the + button on the
        movie card and they will appear here.
      </p>
    </div>
  );
}

export default Watchlist;
