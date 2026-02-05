import { Injectable, OnApplicationShutdown, OnModuleInit } from '@nestjs/common';
import { initDatabase, closeDatabase } from './sequelize';

@Injectable()
export class DatabaseLifecycleService implements OnModuleInit, OnApplicationShutdown {
  async onModuleInit(): Promise<void> {
    await initDatabase();
  }

  async onApplicationShutdown(): Promise<void> {
    await closeDatabase();
  }
}
