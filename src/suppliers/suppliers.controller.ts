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

import { SuppliersService } from './suppliers.service.js';
import { CreateSupplierDto } from './dto/create-supplier.dto.js';
import { UpdateSupplierDto } from './dto/update-supplier.dto.js';

@ApiTags('Supplier')
@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  @Post()
  @ApiOperation({
    summary: 'Menambahkan supplier',
  })
  @ApiResponse({
    status: 201,
    description: 'Supplier berhasil ditambahkan',
  })
  create(@Body() createSupplierDto: CreateSupplierDto) {
    return this.suppliersService.create(createSupplierDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Menampilkan semua supplier',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil semua data supplier',
  })
  findAll() {
    return this.suppliersService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Menampilkan detail supplier berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID supplier yang ingin dilihat',
  })
  @ApiResponse({
    status: 200,
    description: 'Data supplier ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Supplier tidak ditemukan',
  })
  findOne(@Param('id') id: string) {
    return this.suppliersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Mengubah data supplier berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID supplier yang ingin diubah',
  })
  @ApiResponse({
    status: 200,
    description: 'Data supplier berhasil diubah',
  })
  @ApiResponse({
    status: 404,
    description: 'Supplier tidak ditemukan',
  })
  update(
    @Param('id') id: string,
    @Body() updateSupplierDto: UpdateSupplierDto,
  ) {
    return this.suppliersService.update(id, updateSupplierDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Menghapus supplier berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID supplier yang ingin dihapus',
  })
  @ApiResponse({
    status: 200,
    description: 'Supplier berhasil dihapus',
  })
  @ApiResponse({
    status: 404,
    description: 'Supplier tidak ditemukan',
  })
  remove(@Param('id') id: string) {
    return this.suppliersService.remove(id);
  }
}
