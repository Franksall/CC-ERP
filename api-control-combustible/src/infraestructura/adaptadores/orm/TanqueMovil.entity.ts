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
}