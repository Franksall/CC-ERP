import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CorteControlEntity } from './orm/CorteControl.entity';
import { CorteControl } from '../../dominio/entidades/CorteControl';
import { CorteControlRepositorio } from '../../dominio/puertos/CorteControlRepositorio';

@Injectable()
export class CorteControlPostgresRepositorio implements CorteControlRepositorio {
  constructor(
    @InjectRepository(CorteControlEntity)
    private readonly repositorioOrm: Repository<CorteControlEntity>,
  ) {}

  async guardar(corte: CorteControl): Promise<void> {
    const entidad = this.repositorioOrm.create({
      id: corte.id,
      tanqueId: corte.tanqueId,
      saldoSistema: corte.saldoSistema,
      lecturaFisica: corte.lecturaFisica,
      diferencia: corte.diferencia,
      estado: corte.estado,
      fecha: corte.fecha,
    });
    
    await this.repositorioOrm.save(entidad);
  }
  async listarPorTanque(tanqueId: string): Promise<CorteControlEntity[]> {
    return await this.repositorioOrm.find({
      where: { tanqueId: tanqueId },
      order: { fecha: 'DESC' }
    });
  }
}