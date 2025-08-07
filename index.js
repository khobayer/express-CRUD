const express = require('express');

const app = express();

const genres = [
  { id: 1, genre: "Action" },
  { id: 2, genre: "Comedy" },
  { id: 3, genre: "Drama" },
  { id: 4, genre: "Fantasy" },
  { id: 5, genre: "Horror" },
  { id: 6, genre: "Mystery" },
  { id: 7, genre: "Romance" },
  { id: 8, genre: "Sci-Fi" },
  { id: 9, genre: "Thriller" },
  { id: 10, genre: "Documentary" }
];

app.get('/api/genres', (req, res) => {
    res.send(genres);
});

const port = process.env.PORT || 3000;
app.listen(3000, () => console.log(`Listening port ${port}...`));