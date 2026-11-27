import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TrackingController } from './tracking.controller.js';
import { TrackingService } from './tracking.service.js';

import { ProductionBatch } from '../production-batches/production-batch.entity.js';
import { SortingBatch } from '../sorting-batches/sorting-batch.entity.js';
import { Receipt } from '../receipts/receipt.entity.js';
import { RawMaterial } from '../raw-materials/raw-material.entity.js';
import { Supplier } from '../suppliers/supplier.entity.js';
import { Product } from '../products/product.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductionBatch,
      SortingBatch,
      Receipt,
      RawMaterial,
      Supplier,
      Product,
    ]),
  ],
  controllers: [TrackingController],
  providers: [TrackingService],
})
export class TrackingModule {}
