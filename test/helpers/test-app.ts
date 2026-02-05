import type { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../src/app.module';
import { AllExceptionsFilter } from '../../src/infrastructure/shared/filters/all-exceptions.filter';
import { NestWinstonLogger } from '../../src/shared/logging/nest-logger';
import { closeDatabase } from '../../src/infrastructure/database/sequelize';

export async function createTestApp(): Promise<INestApplication> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: new NestWinstonLogger(),
  });

  app.useGlobalFilters(new AllExceptionsFilter());

  try {
    await app.listen(0, '127.0.0.1');
  } catch (error) {
    if (
      error &&
      typeof error === 'object' &&
      'code' in error &&
      (error as { code?: string }).code === 'EPERM'
    ) {
      process.env.INTEGRATION_DISABLED = 'true';
      await app.close();
      return app;
    }
    throw error;
  }

  return app;
}

export async function closeTestApp(app?: INestApplication): Promise<void> {
  if (app) {
    await app.close();
  }
  await closeDatabase();
}
