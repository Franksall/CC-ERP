export enum TipoMovimiento {
  ABASTECIMIENTO = 'ABASTECIMIENTO',
  DESPACHO = 'DESPACHO',
}

export class Movimiento {
  constructor(
    public readonly id: string,
    public readonly tanqueId: string,
    public readonly tipo: TipoMovimiento,
    public readonly cantidad: number,
    public readonly fecha: Date,
    public readonly placaTrailer?: string,
    public readonly operador?: string, 
    public readonly ubicacion?: string,
    
  ) {}
}