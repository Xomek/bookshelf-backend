import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  const port =
    Number(configService.getOrThrow<string>('APPLICATION_PORT')) || 3000;

  await app.listen(port);

  console.log(`Приложение запущено на порту: ${port}`);
}

bootstrap();
