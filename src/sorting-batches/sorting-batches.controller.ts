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

import { SortingBatchesService } from './sorting-batches.service.js';
import { CreateSortingBatchDto } from './dto/create-sorting-batch.dto.js';
import { UpdateSortingBatchDto } from './dto/update-sorting-batch.dto.js';

@ApiTags('Sorting Bahan Baku')
@Controller('sorting-batches')
export class SortingBatchesController {
  constructor(
    private readonly sortingBatchesService: SortingBatchesService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Menambahkan data hasil sorting bahan baku',
  })
  @ApiResponse({
    status: 201,
    description: 'Data sorting berhasil ditambahkan',
  })
  create(@Body() createSortingBatchDto: CreateSortingBatchDto) {
    return this.sortingBatchesService.create(createSortingBatchDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Menampilkan semua data sorting',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil semua data sorting',
  })
  findAll() {
    return this.sortingBatchesService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Menampilkan detail sorting berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID sorting yang ingin dilihat',
  })
  @ApiResponse({
    status: 200,
    description: 'Data sorting ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Data sorting tidak ditemukan',
  })
  findOne(@Param('id') id: string) {
    return this.sortingBatchesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Mengubah data sorting berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID sorting yang ingin diubah',
  })
  @ApiResponse({
    status: 200,
    description: 'Data sorting berhasil diubah',
  })
  @ApiResponse({
    status: 404,
    description: 'Data sorting tidak ditemukan',
  })
  update(
    @Param('id') id: string,
    @Body() updateSortingBatchDto: UpdateSortingBatchDto,
  ) {
    return this.sortingBatchesService.update(
      id,
      updateSortingBatchDto,
    );
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Menghapus data sorting berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID sorting yang ingin dihapus',
  })
  @ApiResponse({
    status: 200,
    description: 'Data sorting berhasil dihapus',
  })
  @ApiResponse({
    status: 404,
    description: 'Data sorting tidak ditemukan',
  })
  remove(@Param('id') id: string) {
    return this.sortingBatchesService.remove(id);
  }
}