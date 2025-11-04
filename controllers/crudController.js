import pool from "../config/db.js";

// GET ALL
export const getItems = async (req, res) => {
  const result = await pool.query("SELECT * FROM items ORDER BY id DESC");
  res.json(result.rows);
};

// ADD
export const addItem = async (req, res) => {
  const { title, description } = req.body;

  await pool.query("INSERT INTO items(title, description) VALUES ($1,$2)", [
    title,
    description,
  ]);

  res.json({ message: "Item ditambahkan" });
};

// UPDATE
export const updateItem = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  await pool.query(
    "UPDATE items SET title=$1, description=$2 WHERE id=$3",
    [title, description, id]
  );

  res.jso ({ message: "Item diupdate" });
};

// DELETE
export const deleteItem = async (req, res) => {
  const { id } = req.params;

  await pool.query("DELETE FROM items WHERE id=$1", [id]);

  res.json({ message: "Item dihapus" });
};
