import { Controller, Post, Get, Body, Param, HttpException, HttpStatus, UseGuards, Req } from '@nestjs/common'; // <-- 1. Agregamos UseGuards y Req
import { RealizarDespacho } from '../../aplicacion/casos_uso/RealizarDespacho';
import { ListarMovimientos } from '../../aplicacion/casos_uso/ListarMovimientos';
import { ObtenerTanque } from '../../aplicacion/casos_uso/ObtenerTanque';
import { RegistrarAbastecimiento } from '../../aplicacion/casos_uso/RegistrarAbastecimiento';

import { RegistrarAbastecimientoDto } from './dtos/RegistrarAbastecimiento.dto';
import { RealizarDespachoDto } from './dtos/RealizarDespacho.dto';

// <-- 2. Importamos a nuestro Guardia de Seguridad
import { JwtGuard } from '../guards/jwt.guard';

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

  // ==========================================
  // 🔒 RUTA PROTEGIDA CON TOKEN JWT
  // ==========================================
  @UseGuards(JwtGuard) // <-- 3. El Guardia bloquea a quien no tenga Token
  @Post(':id/despachos')
  async despachar(
    @Req() request: any, // <-- 4. Capturamos la petición para extraer al usuario
    @Param('id') tanqueId: string, 
    @Body() dto: RealizarDespachoDto 
  ) {
    try {
      // Gracias al guardia, el token ya fue desencriptado y tenemos los datos del usuario:
      console.log("ESTRUCTURA DEL TOKEN:", request.user);

      // Intentamos sacar el nombre de forma segura
      const operador = request.user?.nombre || request.user?.username || request.user?.usuario?.nombre || 'Operador Desconocido';

      console.log(`>>> NUEVO DESPACHO INICIADO POR: ${operador}`);

      // 5. Le enviamos el "operador" como 5to argumento al Caso de Uso
      await this.realizarDespachoUseCase.ejecutar(
        tanqueId, 
        dto.cantidad, 
        dto.manifiestoId, 
        dto.placaTrailer,
        operador // <-- ¡Nuevo parámetro para la auditoría!
      );
      
      return { exito: true, mensaje: `Despacho registrado por ${operador} para el tráiler ${dto.placaTrailer}.` };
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