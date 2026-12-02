import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // This will remove any properties that are not in the DTO
    forbidNonWhitelisted: true, // This will throw an error if any properties that are not in the DTO are sent
    transform: true, // This will transform the data to the DTO type
  }));
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
