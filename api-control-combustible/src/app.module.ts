import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DespachosController } from './infraestructura/controladores/Despachos.controller';
import { RealizarDespacho } from './aplicacion/casos_uso/RealizarDespacho';
import { ObtenerTanque } from './aplicacion/casos_uso/ObtenerTanque';
import { RegistrarAbastecimiento } from './aplicacion/casos_uso/RegistrarAbastecimiento';
import { ListarMovimientos } from './aplicacion/casos_uso/ListarMovimientos';
import { EmitirManifiesto } from './aplicacion/casos_uso/EmitirManifiesto';
import { ManifiestosController } from './infraestructura/controladores/Manifiestos.controller';
import { TanquesController } from './infraestructura/controladores/Tanques.controller';
import { ListarTanques } from './aplicacion/casos_uso/ListarTanques';



// 1. Importamos todas las Entidades ORM (Nuestras tablas de Postgres)
import { TanqueMovilEntity } from './infraestructura/adaptadores/orm/TanqueMovil.entity';
import { MovimientoEntity } from './infraestructura/adaptadores/orm/Movimiento.entity';
import { ManifiestoEntity } from './infraestructura/adaptadores/orm/Manifiesto.entity'; // <-- NUEVO

// 2. Importamos los Adaptadores de Postgres (Nuestra implementación real)
import { TanqueMovilPostgresRepositorio } from './infraestructura/adaptadores/TanqueMovilPostgresRepositorio';
import { MovimientoPostgresRepositorio } from './infraestructura/adaptadores/MovimientoPostgresRepositorio';
import { ManifiestoPostgresRepositorio } from './infraestructura/adaptadores/ManifiestoPostgresRepositorio'; // <-- NUEVO

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres', // Tu contraseña de PostgreSQL
      database: 'control_combustible',
      entities: [TanqueMovilEntity, MovimientoEntity, ManifiestoEntity], // <-- Agregamos la tabla de manifiestos
      synchronize: true, // Esto creará la tabla automáticamente al arrancar
    }),
    TypeOrmModule.forFeature([TanqueMovilEntity, MovimientoEntity, ManifiestoEntity]), // <-- Registramos la entidad
  ],
  controllers: [DespachosController,ManifiestosController,TanquesController],
  providers: [
    // 3. CONFIGURACIÓN DE REPOSITORIOS (Todos apuntando ahora a PostgreSQL)
    { provide: 'TanqueRepositorioToken', useClass: TanqueMovilPostgresRepositorio },
    { provide: 'MovimientoRepositorioToken', useClass: MovimientoPostgresRepositorio },
    { provide: 'ManifiestoRepositorioToken', useClass: ManifiestoPostgresRepositorio }, // <-- ¡ADIÓS AL REPOSITORIO EN MEMORIA!

    // Casos de Uso (Se mantienen intactos, cumpliendo la Arquitectura Hexagonal)
    {
      provide: RealizarDespacho,
      useFactory: (tRepo: any, mRepo: any, manRepo: any) => new RealizarDespacho(tRepo, mRepo, manRepo),
      inject: ['TanqueRepositorioToken', 'MovimientoRepositorioToken', 'ManifiestoRepositorioToken'],
    },
    {
      provide: RegistrarAbastecimiento,
      useFactory: (tRepo: any, mRepo: any) => new RegistrarAbastecimiento(tRepo, mRepo),
      inject: ['TanqueRepositorioToken', 'MovimientoRepositorioToken'],
    },
    {
      provide: ObtenerTanque,
      useFactory: (tRepo: any) => new ObtenerTanque(tRepo),
      inject: ['TanqueRepositorioToken'],
    },
    {
      provide: ListarMovimientos,
      useFactory: (mRepo: any) => new ListarMovimientos(mRepo),
      inject: ['MovimientoRepositorioToken'],
    },
    {
      provide: EmitirManifiesto,
      useFactory: (manRepo: any) => new EmitirManifiesto(manRepo),
      inject: ['ManifiestoRepositorioToken'],
    },
    {
      provide: ListarTanques,
      useFactory: (tRepo: any) => new ListarTanques(tRepo),
      inject: ['TanqueRepositorioToken'],
    },
  ],
})
export class AppModule {}