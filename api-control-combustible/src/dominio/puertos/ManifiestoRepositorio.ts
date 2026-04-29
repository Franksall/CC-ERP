import { Manifiesto } from '../entidades/Manifiesto';

export interface ManifiestoRepositorio {
  buscarPorId(id: string): Promise<Manifiesto | null>;
  guardar(manifiesto: Manifiesto): Promise<void>;
}