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
    const genre = genres.find(g => g.id === parseInt(req.params.id));
    if (!genre) return res.status(404).send('The genre with the given ID was not found.');
    
    res.send(genre);
});

app.post('/api/genres', (req, res) => {
    const schema = joi.object({
        genre: joi.string().min(3).required()
    });

    const result = schema.validate(req.body);

    if (result.error) return res.status(400).send(result.error.details[0].message);

    const genre = {
        id: genres.length + 1,
        genre: req.body.genre
    };

    genres.push(genre);
    res.send(genre);
});

app.put('/api/genres/:id', (req, res) => {
    const genre = genres.find(g => g.id === parseInt(req.params.id));
    if (!genre) return res.status(404).send('The genre with the given ID was not found.');

    const schema = joi.object({
        genre: joi.string().min(3).required()
    });

    const result = schema.validate(req.body);

    if (result.error) return res.status(400).send(result.error.details[0].message);

    genre.genre = req.body.genre;
    res.send(genre);
});

app.delete('/api/genres/:id', (req, res) => {
    const genre = genres.find(g => g.id === parseInt(req.params.id));
    if (!genre) return res.status(404).send('The genre with the given ID was not found.');

    const index = genres.indexOf(genre);
    genres.splice(index, 1);

    res.send(genre);
});

const port = process.env.PORT || 3000;
app.listen(3000, () => console.log(`Listening port ${port}...`));