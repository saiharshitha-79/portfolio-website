import express from 'express';
import { getCertifications, addCertification, deleteCertification } from '../controllers/certificationController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getCertifications);
router.post('/', authMiddleware, addCertification);
router.delete('/:id', authMiddleware, deleteCertification);

export default router;
