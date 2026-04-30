import { IsString, MinLength } from 'class-validator';

export class RegistroUsuarioDto {
  @IsString()
  username!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsString()
  nombres!: string;
}