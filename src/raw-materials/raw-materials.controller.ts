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

import { RawMaterialsService } from './raw-materials.service.js';
import { CreateRawMaterialDto } from './dto/create-raw-material.dto.js';
import { UpdateRawMaterialDto } from './dto/update-raw-material.dto.js';

@ApiTags('Bahan Baku')
@Controller('raw-materials')
export class RawMaterialsController {
  constructor(
    private readonly rawMaterialsService: RawMaterialsService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Menambahkan bahan baku ikan',
  })
  @ApiResponse({
    status: 201,
    description: 'Bahan baku berhasil ditambahkan',
  })
  create(@Body() createRawMaterialDto: CreateRawMaterialDto) {
    return this.rawMaterialsService.create(createRawMaterialDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Menampilkan semua bahan baku ikan',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil semua data bahan baku',
  })
  findAll() {
    return this.rawMaterialsService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Menampilkan detail bahan baku berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID bahan baku yang ingin dilihat',
  })
  @ApiResponse({
    status: 200,
    description: 'Data bahan baku ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Bahan baku tidak ditemukan',
  })
  findOne(@Param('id') id: string) {
    return this.rawMaterialsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Mengubah data bahan baku berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID bahan baku yang ingin diubah',
  })
  @ApiResponse({
    status: 200,
    description: 'Data bahan baku berhasil diubah',
  })
  @ApiResponse({
    status: 404,
    description: 'Bahan baku tidak ditemukan',
  })
  update(
    @Param('id') id: string,
    @Body() updateRawMaterialDto: UpdateRawMaterialDto,
  ) {
    return this.rawMaterialsService.update(id, updateRawMaterialDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Menghapus bahan baku berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID bahan baku yang ingin dihapus',
  })
  @ApiResponse({
    status: 200,
    description: 'Bahan baku berhasil dihapus',
  })
  @ApiResponse({
    status: 404,
    description: 'Bahan baku tidak ditemukan',
  })
  remove(@Param('id') id: string) {
    return this.rawMaterialsService.remove(id);
  }
}