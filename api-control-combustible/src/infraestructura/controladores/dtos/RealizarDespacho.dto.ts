import { IsNumber, IsPositive, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger'; // <-- Importamos

export class RealizarDespachoDto {
  @ApiProperty({ 
    description: 'Cantidad de galones a despachar (debe coincidir con el manifiesto)', 
    example: 50 
  })
  @IsNumber({}, { message: 'La cantidad debe ser un número válido' })
  @IsPositive({ message: 'La cantidad a despachar debe ser mayor a cero' })
  cantidad!: number;

  @ApiProperty({ 
    description: 'Código de autorización del área administrativa', 
    example: 'M-020' 
  })
  @IsString({ message: 'El ID del manifiesto debe ser un texto' })
  @IsNotEmpty({ message: 'El ID del manifiesto no puede estar vacío' })
  manifiestoId!: string;

  // <-- ESTOS SON LOS DECORADORES QUE FALTABAN
  @ApiProperty({ 
    description: 'Placa del tráiler que recibe el combustible', 
    example: 'V8A-999' 
  })
  @IsString({ message: 'La placa del tráiler debe ser un texto' })
  @IsNotEmpty({ message: 'La placa del tráiler no puede estar vacía' })
  placaTrailer!: string;
}