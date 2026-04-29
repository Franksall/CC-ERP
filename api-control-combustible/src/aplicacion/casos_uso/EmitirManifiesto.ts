import { Injectable, Inject } from '@nestjs/common';
import { Manifiesto, EstadoManifiesto } from '../../dominio/entidades/Manifiesto';
// <-- 1. Agregamos la palabra "type" aquí
import type { ManifiestoRepositorio } from '../../dominio/puertos/ManifiestoRepositorio'; 
import { randomUUID } from 'crypto';

@Injectable()
export class EmitirManifiesto {
  constructor(
    // <-- 2. Usamos el mismo Token exacto que tienes en tu app.module.ts
    @Inject('ManifiestoRepositorioToken') 
    private readonly repositorio: ManifiestoRepositorio
  ) {}

  async ejecutar(codigo: string, cantidadAutorizada: number): Promise<Manifiesto> {
    
    // Todo manifiesto nuevo nace siempre en estado PENDIENTE
    const nuevoManifiesto = new Manifiesto(
      codigo, // <-- Ahora el ID es "M-25" (o el que ingreses)
      codigo, // <-- El código de negocio también es "M-25"
      cantidadAutorizada,
      'PENDIENTE' as EstadoManifiesto
    );
    
    await this.repositorio.guardar(nuevoManifiesto);
    return nuevoManifiesto;
  }
}