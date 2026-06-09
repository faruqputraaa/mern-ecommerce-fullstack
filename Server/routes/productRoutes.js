import express from 'express';
import {
  fetchProducts,
  fetchProductDetails,
  fetchCategories,
  addNewProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';

import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/fetch-products', fetchProducts);
router.get('/fetch-product-details/:id', fetchProductDetails);
router.get('/fetch-categories', fetchCategories);

router.post(
  '/add-product',
  upload.fields([
    { name: 'mainImg', maxCount: 1 },
    { name: 'carousel', maxCount: 10 }
  ]),
  addNewProduct
);

router.put(
  '/update-product/:id',
  upload.fields([
    { name: 'mainImg', maxCount: 1 },
    { name: 'carousel', maxCount: 10 }
  ]),
  updateProduct
);

router.delete('/delete-product/:id', deleteProduct);

export default router;