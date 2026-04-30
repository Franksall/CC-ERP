import { Usuario } from '../entidades/Usuario';

export interface UsuarioRepositorio {
  buscarPorUsername(username: string): Promise<Usuario | null>;
  guardar(usuario: Usuario): Promise<void>;
}