import { Controller, Post, Body, Inject, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RegistrarCorteDto } from './dtos/RegistrarCorte.dto';
import { RegistrarCorte } from '../../aplicacion/casos_uso/RegistrarCorte';

@ApiTags('Cortes de Control')
@Controller('cortes')
export class CortesController {
  
  constructor(
    @Inject(RegistrarCorte)
    private readonly registrarCorteUseCase: RegistrarCorte,
    @Inject('CorteControlRepositorioToken')
    private readonly repositorio: any 
  ) {}  

  @Post()
  @ApiOperation({ summary: 'Registra un nuevo corte de control (Auditoría)' })
  @ApiResponse({ status: 201, description: 'El corte se registró y calculó correctamente.' })
  async registrar(@Body() dto: RegistrarCorteDto) {
    // ¡Ahora sí estamos ejecutando la regla de negocio real y guardando en DB!
    return await this.registrarCorteUseCase.ejecutar(dto);
  }
  @Get('tanque/:tanqueId')
  @ApiOperation({ summary: 'Obtiene el historial de cortes de un tótem' })
  async listarHistorial(@Param('tanqueId') tanqueId: string) {
    return await this.repositorio.listarPorTanque(tanqueId);
  }
}