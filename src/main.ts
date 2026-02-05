import type { NestExpressApplication } from '@nestjs/platform-express';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import config from './shared/config/app.config';
import { AllExceptionsFilter } from './infrastructure/shared/filters/all-exceptions.filter';
import { NestWinstonLogger } from './shared/logging/nest-logger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: new NestWinstonLogger(),
  });

  app.enableShutdownHooks();
  app.useGlobalFilters(new AllExceptionsFilter());

  if (config.nodeEnv === 'production') {
    const expressApp = app.getHttpAdapter().getInstance();
    expressApp.set('trust proxy', 1);
  }
  await app.listen(config.port, '0.0.0.0');
}
bootstrap();
