const pool = require("./db");

async function getAll() {
  const { rows } = await pool.query("SELECT * FROM categories ORDER BY id ASC");
  return rows;
}

module.exports = { getAll };