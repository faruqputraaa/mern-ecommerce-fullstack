import express from 'express';
import { fetchOrders, buyProduct, cancelOrder, updateOrderStatus, placeCartOrder, fetchUserOrders } from '../controllers/orderController.js';

const router = express.Router();

router.get('/fetch-orders', fetchOrders);
router.post('/buy-product', buyProduct);
router.post('/cancel-order', cancelOrder);
router.put('/update-order-status', updateOrderStatus);
router.post('/place-cart-order', placeCartOrder);
router.get('/fetch-user-orders', fetchUserOrders);

export default router;