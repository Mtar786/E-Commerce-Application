import dbConnect from '../../lib/db';
import Product from '../../models/Product';

/*
 * API route for managing products.  Supports:
 *  - GET: return a JSON array of all products
 *  - POST: create a new product (expects a JSON body)
 * Any other HTTP method returns a 405 (method not allowed).
 */
export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    try {
      const products = await Product.find({});
      return res.status(200).json(products);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const { name, description, price, imageUrl } = req.body;
      const product = new Product({ name, description, price, imageUrl });
      const saved = await product.save();
      return res.status(201).json(saved);
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  }

  // Method not allowed
  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
