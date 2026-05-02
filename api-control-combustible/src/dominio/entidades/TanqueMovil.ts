export class TanqueMovil {
  constructor(
    public readonly id: string,
    public readonly codigo: string,
    public capacidadMaxima: number,
    public saldoActual: number,
    public readonly estado: boolean, // <-- ¿Quizás pide esto?
    public readonly ubicacionActual: string
  ) {}

  // REGLA DE NEGOCIO 1: Ingreso de combustible
  abastecer(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad a abastecer debe ser mayor a cero.');
    }
    
    if (this.saldoActual + cantidad > this.capacidadMaxima) {
      throw new Error('El abastecimiento supera la capacidad máxima del tanque.');
    }

    this.saldoActual += cantidad;
  }

  // REGLA DE NEGOCIO 2: Salida de combustible a campo
  despachar(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad a despachar debe ser mayor a cero.');
    }

    if (this.saldoActual < cantidad) {
      throw new Error('Saldo insuficiente para realizar el despacho.');
    }

    this.saldoActual -= cantidad;
  }
}