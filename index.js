const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const characters = [
  { id: 1, name: 'Aatrox', role: 'Jungle', difficulty: 'Hard' },
  { id: 2, name: 'Fiora', role: 'Top Lane', difficulty: 'Hard' },
  { id: 3, name: 'Ahri', role: 'Mid Lane', difficulty: 'Average' },
  { id: 4, name: 'Aphelios', role: 'Bot Lane', difficulty: 'Severe' },
  { id: 5, name: 'Alistar', role: 'Support', difficulty: 'Average' },
];

app.get('/characters', (req, res) => {
  res.json(characters);
});

app.get('/characters/:id', (req, res) => {
  const item = characters.find((c) => c.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

app.post('/characters', (req, res) => {
  const { name, role, difficulty } = req.body;

  if (!name || !role || !difficulty) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  const newChar = {
    id: Date.now(),
    name,
    role,
    difficulty,
  };

  characters.push(newChar);
  res.status(201).json(newChar);
});

app.put('/characters/:id', (req, res) => {
  const item = characters.find((c) => c.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: 'Not found' });

  const { name, role, difficulty } = req.body;

  if (name) item.name = name;
  if (role) item.role = role;
  if (difficulty) item.difficulty = difficulty;

  res.json(item);
});

app.delete('/characters/:id', (req, res) => {
  const index = characters.findIndex((c) => c.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Not found' });

  characters.splice(index, 1);
  res.json({ message: 'Deleted' });
});

app.get('/characters/role/:role', (req, res) => {
  res.json(
    characters.filter(
      (c) => c.role.toLowerCase() === req.params.role.toLowerCase()
    )
  );
});

app.get('/search', (req, res) => {
  const name = (req.query.name || '').toLowerCase();
  res.json(characters.filter((c) => c.name.toLowerCase().includes(name)));
});

app.get('/random', (req, res) => {
  res.json(characters[Math.floor(Math.random() * characters.length)]);
});

app.get('/stats', (req, res) => {
  const stats = {};
  characters.forEach((c) => {
    stats[c.role] = (stats[c.role] || 0) + 1;
  });
  res.json(stats);
});

app.get('/top-characters', (req, res) => {
  res.json(characters.slice(0, 3));
});

app.get('/health', (req, res) => {
  res.json({ status: 'API running' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
