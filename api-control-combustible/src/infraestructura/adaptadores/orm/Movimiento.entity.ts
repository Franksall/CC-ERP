import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('movimientos')
export class MovimientoEntity {
  @PrimaryColumn()
  id!: string;

  @Column()
  tanqueId!: string;

  @Column()
  tipo!: string;

  @Column({ type: 'float' })
  cantidad!: number;

  @Column({ type: 'timestamp' })
  fecha!: Date;

  // <-- AGREGAMOS ESTA NUEVA COLUMNA
  // Es opcional (nullable) porque los Abastecimientos no tendrán placa, solo los Despachos.
  @Column({ nullable: true })
  placaTrailer?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  operador!: string; // Guardará el nombre del usuario (Ej: "J. Pérez")

  @Column({ type: 'varchar', length: 150, nullable: true })
  ubicacion!: string;
}