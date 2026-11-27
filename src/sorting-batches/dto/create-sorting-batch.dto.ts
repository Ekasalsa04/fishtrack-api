import {
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

export class CreateSortingBatchDto {
  @IsUUID()
  @IsNotEmpty()
  receiptId: string;

  @IsIn(['A', 'B', 'C'])
  grade: string;

  @IsNumber()
  @Min(0)
  quantity: number;

  @IsDateString()
  @IsNotEmpty()
  sortedAt: string;

  @IsOptional()
  @IsString()
  notes?: string;
}