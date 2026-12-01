import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { products } from '../data/products.js';
import { categories } from '../data/categories.js';
// Insert missing entries only; never overwrite existing catalogue edits.
export async function seedCatalogue() {
  await Promise.all([Product.init(), Category.init()]);
  for (const [sortOrder, product] of products.entries()) {
    await Product.updateOne({ slug: product.slug }, { $setOnInsert: { ...product, sortOrder, createdAt: new Date(), updatedAt: new Date() } }, { upsert: true, runValidators: true, timestamps: false, setDefaultsOnInsert: true });
  }
  for (const [sortOrder, category] of categories.entries()) {
    await Category.updateOne({ name: category.name }, { $setOnInsert: { ...category, sortOrder, createdAt: new Date(), updatedAt: new Date() } }, { upsert: true, runValidators: true, timestamps: false, setDefaultsOnInsert: true });
  }
}
