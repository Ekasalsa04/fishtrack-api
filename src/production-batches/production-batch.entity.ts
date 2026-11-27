import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('production_batches')
export class ProductionBatch {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'production_code', length: 30, unique: true })
  productionCode: string;

  @Column({ name: 'sorting_batch_id', type: 'uuid' })
  sortingBatchId: string;

  @Column({ name: 'product_id', type: 'uuid' })
  productId: string;

  @Column({ name: 'quantity_used', type: 'decimal', precision: 12, scale: 2 })
  quantityUsed: number;

  @Column({
    name: 'quantity_produced',
    type: 'decimal',
    precision: 12,
    scale: 2,
  })
  quantityProduced: number;

  @Column({ name: 'production_date', type: 'date' })
  productionDate: Date;

  @Column({ length: 20 })
  status: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
