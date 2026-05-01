const express = require('express');
const jwt = require('jsonwebtoken');
const auth = require('./middleware/auth');

const app = express();
app.use(express.json());

const SECRET = "secreto";

// base de datos falsa
let peliculas = [
  { id: 1, titulo: "Avengers" },
  { id: 2, titulo: "Batman" }
];

// LOGIN
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    const token = jwt.sign({ user: username }, SECRET, { expiresIn: '1h' });
    return res.json({ token });
  }

  res.status(401).json({ message: "Credenciales incorrectas" });
});

// GET
app.get('/peliculas', auth, (req, res) => {
  res.json(peliculas);
});

// POST
app.post('/peliculas', auth, (req, res) => {
  const nueva = {
    id: peliculas.length + 1,
    titulo: req.body.titulo
  };
  peliculas.push(nueva);
  res.json(nueva);
});

// PUT
app.put('/peliculas/:id', auth, (req, res) => {
  const peli = peliculas.find(p => p.id == req.params.id);
  if (!peli) return res.status(404).json({ message: "No encontrada" });

  peli.titulo = req.body.titulo;
  res.json(peli);
});

// DELETE
app.delete('/peliculas/:id', auth, (req, res) => {
  peliculas = peliculas.filter(p => p.id != req.params.id);
  res.json({ message: "Eliminada" });
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});