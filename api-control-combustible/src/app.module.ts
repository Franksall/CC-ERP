import { JwtModule, JwtService } from '@nestjs/jwt';
import { IniciarSesion } from './aplicacion/casos_uso/IniciarSesion';

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DespachosController } from './infraestructura/controladores/Despachos.controller';
import { RealizarDespacho } from './aplicacion/casos_uso/RealizarDespacho';
import { ObtenerTanque } from './aplicacion/casos_uso/ObtenerTanque';
import { RegistrarAbastecimiento } from './aplicacion/casos_uso/RegistrarAbastecimiento';
import { ListarMovimientos } from './aplicacion/casos_uso/ListarMovimientos';
import { EmitirManifiesto } from './aplicacion/casos_uso/EmitirManifiesto';
import { RegistrarCorte } from './aplicacion/casos_uso/RegistrarCorte';



import { ManifiestosController } from './infraestructura/controladores/Manifiestos.controller';
import { TanquesController } from './infraestructura/controladores/Tanques.controller';
import { ListarTanques } from './aplicacion/casos_uso/ListarTanques';


// 1. Importamos las Entidades (Agregamos UsuarioEntity)
import { TanqueMovilEntity } from './infraestructura/adaptadores/orm/TanqueMovil.entity';
import { MovimientoEntity } from './infraestructura/adaptadores/orm/Movimiento.entity';
import { ManifiestoEntity } from './infraestructura/adaptadores/orm/Manifiesto.entity';
import { UsuarioEntity } from './infraestructura/adaptadores/orm/Usuario.entity'; // <-- NUEVO
import { AuthController } from './infraestructura/controladores/Auth.controller';
import { CrearTanque } from './aplicacion/casos_uso/CrearTanque';
import { CorteControlEntity } from './infraestructura/adaptadores/orm/CorteControl.entity';
import { CortesController } from './infraestructura/controladores/Cortes.controller';


// 2. Importamos los Adaptadores (Agregamos UsuarioPostgresRepositorio)
import { TanqueMovilPostgresRepositorio } from './infraestructura/adaptadores/TanqueMovilPostgresRepositorio';
import { MovimientoPostgresRepositorio } from './infraestructura/adaptadores/MovimientoPostgresRepositorio';
import { ManifiestoPostgresRepositorio } from './infraestructura/adaptadores/ManifiestoPostgresRepositorio';
import { UsuarioPostgresRepositorio } from './infraestructura/adaptadores/UsuarioPostgresRepositorio'; // <-- NUEVO
import { CorteControlPostgresRepositorio } from './infraestructura/adaptadores/CorteControlPostgresRepositorio'; // <-- NUEVO



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres', 
      database: 'control_combustible',
      // Agregamos UsuarioEntity a la lista global
      entities: [TanqueMovilEntity, MovimientoEntity, ManifiestoEntity, UsuarioEntity, CorteControlEntity], // <-- NUEVO
      synchronize: true, 
    }),
    // Registramos UsuarioEntity para que esté disponible en los repositorios
    TypeOrmModule.forFeature([TanqueMovilEntity, MovimientoEntity, ManifiestoEntity, UsuarioEntity,CorteControlEntity]), // <-- NUEVO
    JwtModule.register({
      global: true,
      secret: 'MI_SUPER_SECRETO_ERP_2026', // En producción esto va en el .env
      signOptions: { expiresIn: '8h' }, // El token expira en 8 horas
    }),
  ],
  controllers: [DespachosController, ManifiestosController, TanquesController,AuthController,CortesController],
  providers: [
    { provide: 'TanqueRepositorioToken', useClass: TanqueMovilPostgresRepositorio },
    { provide: 'MovimientoRepositorioToken', useClass: MovimientoPostgresRepositorio },
    { provide: 'ManifiestoRepositorioToken', useClass: ManifiestoPostgresRepositorio },
    // 3. REGISTRAMOS EL REPOSITORIO DE USUARIOS
    { provide: 'UsuarioRepositorioToken', useClass: UsuarioPostgresRepositorio }, // <-- NUEVO
    { provide: 'CorteControlRepositorioToken', useClass: CorteControlPostgresRepositorio },

    // Casos de Uso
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
    {
      provide: CrearTanque,
      useFactory: (tRepo: any) => new CrearTanque(tRepo),
      inject: ['TanqueRepositorioToken'],
    },
    
    {
      provide: IniciarSesion,
      useFactory: (uRepo: any, jwtService: JwtService) => new IniciarSesion(uRepo, jwtService),
      inject: ['UsuarioRepositorioToken', JwtService], // <-- AQUÍ ESTÁ EL CAMBIO CLAVE
    },
    {
      provide: RegistrarCorte,
      useFactory: (repo: any) => new RegistrarCorte(repo),
      inject: ['CorteControlRepositorioToken'],
    },
    
  ],
})
export class AppModule {}