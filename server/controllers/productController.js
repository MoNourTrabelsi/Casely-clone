const db = require('../config/db');

exports.getAllProducts = async (req, res) => {
  try {
    const [products] = await db.query('SELECT * FROM products');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const [product] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (product.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product[0]);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createProduct = async (req, res) => {
  const { name, description, price, category, case_type, stock } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO products (name, description, price, category, case_type, stock) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, price, category, case_type, stock]
    );
    res.status(201).json({ id: result.insertId, message: 'Product created' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};