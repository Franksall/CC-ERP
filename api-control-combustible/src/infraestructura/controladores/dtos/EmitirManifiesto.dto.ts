import { IsNumber, IsPositive, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EmitirManifiestoDto {
  @ApiProperty({ description: 'Código del documento', example: 'M-021' })
  @IsString()
  @IsNotEmpty()
  codigo!: string;

  @ApiProperty({ description: 'Galones autorizados', example: 50 })
  @IsNumber()
  @IsPositive()
  cantidadAutorizada!: number;
}