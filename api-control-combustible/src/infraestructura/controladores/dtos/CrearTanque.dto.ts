import { IsString, IsNumber, IsPositive } from 'class-validator';

export class CrearTanqueDto {
  @IsString()
  id!: string;

  @IsString()
  codigo!: string; // <-- Nuevo campo agregado

  @IsNumber()
  @IsPositive()
  capacidadMaxima!: number;

  @IsString()
  ubicacion!: string;
}