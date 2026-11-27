import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { ReceiptsService } from './receipts.service.js';
import { CreateReceiptDto } from './dto/create-receipt.dto.js';
import { UpdateReceiptDto } from './dto/update-receipt.dto.js';

@ApiTags('Penerimaan Bahan Baku')
@Controller('receipts')
export class ReceiptsController {
  constructor(
    private readonly receiptsService: ReceiptsService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Menambahkan data penerimaan bahan baku',
  })
  @ApiResponse({
    status: 201,
    description: 'Data penerimaan berhasil ditambahkan',
  })
  create(@Body() createReceiptDto: CreateReceiptDto) {
    return this.receiptsService.create(createReceiptDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Menampilkan semua data penerimaan bahan baku',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil semua data penerimaan',
  })
  findAll() {
    return this.receiptsService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Menampilkan detail penerimaan berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID penerimaan yang ingin dilihat',
  })
  @ApiResponse({
    status: 200,
    description: 'Data penerimaan ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Data penerimaan tidak ditemukan',
  })
  findOne(@Param('id') id: string) {
    return this.receiptsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Mengubah data penerimaan berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID penerimaan yang ingin diubah',
  })
  @ApiResponse({
    status: 200,
    description: 'Data penerimaan berhasil diubah',
  })
  @ApiResponse({
    status: 404,
    description: 'Data penerimaan tidak ditemukan',
  })
  update(
    @Param('id') id: string,
    @Body() updateReceiptDto: UpdateReceiptDto,
  ) {
    return this.receiptsService.update(id, updateReceiptDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Menghapus data penerimaan berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID penerimaan yang ingin dihapus',
  })
  @ApiResponse({
    status: 200,
    description: 'Data penerimaan berhasil dihapus',
  })
  @ApiResponse({
    status: 404,
    description: 'Data penerimaan tidak ditemukan',
  })
  remove(@Param('id') id: string) {
    return this.receiptsService.remove(id);
  }
}