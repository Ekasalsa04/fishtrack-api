import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

import { ProductionBatchesService } from './production-batches.service.js';
import { CreateProductionBatchDto } from './dto/create-production-batch.dto.js';
import { UpdateProductionBatchDto } from './dto/update-production-batch.dto.js';

@ApiTags('Produksi')
@Controller('production-batches')
export class ProductionBatchesController {
  constructor(
    private readonly productionBatchesService: ProductionBatchesService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Menambahkan data produksi',
    description: 'Digunakan untuk mencatat proses produksi hasil perikanan.',
  })
  @ApiResponse({
    status: 201,
    description: 'Data produksi berhasil ditambahkan',
  })
  create(@Body() createProductionBatchDto: CreateProductionBatchDto) {
    return this.productionBatchesService.create(createProductionBatchDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Menampilkan semua data produksi',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil semua data produksi',
  })
  findAll() {
    return this.productionBatchesService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Menampilkan detail produksi berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID produksi yang ingin dilihat',
  })
  @ApiResponse({
    status: 200,
    description: 'Data produksi ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Data produksi tidak ditemukan',
  })
  findOne(@Param('id') id: string) {
    return this.productionBatchesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Mengubah data produksi berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID produksi yang ingin diubah',
  })
  @ApiResponse({
    status: 200,
    description: 'Data produksi berhasil diubah',
  })
  @ApiResponse({
    status: 404,
    description: 'Data produksi tidak ditemukan',
  })
  update(
    @Param('id') id: string,
    @Body() updateProductionBatchDto: UpdateProductionBatchDto,
  ) {
    return this.productionBatchesService.update(id, updateProductionBatchDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Menghapus data produksi berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID produksi yang ingin dihapus',
  })
  @ApiResponse({
    status: 200,
    description: 'Data produksi berhasil dihapus',
  })
  @ApiResponse({
    status: 404,
    description: 'Data produksi tidak ditemukan',
  })
  remove(@Param('id') id: string) {
    return this.productionBatchesService.remove(id);
  }
}
