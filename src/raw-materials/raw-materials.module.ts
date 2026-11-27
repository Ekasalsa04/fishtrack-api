import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RawMaterialsController } from './raw-materials.controller.js';
import { RawMaterialsService } from './raw-materials.service.js';
import { RawMaterial } from './raw-material.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([RawMaterial])],
  controllers: [RawMaterialsController],
  providers: [RawMaterialsService],
})
export class RawMaterialsModule {}