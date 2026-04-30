import { Controller, Post, Body, HttpException, HttpStatus, UseGuards } from '@nestjs/common';
import { EmitirManifiesto } from '../../aplicacion/casos_uso/EmitirManifiesto';
import { EmitirManifiestoDto } from './dtos/EmitirManifiesto.dto';
import { JwtGuard } from '../guards/jwt.guard';

@Controller('manifiestos')
export class ManifiestosController {
  constructor(private readonly emitirManifiestoUseCase: EmitirManifiesto) {}

  @UseGuards(JwtGuard) // <-- ¡Candado activado!
  @Post()
  async emitir(@Body() dto: EmitirManifiestoDto) {
    try {
      const manifiesto = await this.emitirManifiestoUseCase.ejecutar(dto.codigo, dto.cantidadAutorizada);
      return { exito: true, mensaje: 'Manifiesto emitido', data: manifiesto };
    } catch (error) {
      // Devolvemos el error exacto (ej. "Manifiesto ya existe")
      const mensajeError = error instanceof Error ? error.message : 'Error interno al emitir';
      throw new HttpException(mensajeError, HttpStatus.BAD_REQUEST);
    }
  }
}