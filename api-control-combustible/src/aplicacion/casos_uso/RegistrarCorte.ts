import { CorteControl } from '../../dominio/entidades/CorteControl';
import { CorteControlRepositorio } from '../../dominio/puertos/CorteControlRepositorio';
import { RegistrarCorteDto } from '../../infraestructura/controladores/dtos/RegistrarCorte.dto';

export class RegistrarCorte {
  constructor(private readonly repositorio: CorteControlRepositorio) {}

  async ejecutar(dto: RegistrarCorteDto): Promise<CorteControl> {
    // Generamos un ID único (puedes usar uuid si prefieres, aquí usamos un timestamp rápido)
    const id = `CORTE-${Date.now()}`; 

    // Al instanciarlo, el constructor de CorteControl hace la matemática automáticamente
    const nuevoCorte = new CorteControl(
      id,
      dto.tanqueId,
      dto.saldoSistema,
      dto.lecturaFisica
    );

    // Guardamos la verdad absoluta en la base de datos
    await this.repositorio.guardar(nuevoCorte);

    return nuevoCorte; // Devolvemos el resultado con la diferencia ya calculada
  }
}