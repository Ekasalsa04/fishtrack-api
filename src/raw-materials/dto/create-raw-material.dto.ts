import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  Length,
  Min,
} from 'class-validator';

export class CreateRawMaterialDto {
  @IsUUID()
  @IsNotEmpty()
  supplierId: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  fishType: string;

  @IsNumber()
  @Min(0)
  quantity: number;

  @IsString()
  @IsNotEmpty()
  @Length(1, 10)
  unit: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  quality: string;

  @IsDateString()
  harvestDate?: string;
}
