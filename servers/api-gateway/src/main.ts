import { Logger, StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger();
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.listen(8080, () => logger.log(`Api-Gateway is running on ${8080}`));
}
await bootstrap();