// Ruta: src/dominio/entidades/CorteControl.ts

export class CorteControl {
  public readonly diferencia: number;
  public readonly estado: string;

  constructor(
    public readonly id: string,
    public readonly tanqueId: string,
    public readonly saldoSistema: number,
    public readonly lecturaFisica: number,
    public readonly fecha: Date = new Date()
  ) {
    // La regla de negocio se calcula automáticamente
    this.diferencia = this.lecturaFisica - this.saldoSistema;
    
    if (this.diferencia === 0) {
      this.estado = 'EXACTO';
    } else if (this.diferencia < 0) {
      this.estado = 'FALTANTE';
    } else {
      this.estado = 'SOBRANTE';
    }
  }
}