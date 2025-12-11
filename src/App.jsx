import "./css/App.css";
import Home from "./pages/home";
import Favourites from "./pages/favourites";
import Watchlist from "./pages/watchlist";
import MovieDetail from "./pages/MovieDetail";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { MovieProvider } from "./contexts/MovieContext";
function App() {
  return (
    <>
      <div>
        <MovieProvider>
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favourites" element={<Favourites />} />
              <Route path="/watchlist" element={<Watchlist />} />
              <Route path="/movie/:id" element={<MovieDetail />} />
            </Routes>
          </main>
        </MovieProvider>
      </div>
    </>
  );
}
export default App;
