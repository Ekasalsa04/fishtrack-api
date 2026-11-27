import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProductionBatch } from '../production-batches/production-batch.entity.js';
import { SortingBatch } from '../sorting-batches/sorting-batch.entity.js';
import { Receipt } from '../receipts/receipt.entity.js';
import { RawMaterial } from '../raw-materials/raw-material.entity.js';
import { Supplier } from '../suppliers/supplier.entity.js';
import { Product } from '../products/product.entity.js';

@Injectable()
export class TrackingService {
  constructor(
    @InjectRepository(ProductionBatch)
    private readonly productionRepository: Repository<ProductionBatch>,
    @InjectRepository(SortingBatch)
    private readonly sortingRepository: Repository<SortingBatch>,
    @InjectRepository(Receipt)
    private readonly receiptRepository: Repository<Receipt>,
    @InjectRepository(RawMaterial)
    private readonly rawMaterialRepository: Repository<RawMaterial>,
    @InjectRepository(Supplier)
    private readonly supplierRepository: Repository<Supplier>,
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async findTracking(productionBatchId: string) {
    const production = await this.productionRepository.findOne({
      where: { id: productionBatchId },
    });

    if (!production) {
      throw new NotFoundException('Data produksi tidak ditemukan');
    }

    const sorting = await this.sortingRepository.findOne({
      where: { id: production.sortingBatchId },
    });

    if (!sorting) {
      throw new NotFoundException('Data penyortiran tidak ditemukan');
    }

    const receipt = await this.receiptRepository.findOne({
      where: { id: sorting.receiptId },
    });

    if (!receipt) {
      throw new NotFoundException('Data penerimaan tidak ditemukan');
    }

    const rawMaterial = await this.rawMaterialRepository.findOne({
      where: { id: receipt.rawMaterialId },
    });

    if (!rawMaterial) {
      throw new NotFoundException('Data bahan baku tidak ditemukan');
    }

    const supplier = await this.supplierRepository.findOne({
      where: { id: rawMaterial.supplierId },
    });

    const product = await this.productRepository.findOne({
      where: { id: production.productId },
    });

    return {
      informasiSupplier: supplier,
      informasiBahanBaku: rawMaterial,
      informasiPenerimaan: receipt,
      informasiPenyortiran: sorting,
      informasiProduksi: production,
      informasiProduk: product,
    };
  }
}
