import { IsString, MinLength, IsOptional } from 'class-validator';

export class RegistroUsuarioDto {
  @IsString()
  username!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsString()
  nombres!: string;

  // <-- AGREGAMOS ESTO PARA QUE ACEPTE EL ROL DESDE POSTMAN
  @IsOptional()
  @IsString()
  rol?: string; 
}