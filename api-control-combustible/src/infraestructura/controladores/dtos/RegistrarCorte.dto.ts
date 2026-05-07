import { IsString, IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegistrarCorteDto {
  @ApiProperty({ example: 'TOTEM-01', description: 'El ID del tótem auditado' })
  @IsString()
  tanqueId!: string;

  @ApiProperty({ example: 500.50, description: 'El saldo teórico que dice el sistema' })
  @IsNumber()
  @IsPositive()
  saldoSistema!: number;

  @ApiProperty({ example: 490.00, description: 'La lectura real extraída del surtidor por USB' })
  @IsNumber()
  @IsPositive()
  lecturaFisica!: number;
}   