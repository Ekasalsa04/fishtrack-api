import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  name: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  category: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 10)
  unit: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsIn(['ACTIVE', 'INACTIVE'])
  status: string;
}
