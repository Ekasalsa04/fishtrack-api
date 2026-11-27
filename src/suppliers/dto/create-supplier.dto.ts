import { IsIn, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateSupplierDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  name: string;

  @IsString()
  @IsNotEmpty()
  @Length(10, 20)
  phone: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsIn(['ACTIVE', 'INACTIVE'])
  status: string;
}