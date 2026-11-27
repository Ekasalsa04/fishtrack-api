import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProductionBatch } from './production-batch.entity.js';
import { CreateProductionBatchDto } from './dto/create-production-batch.dto.js';
import { UpdateProductionBatchDto } from './dto/update-production-batch.dto.js';

@Injectable()
export class ProductionBatchesService {
  constructor(
    @InjectRepository(ProductionBatch)
    private readonly productionBatchRepository: Repository<ProductionBatch>,
  ) {}

  async create(
    createProductionBatchDto: CreateProductionBatchDto,
  ): Promise<ProductionBatch> {
    const existingBatch = await this.productionBatchRepository.findOne({
      where: {
        productionCode: createProductionBatchDto.productionCode,
      },
    });

    if (existingBatch) {
      throw new ConflictException('Kode produksi sudah terdaftar');
    }

    const productionBatch = this.productionBatchRepository.create({
      ...createProductionBatchDto,
      productionDate: new Date(createProductionBatchDto.productionDate),
    });

    return await this.productionBatchRepository.save(productionBatch);
  }

  async findAll(): Promise<ProductionBatch[]> {
    return await this.productionBatchRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string): Promise<ProductionBatch> {
    const productionBatch = await this.productionBatchRepository.findOne({
      where: { id },
    });

    if (!productionBatch) {
      throw new NotFoundException('Data produksi tidak ditemukan');
    }

    return productionBatch;
  }

  async update(
    id: string,
    updateProductionBatchDto: UpdateProductionBatchDto,
  ): Promise<ProductionBatch> {
    const productionBatch = await this.findOne(id);

    if (updateProductionBatchDto.productionCode) {
      const existingBatch = await this.productionBatchRepository.findOne({
        where: {
          productionCode: updateProductionBatchDto.productionCode,
        },
      });

      if (existingBatch && existingBatch.id !== id) {
        throw new ConflictException('Kode produksi sudah digunakan');
      }
    }

    Object.assign(productionBatch, updateProductionBatchDto);

    if (updateProductionBatchDto.productionDate) {
      productionBatch.productionDate = new Date(
        updateProductionBatchDto.productionDate,
      );
    }

    return await this.productionBatchRepository.save(productionBatch);
  }

  async remove(id: string): Promise<void> {
    const productionBatch = await this.findOne(id);

    await this.productionBatchRepository.remove(productionBatch);
  }
}
