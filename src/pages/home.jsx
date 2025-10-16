import Moviecard from "../components/Moviecard";

function Home() {
  const movies = [
    { id: 1, title: "The Dark Phoenix", release_date: "2010" },
    { id: 2, title: "The Knight", release_date: "2007" },
    { id: 3, title: "The Dark Knight", release_date: "2008" },
  ];
  const handleSearch = (e) => {};
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-input">
        <input type="text" placeholder="Search for a movie" />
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
