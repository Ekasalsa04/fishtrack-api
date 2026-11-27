import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('receipts')
export class Receipt {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'receipt_code', length: 30, unique: true })
  receiptCode: string;

  @Column({ name: 'raw_material_id', type: 'uuid' })
  rawMaterialId: string;

  @Column({ name: 'received_quantity', type: 'decimal', precision: 12, scale: 2 })
  receivedQuantity: number;

  @Column({ name: 'received_at', type: 'timestamp' })
  receivedAt: Date;

  @Column({ length: 20 })
  status: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}