import { Table, Column, Model, DataType, CreatedAt } from 'sequelize-typescript';

@Table({ tableName: 'barcode_scans', timestamps: true })
export class BarcodeScan extends Model {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true
  })
  id!: number;

  @Column({
    type: DataType.STRING(255),
    allowNull: false
  })
  barcode!: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false
  })
  format!: string; // ej: CODE_128, QR_CODE, etc.

  @Column({
    type: DataType.JSONB,
    allowNull: true
  })
  metadata!: object;

  @CreatedAt
  @Column({ field: 'scanned_at' })
  scannedAt!: Date;
}