import { TanqueMovil } from '../entidades/TanqueMovil';

export interface TanqueMovilRepositorio {
  buscarPorId(id: string): Promise<TanqueMovil | null>;
  guardar(tanque: TanqueMovil): Promise<void>;
  obtenerTodos(): Promise<TanqueMovil[]>;
}