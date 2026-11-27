import { Test, TestingModule } from '@nestjs/testing';
import { SortingBatchesService } from './sorting-batches.service.js';

describe('SortingBatchesService', () => {
  let service: SortingBatchesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SortingBatchesService],
    }).compile();

    service = module.get<SortingBatchesService>(SortingBatchesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
