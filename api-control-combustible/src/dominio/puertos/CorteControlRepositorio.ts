import { CorteControl } from '../entidades/CorteControl';

export interface CorteControlRepositorio {
  guardar(corte: CorteControl): Promise<void>;
  listarPorTanque(tanqueId: string): Promise<any[]>;
}