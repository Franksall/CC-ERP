import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Manifiesto, EstadoManifiesto } from '../../dominio/entidades/Manifiesto';
import { ManifiestoRepositorio } from '../../dominio/puertos/ManifiestoRepositorio';
import { ManifiestoEntity } from './orm/Manifiesto.entity';

export class ManifiestoPostgresRepositorio implements ManifiestoRepositorio {
  constructor(
    @InjectRepository(ManifiestoEntity)
    private readonly repositorioOrm: Repository<ManifiestoEntity>,
  ) {}

  async buscarPorId(id: string): Promise<Manifiesto | null> {
    const entidad = await this.repositorioOrm.findOneBy({ id });
    if (!entidad) return null;

    return new Manifiesto(
      entidad.id,
      entidad.codigo,
      Number(entidad.cantidadAutorizada),
      entidad.estado as EstadoManifiesto
    );
  }

  async guardar(manifiesto: Manifiesto): Promise<void> {
    const entidad = new ManifiestoEntity();
    entidad.id = manifiesto.id;
    entidad.codigo = manifiesto.codigo;
    entidad.cantidadAutorizada = manifiesto.cantidadAutorizada;
    entidad.estado = manifiesto.estado;

    await this.repositorioOrm.save(entidad);
  }
}