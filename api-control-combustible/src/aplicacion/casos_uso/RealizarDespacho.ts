import { TanqueMovilRepositorio } from '../../dominio/puertos/TanqueMovilRepositorio';
import { MovimientoRepositorio } from '../../dominio/puertos/MovimientoRepositorio';
import { ManifiestoRepositorio } from '../../dominio/puertos/ManifiestoRepositorio';
import { Movimiento, TipoMovimiento } from '../../dominio/entidades/Movimiento';

export class RealizarDespacho {
  constructor(
    private readonly tanqueRepositorio: TanqueMovilRepositorio,
    private readonly movimientoRepositorio: MovimientoRepositorio,
    private readonly manifiestoRepositorio: ManifiestoRepositorio
  ) {}

  // <-- CAMBIO 1: Agregamos "operador: string" al final
  async ejecutar(tanqueId: string, cantidad: number, manifiestoId: string, placaTrailer: string, operador: string): Promise<void> {
    
    // 1. Buscamos y validamos el manifiesto PRIMERO
    const manifiesto = await this.manifiestoRepositorio.buscarPorId(manifiestoId);
    if (!manifiesto) throw new Error('El manifiesto especificado no existe.');
    
    manifiesto.validarParaDespacho(cantidad);

    // 2. Buscamos y validamos el tanque
    const tanque = await this.tanqueRepositorio.buscarPorId(tanqueId);
    if (!tanque) throw new Error('El tanque móvil especificado no existe.');

    tanque.despachar(cantidad);

    // 3. Cambiamos el estado del manifiesto para que no se vuelva a usar
    manifiesto.marcarComoCompletado();

    // 4. Guardamos todos los cambios en la base de datos
    await this.tanqueRepositorio.guardar(tanque);
    await this.manifiestoRepositorio.guardar(manifiesto);

    // 5. Registramos el movimiento en el historial
    const nuevoMovimiento = new Movimiento(
      Math.random().toString(36).substr(2, 9),
      tanqueId,
      TipoMovimiento.DESPACHO,
      cantidad,
      new Date(),
      placaTrailer,
      operador, // <-- CAMBIO 2: Pasamos el nombre del operador al historial
      tanque.ubicacionActual
    );
    await this.movimientoRepositorio.guardar(nuevoMovimiento);
  }
}