const pool = require('../config/db.config');

async function createTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS usuarios (
      id        SERIAL PRIMARY KEY,
      email     VARCHAR(255) UNIQUE NOT NULL,
      password  VARCHAR(255) NOT NULL,
      rol       VARCHAR(50)  NOT NULL DEFAULT 'usuario',
      creado_en TIMESTAMP    NOT NULL DEFAULT NOW()
    );
  `;
  await pool.query(query);
  console.log('Tabla usuarios lista');
}

async function findByEmail(email) {
  const result = await pool.query(
    'SELECT * FROM usuarios WHERE email = $1',
    [email]
  );
  return result.rows[0] || null;
}

async function create({ email, password, rol = 'usuario' }) {
  const result = await pool.query(
    'INSERT INTO usuarios (email, password, rol) VALUES ($1, $2, $3) RETURNING id, email, rol, creado_en',
    [email, password, rol]
  );
  return result.rows[0];
}

module.exports = { createTable, findByEmail, create };
