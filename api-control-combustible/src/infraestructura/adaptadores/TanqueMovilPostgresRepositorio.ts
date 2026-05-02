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
    const entidad = await this.repositorioOrm.findOneBy({ id });
    if (!entidad) return null;

    // ORDEN CORRECTO: id, codigo, capacidad, saldo, estado, ubicacion
    return new TanqueMovil(
      entidad.id,
      entidad.codigoBus,
      Number(entidad.capacidadMaxima), 
      Number(entidad.saldoActual),
      entidad.estaActivo ?? true, // Agregamos el estado (usa el campo de tu entity o true por defecto)
      entidad.ubicacionActual
    );
  }

  async guardar(tanque: TanqueMovil): Promise<void> {
    const entidad = new TanqueMovilEntity();
    entidad.id = tanque.id;
    entidad.codigoBus = tanque.codigo; 
    entidad.saldoActual = tanque.saldoActual;
    entidad.capacidadMaxima = tanque.capacidadMaxima;
    entidad.estaActivo = tanque.estado; // Asegúrate de guardar el estado también
    entidad.ubicacionActual = tanque.ubicacionActual;

    await this.repositorioOrm.save(entidad);
  }

  async obtenerTodos(): Promise<TanqueMovil[]> {
    const entidades = await this.repositorioOrm.find();
    
    // Mapeamos respetando los 6 argumentos
    return entidades.map(
      (e) => new TanqueMovil(
        e.id, 
        e.codigoBus, 
        Number(e.capacidadMaxima), 
        Number(e.saldoActual), 
        e.estaActivo ?? true, 
        e.ubicacionActual
      )
    );
  }
}