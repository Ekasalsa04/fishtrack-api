import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Receipt } from './receipt.entity.js';
import { CreateReceiptDto } from './dto/create-receipt.dto.js';
import { UpdateReceiptDto } from './dto/update-receipt.dto.js';

@Injectable()
export class ReceiptsService {
  constructor(
    @InjectRepository(Receipt)
    private readonly receiptRepository: Repository<Receipt>,
  ) {}

  async create(createReceiptDto: CreateReceiptDto): Promise<Receipt> {
    const existingReceipt = await this.receiptRepository.findOne({
      where: {
        receiptCode: createReceiptDto.receiptCode,
      },
    });

    if (existingReceipt) {
      throw new ConflictException(
        'Kode penerimaan sudah terdaftar',
      );
    }

    const receipt = this.receiptRepository.create({
      receiptCode: createReceiptDto.receiptCode,
      rawMaterialId: createReceiptDto.rawMaterialId,
      receivedQuantity: createReceiptDto.receivedQuantity,
      receivedAt: new Date(createReceiptDto.receivedAt),
      status: createReceiptDto.status,
      notes: createReceiptDto.notes,
    });

    return await this.receiptRepository.save(receipt);
  }

  async findAll(): Promise<Receipt[]> {
    return await this.receiptRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string): Promise<Receipt> {
    const receipt = await this.receiptRepository.findOne({
      where: { id },
    });

    if (!receipt) {
      throw new NotFoundException(
        'Data penerimaan tidak ditemukan',
      );
    }

    return receipt;
  }

  async update(
    id: string,
    updateReceiptDto: UpdateReceiptDto,
  ): Promise<Receipt> {
    const receipt = await this.findOne(id);

    if (updateReceiptDto.receiptCode) {
      const existingReceipt = await this.receiptRepository.findOne({
        where: {
          receiptCode: updateReceiptDto.receiptCode,
        },
      });

      if (existingReceipt && existingReceipt.id !== id) {
        throw new ConflictException(
          'Kode penerimaan sudah digunakan',
        );
      }
    }

    Object.assign(receipt, updateReceiptDto);

    if (updateReceiptDto.receivedAt) {
      receipt.receivedAt = new Date(
        updateReceiptDto.receivedAt,
      );
    }

    return await this.receiptRepository.save(receipt);
  }

  async remove(id: string): Promise<void> {
    const receipt = await this.findOne(id);

    await this.receiptRepository.remove(receipt);
  }
}