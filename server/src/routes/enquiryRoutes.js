import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { createEnquiry } from '../controllers/enquiryController.js';
const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false, message: { message: 'Too many enquiries. Please try again in 15 minutes.' } });
router.post('/enquiries', limiter, createEnquiry);
export default router;
