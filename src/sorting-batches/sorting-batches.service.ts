import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SortingBatch } from './sorting-batch.entity.js';
import { CreateSortingBatchDto } from './dto/create-sorting-batch.dto.js';
import { UpdateSortingBatchDto } from './dto/update-sorting-batch.dto.js';

@Injectable()
export class SortingBatchesService {
  constructor(
    @InjectRepository(SortingBatch)
    private readonly sortingBatchRepository: Repository<SortingBatch>,
  ) {}

  async create(
    createSortingBatchDto: CreateSortingBatchDto,
  ): Promise<SortingBatch> {
    const sortingBatch = this.sortingBatchRepository.create({
      receiptId: createSortingBatchDto.receiptId,
      grade: createSortingBatchDto.grade,
      quantity: createSortingBatchDto.quantity,
      sortedAt: new Date(createSortingBatchDto.sortedAt),
      notes: createSortingBatchDto.notes,
    });

    return await this.sortingBatchRepository.save(sortingBatch);
  }

  async findAll(): Promise<SortingBatch[]> {
    return await this.sortingBatchRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string): Promise<SortingBatch> {
    const sortingBatch = await this.sortingBatchRepository.findOne({
      where: { id },
    });

    if (!sortingBatch) {
      throw new NotFoundException(
        'Data sorting tidak ditemukan',
      );
    }

    return sortingBatch;
  }

  async update(
    id: string,
    updateSortingBatchDto: UpdateSortingBatchDto,
  ): Promise<SortingBatch> {
    const sortingBatch = await this.findOne(id);

    Object.assign(sortingBatch, updateSortingBatchDto);

    if (updateSortingBatchDto.sortedAt) {
      sortingBatch.sortedAt = new Date(
        updateSortingBatchDto.sortedAt,
      );
    }

    return await this.sortingBatchRepository.save(sortingBatch);
  }

  async remove(id: string): Promise<void> {
    const sortingBatch = await this.findOne(id);

    await this.sortingBatchRepository.remove(sortingBatch);
  }
}