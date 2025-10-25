import Moviecard from "../components/Moviecard";
import "../css/Home.css";
import { useState } from "react";
function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const movies = [
    { id: 1, title: "The Dark Phoenix", release_date: "2010" },
    { id: 2, title: "The Knight", release_date: "2007" },
    { id: 3, title: "The Dark Knight", release_date: "2008" },
  ];
  const handleSearch = () => {};
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-input">
        <input
          type="text"
          placeholder="Search for a movie"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="search">Search</button>
      </form>
      <div className="movies-grid">
        {movies.map((movie) => (
          <Moviecard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

export default Home;
