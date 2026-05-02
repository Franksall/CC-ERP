import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('tanques')
export class TanqueMovilEntity {
  @PrimaryColumn()
  id!: string;

  @Column()
  codigoBus!: string;

  @Column({ type: 'float' })
  saldoActual!: number;

  @Column({ type: 'float' })
  capacidadMaxima!: number;
  
  @Column({ type: 'varchar', length: 150, default: 'Base Principal (Cerro Colorado)' })
  ubicacionActual!: string;
  @Column({ default: true })
  estaActivo!: boolean;
}