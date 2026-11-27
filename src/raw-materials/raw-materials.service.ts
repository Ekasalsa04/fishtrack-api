import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { RawMaterial } from './raw-material.entity.js';
import { CreateRawMaterialDto } from './dto/create-raw-material.dto.js';
import { UpdateRawMaterialDto } from './dto/update-raw-material.dto.js';

@Injectable()
export class RawMaterialsService {
  constructor(
    @InjectRepository(RawMaterial)
    private readonly rawMaterialRepository: Repository<RawMaterial>,
  ) {}

  async create(
    createRawMaterialDto: CreateRawMaterialDto,
  ): Promise<RawMaterial> {
    const rawMaterial = this.rawMaterialRepository.create({
      supplierId: createRawMaterialDto.supplierId,
      fishType: createRawMaterialDto.fishType,
      quantity: createRawMaterialDto.quantity,
      unit: createRawMaterialDto.unit,
      quality: createRawMaterialDto.quality,
      harvestDate: createRawMaterialDto.harvestDate
        ? new Date(createRawMaterialDto.harvestDate)
        : undefined,
    });

    return await this.rawMaterialRepository.save(rawMaterial);
  }

  async findAll(): Promise<RawMaterial[]> {
    return await this.rawMaterialRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string): Promise<RawMaterial> {
    const rawMaterial = await this.rawMaterialRepository.findOne({
      where: { id },
    });

    if (!rawMaterial) {
      throw new NotFoundException('Bahan baku tidak ditemukan');
    }

    return rawMaterial;
  }

  async update(
    id: string,
    updateRawMaterialDto: UpdateRawMaterialDto,
  ): Promise<RawMaterial> {
    const rawMaterial = await this.findOne(id);

    Object.assign(rawMaterial, updateRawMaterialDto);

    if (updateRawMaterialDto.harvestDate) {
      rawMaterial.harvestDate = new Date(
        updateRawMaterialDto.harvestDate,
      );
    }

    return await this.rawMaterialRepository.save(rawMaterial);
  }

  async remove(id: string): Promise<void> {
    const rawMaterial = await this.findOne(id);

    await this.rawMaterialRepository.remove(rawMaterial);
  }
}