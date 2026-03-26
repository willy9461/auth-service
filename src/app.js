require('dotenv').config();
const express = require('express');
const authRoutes = require('./routes/auth.routes');
const { createTable } = require('./models/user.model');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ service: 'auth', status: 'ok' });
});

app.use('/api/auth', authRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.method} ${req.path} no encontrada` });
});

async function start() {
  await createTable();
  app.listen(PORT, () => {
    console.log(`Auth Service corriendo en http://localhost:${PORT}`);
  });
}

start();
