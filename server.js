const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('.')); // sirve tus HTML

// Conexión a PostgreSQL
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'bbva',       // tu base de datos
  user: 'postgres',          // tu usuario pgAdmin
  password: 'Yamatog0', // tu contraseña
});

// Endpoint de login
app.post('/api/login', async (req, res) => {
  const { numero_tarjeta } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM usuarios WHERE numero_tarjeta = $1',
      [numero_tarjeta]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Tarjeta no encontrada' });
    }

    res.json({ success: true, usuario: result.rows[0] });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));