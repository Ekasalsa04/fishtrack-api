import { PartialType } from '@nestjs/mapped-types';
import { CreateRawMaterialDto } from './create-raw-material.dto.js';

export class UpdateRawMaterialDto extends PartialType(CreateRawMaterialDto) {}