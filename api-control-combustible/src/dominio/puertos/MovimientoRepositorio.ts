import { Movimiento } from '../entidades/Movimiento';

export interface MovimientoRepositorio {
  guardar(movimiento: Movimiento): Promise<void>;
  buscarPorTanque(tanqueId: string): Promise<Movimiento[]>;
}