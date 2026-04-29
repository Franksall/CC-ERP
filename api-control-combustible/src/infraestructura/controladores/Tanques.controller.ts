import { Controller, Get, Param } from '@nestjs/common';
import { ObtenerTanque } from '../../aplicacion/casos_uso/ObtenerTanque';
import { ListarTanques } from '../../aplicacion/casos_uso/ListarTanques';

@Controller('tanques')
export class TanquesController {
  constructor(
    private readonly obtenerTanqueUseCase: ObtenerTanque,
    private readonly listarTanquesUseCase: ListarTanques
  ) {}

  // Ruta 1: Devuelve TODOS los tanques (Ej. http://localhost:3000/tanques )
  @Get()
  async listarTodos() {
    return await this.listarTanquesUseCase.ejecutar();
  }

  // Ruta 2: Devuelve UN SOLO tanque por ID (Ej. http://localhost:3000/tanques/1 )
  @Get(':id')
  async obtenerPorId(@Param('id') id: string) {
    return await this.obtenerTanqueUseCase.ejecutar(id);
  }
}