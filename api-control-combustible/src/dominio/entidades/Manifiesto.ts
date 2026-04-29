export enum EstadoManifiesto {
  PENDIENTE = 'PENDIENTE',
  COMPLETADO = 'COMPLETADO',
  CANCELADO = 'CANCELADO'
}

export class Manifiesto {
  constructor(
    public readonly id: string,
    public readonly codigo: string,
    public readonly cantidadAutorizada: number,
    public estado: EstadoManifiesto,
  ) {}

  // REGLA DE NEGOCIO: Validar si se puede usar para despachar
  validarParaDespacho(cantidadSolicitada: number): void {
    if (this.estado !== EstadoManifiesto.PENDIENTE) {
      throw new Error(`El manifiesto no se puede usar porque está ${this.estado}.`);
    }

    if (cantidadSolicitada !== this.cantidadAutorizada) {
      throw new Error(`La cantidad solicitada (${cantidadSolicitada}) no coincide con la autorizada (${this.cantidadAutorizada}).`);
    }
  }

  // REGLA DE NEGOCIO: Cambiar el estado una vez usado
  marcarComoCompletado(): void {
    if (this.estado !== EstadoManifiesto.PENDIENTE) {
      throw new Error('Solo los manifiestos pendientes pueden completarse.');
    }
    this.estado = EstadoManifiesto.COMPLETADO;
  }
}