const express = require('express');
const path = require('node:path');

const app = express();
const port = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`${req.method} ${req.path} ${res.statusCode}`);
  });
  next();
});

app.use(express.json());

app.get('/', (req, res) => {
  res.vary('Accept');
  if (req.accepts(['text/plain', 'text/html']) === 'text/html') {
    return res.sendFile(path.join(__dirname, 'public', 'index.html'));
  }

  res.type('text').send('My Week 2 API!');
});

app.post('/user', (req, res) => {
  const { name, email } = req.body ?? {};

  if (typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !email.trim()) {
    return res.status(400).json({ error: 'Name and email are required.' });
  }

  res.type('text').send(`Hello, ${name.trim()}!`);
});

app.get('/user/:id', (req, res) => {
  res.type('text').send(`User ${req.params.id} profile`);
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body.' });
  }

  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Internal server error.' : err.message });
});

app.listen(port, () => {
  console.log(`Week 2 API listening on port ${port}`);
});
