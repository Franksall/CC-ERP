import { TanqueMovilRepositorio } from '../../dominio/puertos/TanqueMovilRepositorio';

export class ObtenerTanque {
  constructor(private readonly tanqueRepositorio: TanqueMovilRepositorio) {}

  async ejecutar(tanqueId: string) {
    const tanque = await this.tanqueRepositorio.buscarPorId(tanqueId);
    
    if (!tanque) {
      throw new Error('El tanque no existe.');
    }
    
    return tanque;
  }
}