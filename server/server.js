const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

// Load movies JSON data
const dataPath = path.join(__dirname, "movies_metadata.json");
const movies = JSON.parse(fs.readFileSync(dataPath, "utf-8"));


// A test route to make sure the server is up.
app.get("/api/ping", (request, response) => {
  console.log("❇️ Received GET request to /api/ping");
  response.send("pong!");
});


// API: Get all movies
app.get("/api/movies", (request, response) => {
  console.log("❇️ Received GET request to /api/movies");

  const list = movies.map((movie, index) => ({
    id: index,
    title: movie.title,
    tagline: movie.tagline,
    vote_average: movie.vote_average
  }));

  response.json(list);
});


// API: Get single movie by id
app.get("/api/movies/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const movie = movies[id];

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  res.json(movie);
});


// Express port-switching logic
let port;
console.log("❇️ NODE_ENV is", process.env.NODE_ENV);

if (process.env.NODE_ENV === "production") {
  port = process.env.PORT || 3000;

  app.use(express.static(path.join(__dirname, "../build")));

  app.get("*", (request, response) => {
    response.sendFile(path.join(__dirname, "../build", "index.html"));
  });

} else {
  port = 3001;

  console.log("⚠️ Not seeing your changes as you develop?");
  console.log(
    "⚠️ Do you need to set 'start': 'npm run development' in package.json?"
  );
}


// Start the listener!
const listener = app.listen(port, () => {
  console.log("❇️ Express server is running on port", listener.address().port);
});
