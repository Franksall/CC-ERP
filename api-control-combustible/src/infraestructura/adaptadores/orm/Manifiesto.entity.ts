import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('manifiestos')
export class ManifiestoEntity {
  @PrimaryColumn()
  id!: string;

  @Column()
  codigo!: string;

  @Column({ type: 'float' })
  cantidadAutorizada!: number;

  @Column()
  estado!: string; 
}