import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { TanqueMovil } from '../../dominio/entidades/TanqueMovil';
import { TanqueMovilRepositorio } from '../../dominio/puertos/TanqueMovilRepositorio';
import { TanqueMovilEntity } from './orm/TanqueMovil.entity';

export class TanqueMovilPostgresRepositorio implements TanqueMovilRepositorio {
  constructor(
    @InjectRepository(TanqueMovilEntity)
    private readonly repositorioOrm: Repository<TanqueMovilEntity>,
  ) {}

  async buscarPorId(id: string): Promise<TanqueMovil | null> {
    // 1. Buscamos en la base de datos real
    const entidad = await this.repositorioOrm.findOneBy({ id });
    if (!entidad) return null;

    // 2. Convertimos el dato de la BD a nuestra Entidad Pura de Dominio
    return new TanqueMovil(
      entidad.id,
      entidad.codigoBus,
      Number(entidad.capacidadMaxima), 
      Number(entidad.saldoActual),
      entidad.ubicacionActual
    );
  }

  async guardar(tanque: TanqueMovil): Promise<void> {
    // 1. Convertimos nuestra Entidad Pura al formato de TypeORM
    const entidad = new TanqueMovilEntity();
    entidad.id = tanque.id;
    entidad.codigoBus = tanque.codigo; 
    entidad.saldoActual = tanque.saldoActual;
    entidad.capacidadMaxima = tanque.capacidadMaxima;

    // 2. Guardamos en PostgreSQL
    await this.repositorioOrm.save(entidad);
  }
  async obtenerTodos(): Promise<TanqueMovil[]> {
    const entidades = await this.repositorioOrm.find(); // Trae todos los registros
    
    // Mapeamos de la BD a nuestra Entidad de Dominio
    return entidades.map(
      (e) => new TanqueMovil(e.id, e.codigoBus, e.saldoActual, e.capacidadMaxima, e.ubicacionActual)
    );
  }
  
}