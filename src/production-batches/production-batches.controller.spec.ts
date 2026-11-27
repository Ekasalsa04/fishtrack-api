import { Test, TestingModule } from '@nestjs/testing';
import { ProductionBatchesController } from './production-batches.controller.js';

describe('ProductionBatchesController', () => {
  let controller: ProductionBatchesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductionBatchesController],
    }).compile();

    controller = module.get<ProductionBatchesController>(ProductionBatchesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
