import { TanqueMovilRepositorio } from '../../dominio/puertos/TanqueMovilRepositorio';
import { MovimientoRepositorio } from '../../dominio/puertos/MovimientoRepositorio';
import { Movimiento, TipoMovimiento } from '../../dominio/entidades/Movimiento';

export class RegistrarAbastecimiento {
  constructor(
    private readonly tanqueRepositorio: TanqueMovilRepositorio,
    private readonly movimientoRepositorio: MovimientoRepositorio // <-- Nuevo reposito
  ) {}

  async ejecutar(tanqueId: string, cantidad: number): Promise<void> {
    const tanque = await this.tanqueRepositorio.buscarPorId(tanqueId);
    if (!tanque) throw new Error('El tanque no existe.');

    // 1. Regla de negocio del tanque
    tanque.abastecer(cantidad);

    // 2. Guardar el estado del tanque
    await this.tanqueRepositorio.guardar(tanque);

    // 3. Registrar el movimiento en el historial
    const nuevoMovimiento = new Movimiento(
      Math.random().toString(36).substr(2, 9), // ID aleatorio temporal
      tanqueId,
      TipoMovimiento.ABASTECIMIENTO,
      cantidad,
      new Date()
    );
    await this.movimientoRepositorio.guardar(nuevoMovimiento);
  }
}