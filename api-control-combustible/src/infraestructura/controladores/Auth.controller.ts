import { Controller, Post, Body, Inject, UnauthorizedException} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { RegistroUsuarioDto } from './dtos/RegistroUsuario.dto';
import { LoginUsuarioDto } from './dtos/LoginUsuario.dto'; 
import { IniciarSesion } from '../../aplicacion/casos_uso/IniciarSesion';
import type { UsuarioRepositorio } from '../../dominio/puertos/UsuarioRepositorio';
import { Usuario, Rol } from '../../dominio/entidades/Usuario';
import { v4 as uuid } from 'uuid';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject('UsuarioRepositorioToken')
    private readonly usuarioRepo: UsuarioRepositorio,
    private readonly iniciarSesion: IniciarSesion,
  ) {}
  @Post('login') // <-- NUEVO ENDPOINT
  async login(@Body() dto: LoginUsuarioDto) {
    try {
      return await this.iniciarSesion.ejecutar(dto.username, dto.password);
    } catch (error: any) {
      // Si la contraseña está mal, NestJS devolverá un Error 401 (No autorizado)
      throw new UnauthorizedException(error.message);
    }
  }
  

  @Post('setup-admin')
  async crearPrimerAdmin(@Body() dto: RegistroUsuarioDto) {
    // 1. Encriptar la contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(dto.password, salt);

    // 2. Crear la entidad de dominio con Rol ADMINISTRADOR
    const nuevoAdmin = new Usuario(
      uuid(),
      dto.username,
      dto.nombres,
      Rol.ADMIN, // Aquí le asignamos el poder total
      passwordHash
    );

    // 3. Guardar en Postgres
    await this.usuarioRepo.guardar(nuevoAdmin);

    return { message: 'Administrador creado con éxito en PostgreSQL' };
  }

  @Post('crear') // <-- NUEVO ENDPOINT PARA TRABAJADORES
  async crearUsuario(@Body() dto: RegistroUsuarioDto) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(dto.password, salt);

    // Si nos mandan un rol, lo usamos. Si no, por defecto será DESPACHADOR
    // Usamos 'as any' o 'as Rol' para que TypeScript no se queje con el Enum
    const rolAsignado = dto.rol ? (dto.rol as any) : 'DESPACHADOR';

    const nuevoUsuario = new Usuario(
      uuid(),
      dto.username,
      dto.nombres,
      rolAsignado,
      passwordHash
    );

    await this.usuarioRepo.guardar(nuevoUsuario);

    return { message: `Usuario ${dto.nombres} creado con rol ${rolAsignado}` };
  }
}