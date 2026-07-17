require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Custom middleware to log every incoming request (Bonus)
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

// Apply middleware
app.use(express.json());
app.use(requestLogger);

// GET route for /
app.get('/', (req, res) => {
  res.json({ message: 'My Week 2 API!' });
});

// POST route for /user
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email fields are required' });
  }

  res.json({ message: `Hello, ${name}!` });
});

// GET route for /user/:id
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `User ${id} profile` });
});

// Serve static HTML page (after API routes so they take priority)
app.use(express.static(path.join(__dirname, 'public')));

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
