import { Sequelize } from 'sequelize-typescript';
import { BarcodeScan } from '../models/BarcodeScan';

export const sequelize = new Sequelize({
  database: 'barcode_db',
  username: 'barcode_user',
  password: '1234',
  host: 'localhost',
  dialect: 'postgres',
  models: [BarcodeScan],
  logging: false
});

export async function initDB() {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connected');
    await sequelize.sync({ alter: true });
    console.log('✅ Models synchronized');
  } catch (error) {
    console.error('❌ DB Error:', error);
  }
}