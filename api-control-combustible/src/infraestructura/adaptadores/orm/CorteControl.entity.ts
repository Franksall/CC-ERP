// Ruta: src/infraestructura/adaptadores/orm/CorteControl.entity.ts

import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('cortes_control')
export class CorteControlEntity {
  @PrimaryColumn()
  id!: string;

  @Column()
  tanqueId!: string;

  @Column({ type: 'float' })
  saldoSistema!: number;

  @Column({ type: 'float' })
  lecturaFisica!: number;

  @Column({ type: 'float' })
  diferencia!: number;

  @Column()
  estado!: string; // Guardará "EXACTO", "FALTANTE" o "SOBRANTE"

  @CreateDateColumn()
  fecha!: Date; // TypeORM pondrá la fecha y hora exacta automáticamente
}