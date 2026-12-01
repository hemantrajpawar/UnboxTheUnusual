import { Router } from 'express';
import { listProducts, productDetail, listCategories } from '../controllers/catalogueController.js';
const router = Router();
router.get('/products', listProducts);
router.get('/products/:slug', productDetail);
router.get('/categories', listCategories);
export default router;
