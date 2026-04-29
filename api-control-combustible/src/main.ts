import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; // <-- 1. Importamos Swagger

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

  // <-- 2. CONFIGURACIÓN DE SWAGGER
  const config = new DocumentBuilder()
    .setTitle('API de Control de Combustible')
    .setDescription('Sistema de gestión de abastecimientos y despachos de combustible')
    .setVersion('1.0')
    .addTag('Tanques') // Agrupa las rutas bajo este nombre
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  // Le decimos que la documentación vivirá en la ruta: localhost:3000/api/docs
  SwaggerModule.setup('api/docs', app, document); 

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();