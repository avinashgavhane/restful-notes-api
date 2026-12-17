const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory storage for notes
let notes = [
  { id: 1, title: 'Welcome Note', content: 'First note stored in memory.' }
];
let nextId = 2;

// GET /notes - Retrieve all notes
app.get('/notes', (req, res) => {
  res.status(200).json(notes);
});

// GET /notes/:id - Retrieve a single note by ID
app.get('/notes/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  res.status(200).json(note);
});

// POST /notes - Create a new note
app.post('/notes', (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const newNote = {
    id: nextId++,
    title: title.trim(),
    content: content.trim()
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// PUT /notes/:id - Update an existing note
app.put('/notes/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const { title, content } = req.body;
  if (!title && !content) {
    return res.status(400).json({ error: 'Provide title or content to update' });
  }

  if (title) note.title = title.trim();
  if (content) note.content = content.trim();

  res.status(200).json(note);
});

// DELETE /notes/:id - Delete a note by ID
app.delete('/notes/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const deletedNote = notes.splice(index, 1)[0];
  res.status(200).json({ message: 'Note deleted', note: deletedNote });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Notes API running on port ${PORT}`);
});

module.exports = app;
