import { Test, TestingModule } from '@nestjs/testing';
import { SortingBatchesController } from './sorting-batches.controller.js';

describe('SortingBatchesController', () => {
  let controller: SortingBatchesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SortingBatchesController],
    }).compile();

    controller = module.get<SortingBatchesController>(SortingBatchesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
