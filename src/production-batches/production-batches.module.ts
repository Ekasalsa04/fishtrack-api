import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProductionBatchesController } from './production-batches.controller.js';
import { ProductionBatchesService } from './production-batches.service.js';
import { ProductionBatch } from './production-batch.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([ProductionBatch])],
  controllers: [ProductionBatchesController],
  providers: [ProductionBatchesService],
})
export class ProductionBatchesModule {}
