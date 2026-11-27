import {
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Min,
} from 'class-validator';

export class CreateProductionBatchDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  productionCode: string;

  @IsUUID()
  @IsNotEmpty()
  sortingBatchId: string;

  @IsUUID()
  @IsNotEmpty()
  productId: string;

  @IsNumber()
  @Min(0.01)
  quantityUsed: number;

  @IsNumber()
  @Min(0.01)
  quantityProduced: number;

  @IsDateString()
  @IsNotEmpty()
  productionDate: string;

  @IsIn(['PLANNED', 'PROCESSING', 'COMPLETED'])
  status: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
