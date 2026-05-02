import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { ObtenerTanque } from '../../aplicacion/casos_uso/ObtenerTanque';
import { ListarTanques } from '../../aplicacion/casos_uso/ListarTanques';
import { CrearTanque } from '../../aplicacion/casos_uso/CrearTanque'; // <-- Importamos
import { CrearTanqueDto } from './dtos/CrearTanque.dto'; // <-- Importamos
// Aquí importaremos el nuevo caso de uso cuando lo creemos:
// import { CrearTanque } from '../../aplicacion/casos_uso/CrearTanque'; 

@Controller('tanques')
export class TanquesController {
  constructor(
    private readonly obtenerTanqueUseCase: ObtenerTanque,
    private readonly listarTanquesUseCase: ListarTanques,
    private readonly crearTanqueUseCase: CrearTanque
  ) {}

  @Get()
  async listarTodos() {
    return await this.listarTanquesUseCase.ejecutar();
  }

  @Get(':id')
  async obtenerPorId(@Param('id') id: string) {
    return await this.obtenerTanqueUseCase.ejecutar(id);
  }

  // --- NUEVA RUTA PARA CREAR TÓTEMS 
  @Post()
  async crear(@Body() dto: CrearTanqueDto) {
    return await this.crearTanqueUseCase.ejecutar(
      dto.id, 
      dto.codigo, 
      dto.capacidadMaxima, 
      dto.ubicacion
    );
  }
}