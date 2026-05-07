import express from 'express';
import { fetchBanner, updateBanner } from '../controllers/adminController.js';

const router = express.Router();

router.get('/banner', fetchBanner);
router.post('/banner', updateBanner);

export default router;