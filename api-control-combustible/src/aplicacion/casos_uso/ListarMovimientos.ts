import { MovimientoRepositorio } from '../../dominio/puertos/MovimientoRepositorio';

export class ListarMovimientos {
  constructor(private readonly movimientoRepositorio: MovimientoRepositorio) {}

  async ejecutar(tanqueId: string) {
    return await this.movimientoRepositorio.buscarPorTanque(tanqueId);
  }
}