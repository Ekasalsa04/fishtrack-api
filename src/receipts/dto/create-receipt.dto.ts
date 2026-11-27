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

export class CreateReceiptDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  receiptCode: string;

  @IsUUID()
  @IsNotEmpty()
  rawMaterialId: string;

  @IsNumber()
  @Min(0)
  receivedQuantity: number;

  @IsDateString()
  @IsNotEmpty()
  receivedAt: string;

  @IsIn(['RECEIVED', 'REJECTED'])
  status: string;

  @IsOptional()
  @IsString()
  notes?: string;
}