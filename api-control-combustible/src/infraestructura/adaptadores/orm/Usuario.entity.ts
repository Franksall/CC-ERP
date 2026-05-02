import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

export enum RolUsuario {
  ADMINISTRADOR = 'ADMINISTRADOR',
  DESPACHADOR = 'DESPACHADOR', 
  ALMACEN = 'ALMACEN'          
}

@Entity('usuarios')
export class UsuarioEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  username!: string;

  @Column()
  passwordHash!: string; 

  @Column()
  nombres!: string;

  @Column({
    type: 'enum',
    enum: RolUsuario,
    default: RolUsuario.DESPACHADOR,
  })
  rol!: RolUsuario;

  @Column({ default: true })
  estaActivo!: boolean;

  @CreateDateColumn()
  fechaCreacion!: Date;
}