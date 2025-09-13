import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import { getCorsConfig } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);
  const logger = new Logger(AppModule.name);

  app.enableCors(getCorsConfig(config));

  const port = config.getOrThrow<number>('HTTP_PORT');
  
  try {
    await app.listen(port);
    logger.debug(`Server started on port = ${port}`);
  } catch (e) {
    logger.error(`Error starting server: ${e.message}`, e.stack);
    process.exit(1);
  }
  
}
bootstrap();
