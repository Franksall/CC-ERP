import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import type { UsuarioRepositorio } from '../../dominio/puertos/UsuarioRepositorio';

export class IniciarSesion {
  constructor(
    private readonly usuarioRepo: UsuarioRepositorio,
    private readonly jwtService: JwtService,
  ) {}

  async ejecutar(username: string, passwordPlana: string) {
    // 1. Buscamos al usuario
    const usuario = await this.usuarioRepo.buscarPorUsername(username);
    if (!usuario) {
      throw new Error('Credenciales inválidas');
    }

    // 2. Comparamos la contraseña plana con el Hash de PostgreSQL
    const esValida = await bcrypt.compare(passwordPlana, usuario.password!);
    if (!esValida) {
      throw new Error('Credenciales inválidas');
    }

    // 3. Generamos el Token JWT (El "Pase VIP")
    const payload = { sub: usuario.id, username: usuario.username, rol: usuario.rol };
    
    return {
      access_token: this.jwtService.sign(payload),
      usuario: {
        nombre: usuario.nombre,
        rol: usuario.rol,
      },
    };
  }
}