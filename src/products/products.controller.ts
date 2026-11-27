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

import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@ApiTags('Produk')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({
    summary: 'Menambahkan produk hasil perikanan',
  })
  @ApiResponse({
    status: 201,
    description: 'Produk berhasil ditambahkan',
  })
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Menampilkan semua produk',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil semua data produk',
  })
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Menampilkan detail produk berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID produk yang ingin dilihat',
  })
  @ApiResponse({
    status: 200,
    description: 'Data produk ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Produk tidak ditemukan',
  })
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Mengubah data produk berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID produk yang ingin diubah',
  })
  @ApiResponse({
    status: 200,
    description: 'Data produk berhasil diubah',
  })
  @ApiResponse({
    status: 404,
    description: 'Produk tidak ditemukan',
  })
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Menghapus produk berdasarkan ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID produk yang ingin dihapus',
  })
  @ApiResponse({
    status: 200,
    description: 'Produk berhasil dihapus',
  })
  @ApiResponse({
    status: 404,
    description: 'Produk tidak ditemukan',
  })
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}
