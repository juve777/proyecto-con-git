import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import { initDB } from './db/config';
import barcodeRoutes from './routes/barcodeRoutes';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use('/api/barcode', barcodeRoutes);

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
  });
});