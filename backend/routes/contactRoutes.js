import express from 'express';
import { submitContact, getMessages } from '../controllers/contactController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', submitContact);
router.get('/', authMiddleware, getMessages);

export default router;
