import React from "react";
import { BrowserRouter, Route, Switch, useParams, useHistory } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";

/* ================= LIST PAGE ================= */

function MovieList() {
  const [movies, setMovies] = useState([]);
  const history = useHistory();

  useEffect(() => {
    fetch("/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Movies</h1>

      <div className="grid">
        {movies.map(movie => (
          <div
            key={movie.id}
            className="card"
            onClick={() => history.push(`/movie/${movie.id}`)}
          >
            <h3>{movie.title}</h3>
            <p>{movie.tagline}</p>
            <span>⭐ {movie.vote_average}/10</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= DETAILS PAGE ================= */

function MovieDetails() {
  const { id } = useParams();
  const history = useHistory();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  const formattedDate = new Date(movie.release_date).toLocaleDateString();

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => history.push("/")}>← Back</button>

      <h1>{movie.title}</h1>

      {Object.entries(movie).map(([key, value]) => {
        if (key === "release_date") value = formattedDate;
        if (key === "runtime") value = `${value} minutes`;

        return (
          <p key={key}>
            <strong>{key}:</strong> {String(value)}
          </p>
        );
      })}
    </div>
  );
}

/* ================= ROUTER ================= */

function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/" component={MovieList} />
        <Route path="/movie/:id" component={MovieDetails} />
      </Switch>
    </BrowserRouter>
  );
}

export default App;
