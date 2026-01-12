const pool = require("./db");

async function getAll() {
  const { rows } = await pool.query(`
    SELECT 
      p.*,
      c.name AS category_name
    FROM products p
    LEFT JOIN users u ON u.id = p.user_id
    LEFT JOIN categories c ON c.id = p.category_id
    ORDER BY p.id DESC
  `);
  return rows;
}

async function getById(id) {
  const { rows } = await pool.query(`
    SELECT 
      p.*,
      u.username AS seller_username,
      u.email AS seller_email,
      c.name AS category_name
    FROM products p
    LEFT JOIN users u ON u.id = p.user_id
    LEFT JOIN categories c ON c.id = p.category_id
    WHERE p.id = $1
  `, [id]);
  return rows[0];
}

async function create({ title, price, description, image_url, category_id, user_id }) {
  const { rows } = await pool.query(
    `INSERT INTO products (title, price, description, image_url, category_id, user_id)
     VALUES ($1,$2,$3,$4,$5,$6)
     RETURNING *`,
    [title, price, description, image_url, category_id, user_id]
  );
  return rows[0];
}

async function update(id, user_id, { title, price, description, image_url, category_id }) {
  const { rows } = await pool.query(
    `UPDATE products
     SET title=$1, price=$2, description=$3, image_url=$4, category_id=$5
     WHERE id=$6 AND user_id=$7
     RETURNING *`,
    [title, price, description, image_url, category_id, id, user_id]
  );
  return rows[0];
}

async function remove(id, user_id) {
  const result = await pool.query(
    `DELETE FROM products WHERE id=$1 AND user_id=$2`,
    [id, user_id]
  );
  return result.rowCount;
}

module.exports = { getAll, getById, create, update, remove };