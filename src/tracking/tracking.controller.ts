import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

import { TrackingService } from './tracking.service.js';

@ApiTags('Tracking')
@Controller('tracking')
export class TrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @Get(':productionBatchId')
  @ApiOperation({
    summary: 'Melacak perjalanan bahan baku hingga menjadi produk',
    description:
      'Menampilkan informasi supplier, bahan baku, penerimaan, penyortiran, produksi, dan produk berdasarkan ID produksi.',
  })
  @ApiParam({
    name: 'productionBatchId',
    description: 'ID produksi yang ingin dilacak',
  })
  @ApiResponse({
    status: 200,
    description: 'Data pelacakan berhasil ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Data produksi tidak ditemukan',
  })
  findTracking(
    @Param('productionBatchId', ParseUUIDPipe)
    productionBatchId: string,
  ) {
    return this.trackingService.findTracking(productionBatchId);
  }
}
