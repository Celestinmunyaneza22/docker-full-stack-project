// const express = require('express');
// const app = express();
// const PORT = 5000;

// app.get('/', (req, res) => {
//   res.send('Hello World from the E-Health backend!');
// });

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

const express = require('express');
const { Pool } = require('pg');
const app = express();
const PORT = 5000;

// Create a PostgreSQL connection pool
const pool = new Pool({
  user: process.env.DB_USER || 'ehealth_user',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'ehealth',
  password: process.env.DB_PASSWORD || 'secret',
  port: 5432,
});

// Default route
app.get('/', (req, res) => {
  res.send('Hello World from the E-Health backend!');
});

// DB test route
app.get('/db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.send(`Database connected! Server time: ${result.rows[0].now}`);
  } catch (err) {
    console.error('DB connection error:', err);
    res.status(500).send('Database connection failed.');
  }
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});