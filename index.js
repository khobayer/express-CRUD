const express = require('express');
const joi = require('joi');

const app = express();

app.use(express.json());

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

app.get('/', (req, res) => {
    res.send('Welcome to Vidly');
});

app.get('/api/genres', (req, res) => {
    res.send(genres);
});

app.get('/api/genres/:id', (req, res) => {
    const genre = genres.find(g => g.id === req.params.id);
    if (!genre) return res.status(404).send('The genre with the given ID was not found.');
    
    res.send(genre);
});

app.post('/api/genres', (req, res) => {

});

const port = process.env.PORT || 3000;
app.listen(3000, () => console.log(`Listening port ${port}...`));