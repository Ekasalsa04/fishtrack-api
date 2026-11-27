import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SortingBatchesController } from './sorting-batches.controller.js';
import { SortingBatchesService } from './sorting-batches.service.js';
import { SortingBatch } from './sorting-batch.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([SortingBatch])],
  controllers: [SortingBatchesController],
  providers: [SortingBatchesService],
})
export class SortingBatchesModule {}