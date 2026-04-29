import { Injectable, Inject } from '@nestjs/common';
import { TanqueMovil } from '../../dominio/entidades/TanqueMovil';
import type { TanqueMovilRepositorio } from '../../dominio/puertos/TanqueMovilRepositorio';

@Injectable()
export class ListarTanques {
  constructor(
    @Inject('TanqueRepositorioToken')
    private readonly repositorio: TanqueMovilRepositorio
  ) {}

  async ejecutar(): Promise<TanqueMovil[]> {
    return await this.repositorio.obtenerTodos();
  }
}