export enum Rol {
  ADMIN = 'ADMINISTRADOR',
  OPERADOR = 'OPERADOR'
}

export class Usuario {
  constructor(
    public readonly id: string,
    public readonly username: string,
    public readonly nombre: string,
    public readonly rol: Rol,
    public readonly password?: string // Opcional para no viajar siempre con ella
  ) {}
}