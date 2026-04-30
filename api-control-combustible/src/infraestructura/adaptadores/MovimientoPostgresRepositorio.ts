import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Movimiento, TipoMovimiento } from '../../dominio/entidades/Movimiento'; 
import { MovimientoRepositorio } from '../../dominio/puertos/MovimientoRepositorio';
import { MovimientoEntity } from './orm/Movimiento.entity';

export class MovimientoPostgresRepositorio implements MovimientoRepositorio {
  constructor(
    @InjectRepository(MovimientoEntity)
    private readonly repositorioOrm: Repository<MovimientoEntity>,
  ) {}

  async guardar(movimiento: Movimiento): Promise<void> {
    const entidad = new MovimientoEntity();
    entidad.id = movimiento.id;
    entidad.tanqueId = movimiento.tanqueId;
    entidad.tipo = movimiento.tipo;
    entidad.cantidad = movimiento.cantidad;
    entidad.fecha = movimiento.fecha;
    
    // <-- AGREGA ESTAS 3 LÍNEAS -->
    entidad.placaTrailer = movimiento.placaTrailer || undefined;
    entidad.operador = movimiento.operador || 'SISTEMA';
    entidad.ubicacion = movimiento.ubicacion || 'Sede Principal';

    await this.repositorioOrm.save(entidad);
  }

  // CORRECCIÓN 1: El método se llama buscarPorTanque
  async buscarPorTanque(tanqueId: string): Promise<Movimiento[]> {
    const entidades = await this.repositorioOrm.find({ where: { tanqueId } });
    
    return entidades.map(entidad => new Movimiento(
      entidad.id,
      entidad.tanqueId,
      entidad.tipo as TipoMovimiento, // CORRECCIÓN 2: Uso estricto de TipoMovimiento
      entidad.cantidad,
      entidad.fecha,
      entidad.placaTrailer // <-- ¡SOLO FALTABA AGREGAR ESTO AQUÍ!
    ));
  }
}