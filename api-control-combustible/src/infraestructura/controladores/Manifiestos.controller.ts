import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { EmitirManifiesto } from '../../aplicacion/casos_uso/EmitirManifiesto';
import { EmitirManifiestoDto } from './dtos/EmitirManifiesto.dto';

@Controller('manifiestos')
export class ManifiestosController {
  constructor(private readonly emitirManifiestoUseCase: EmitirManifiesto) {}

  @Post()
  async emitir(@Body() dto: EmitirManifiestoDto) {
    try {
      const manifiesto = await this.emitirManifiestoUseCase.ejecutar(dto.codigo, dto.cantidadAutorizada);
      return { exito: true, mensaje: 'Manifiesto emitido', data: manifiesto };
    } catch (error) {
      throw new HttpException('Error al emitir el manifiesto', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}