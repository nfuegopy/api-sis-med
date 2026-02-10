/* eslint-disable prettier/prettier */

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; // <-- Importa

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Añade esta línea para habilitar las validaciones globales
  app.setGlobalPrefix('api/v1/med');

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );
  await app.listen(9031);
}
bootstrap();
