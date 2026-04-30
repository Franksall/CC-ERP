import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuarioRepositorio } from '../../dominio/puertos/UsuarioRepositorio';
import { Usuario, Rol } from '../../dominio/entidades/Usuario';
import { UsuarioEntity } from './orm/Usuario.entity';

export class UsuarioPostgresRepositorio implements UsuarioRepositorio {
  constructor(
    @InjectRepository(UsuarioEntity)
    private readonly repositorio: Repository<UsuarioEntity>,
  ) {}

  async buscarPorUsername(username: string): Promise<Usuario | null> {
    const entidad = await this.repositorio.findOne({ where: { username, estaActivo: true } });
    
    if (!entidad) return null;

    // Convertimos la entidad de BD a tu clase pura de Dominio
    return new Usuario(
      entidad.id,
      entidad.username,
      entidad.nombres,
      entidad.rol as unknown as Rol,
      entidad.passwordHash
    );
  }

  async guardar(usuario: Usuario): Promise<void> {
    const entidad = this.repositorio.create({
      id: usuario.id,
      username: usuario.username,
      nombres: usuario.nombre,
      rol: usuario.rol as any,
      passwordHash: usuario.password,
    });
    await this.repositorio.save(entidad);
  }
}