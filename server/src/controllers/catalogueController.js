import Product from '../models/Product.js';
import Category from '../models/Category.js';
const publicFields = '-__v -createdAt -updatedAt -_id';
export async function listProducts(req,res) { res.json(await Product.find().select(publicFields).sort({ sortOrder: 1, slug: 1 }).lean()); }
export async function productDetail(req,res) {
  const { slug } = req.params;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) return res.status(404).json({ message: 'Product not found.' });
  const product = await Product.findOne({ slug }).select(publicFields).lean();
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  res.json(product);
}
export async function listCategories(req,res) { res.json(await Category.find().select(publicFields).sort({ sortOrder: 1, name: 1 }).lean()); }
