import { Controller, Get } from '@nestjs/common';
import { getSequelize } from '../infrastructure/database/sequelize';
import config from '../shared/config/app.config';

@Controller()
export class HealthController {
  @Get('/health')
  healthCheck() {
    return {
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      status: 'healthy',
      service: 'dwml-backend-nest',
      version: process.env.npm_package_version || '1.0.0',
      environment: config.nodeEnv,
    };
  }

  @Get('/ready')
  async readinessCheck() {
    try {
      const sequelize = getSequelize();
      await sequelize.authenticate();

      return {
        status: 'ready',
        timestamp: new Date().toISOString(),
        checks: {
          database: 'connected',
        },
      };
    } catch (error) {
      return {
        status: 'not ready',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }
}
