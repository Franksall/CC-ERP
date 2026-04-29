import { IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger'; // <-- Importamos

export class RegistrarAbastecimientoDto {
  @ApiProperty({ 
    description: 'Cantidad de galones a ingresar al tanque', 
    example: 300 
  })
  @IsNumber({}, { message: 'La cantidad debe ser un número válido' })
  @IsPositive({ message: 'La cantidad a abastecer debe ser mayor a cero' })
  cantidad!: number;
}