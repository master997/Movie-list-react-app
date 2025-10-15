import "./App.css";
import Moviecard from "./components/Moviecard";

function App() {
  return (
    <>
      <Moviecard movie={{ title: "The Dark Knight", release_date: "2008" }} />
      <Moviecard movie={{ title: "The Knight", release_date: "2007" }} />
      <Moviecard movie={{ title: "The Dark ", release_date: "2010" }} />
    </>
  );
}

export default App;
