import { PartialType } from '@nestjs/mapped-types';
import { CreateSortingBatchDto } from './create-sorting-batch.dto.js';

export class UpdateSortingBatchDto extends PartialType(
  CreateSortingBatchDto,
) {}