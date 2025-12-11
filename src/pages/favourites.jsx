import "../css/Favourites.css";
import { useMovieContext } from "../contexts/MovieContext";
import Moviecard from "../components/Moviecard";

function Favourites() {
  const { favourites } = useMovieContext();

  if (favourites && favourites.length > 0) {
    return (
      <div className="favourites">
        <h2>Your Favourites</h2>
        <div className="movies-grid">
          {favourites.map((movie) => (
            <Moviecard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favourites-empty">
      <h2>No favourites yet</h2>
      <p>
        Start adding movies to your favourites list by clicking the ♡ button on
        the movie card and they will appear here.
      </p>
    </div>
  );
}

export default Favourites;
