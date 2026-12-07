const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: parse JSON and form data into req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.send('Express server is slowly running');
});

// Routes
app.get('/Signup', (req, res) => {
  res.send('Express server is signup running');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/echo', (req, res) => {
  res.json({ received: req.body ?? null });
});

// 404: runs when no route above matches
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler: must have 4 parameters
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: status < 500 ? err.message : 'Internal server error',
  });
});

app.listen(PORT, (error) => {
  if (error) throw error; // e.g. port already in use (Express 5)
  console.log(`Server running on http://localhost:${PORT}`);
});