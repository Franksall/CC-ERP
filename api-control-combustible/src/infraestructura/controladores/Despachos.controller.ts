import { Controller, Post, Get, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { RealizarDespacho } from '../../aplicacion/casos_uso/RealizarDespacho';
import { ListarMovimientos } from '../../aplicacion/casos_uso/ListarMovimientos';
import { ObtenerTanque } from '../../aplicacion/casos_uso/ObtenerTanque';
import { RegistrarAbastecimiento } from '../../aplicacion/casos_uso/RegistrarAbastecimiento';

import { RegistrarAbastecimientoDto } from './dtos/RegistrarAbastecimiento.dto';
import { RealizarDespachoDto } from './dtos/RealizarDespacho.dto';

@Controller('tanques')
export class DespachosController {
  
  constructor(
    private readonly realizarDespachoUseCase: RealizarDespacho,
    private readonly obtenerTanqueUseCase: ObtenerTanque,
    private readonly registrarAbastecimientoUseCase: RegistrarAbastecimiento,
    private readonly listarMovimientosUseCase: ListarMovimientos
  ) {}

  @Get(':id')
  async obtener(@Param('id') tanqueId: string) {
    try {
      return await this.obtenerTanqueUseCase.ejecutar(tanqueId);
    } catch (error) {
      if (error instanceof Error) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }
      throw new HttpException('Error interno', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id/movimientos')
  async listar(@Param('id') tanqueId: string) {
    return await this.listarMovimientosUseCase.ejecutar(tanqueId);
  }

  @Post(':id/despachos')
  async despachar(
    @Param('id') tanqueId: string, 
    @Body() dto: RealizarDespachoDto 
  ) {
    try {
      // <-- CAMBIO AQUÍ: Agregamos dto.placaTrailer como cuarto argumento
      await this.realizarDespachoUseCase.ejecutar(
        tanqueId, 
        dto.cantidad, 
        dto.manifiestoId, 
        dto.placaTrailer 
      );
      
      return { exito: true, mensaje: `Despacho registrado para el tráiler ${dto.placaTrailer}.` };
    } catch (error) {
      if (error instanceof Error) throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      throw new HttpException('Error interno', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post(':id/abastecimientos')
  async abastecer(
    @Param('id') tanqueId: string, 
    @Body() dto: RegistrarAbastecimientoDto 
  ) {
    try {
      await this.registrarAbastecimientoUseCase.ejecutar(tanqueId, dto.cantidad);
      
      return { exito: true, mensaje: 'Abastecimiento registrado. Saldo incrementado.' };
    } catch (error) {
      if (error instanceof Error) throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      throw new HttpException('Error interno', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}