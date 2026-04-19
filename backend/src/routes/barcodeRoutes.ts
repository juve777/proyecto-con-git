import { Router } from 'express';
import { BarcodeController } from '../controllers/BarcodeController';

const router = Router();
const barcodeController = new BarcodeController();

router.post('/scan', (req, res) => barcodeController.createScan(req, res));

export default router;