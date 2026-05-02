import { Inject, Injectable } from '@nestjs/common';
import { TanqueMovil } from '../../dominio/entidades/TanqueMovil';
import type { TanqueMovilRepositorio } from '../../dominio/puertos/TanqueMovilRepositorio';

@Injectable()
export class CrearTanque {
  constructor(
    @Inject('TanqueMovilRepositorioToken')
    private readonly tanqueRepo: TanqueMovilRepositorio,
  ) {}

  async ejecutar(id: string, codigo: string, capacidadMaxima: number, ubicacion: string): Promise<TanqueMovil> {
    // Aquí respetamos el orden exacto de los 6 parámetros del constructor de tu entidad:
    // id, codigo, capacidadMaxima, saldoActual (0), estado (true), ubicacionActual
    const nuevoTanque = new TanqueMovil(id, codigo, capacidadMaxima, 0, true, ubicacion);
    
    await this.tanqueRepo.guardar(nuevoTanque);
    return nuevoTanque;
  }
}