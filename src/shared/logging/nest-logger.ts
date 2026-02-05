import type { LoggerService } from '@nestjs/common';
import { logger } from './logger';

export class NestWinstonLogger implements LoggerService {
  log(message: unknown, context?: string) {
    logger.info(typeof message === 'string' ? message : 'log', {
      message,
      context,
    });
  }

  error(message: unknown, trace?: string, context?: string) {
    logger.error(typeof message === 'string' ? message : 'error', {
      message,
      trace,
      context,
    });
  }

  warn(message: unknown, context?: string) {
    logger.warn(typeof message === 'string' ? message : 'warn', {
      message,
      context,
    });
  }

  debug(message: unknown, context?: string) {
    logger.debug(typeof message === 'string' ? message : 'debug', {
      message,
      context,
    });
  }

  verbose(message: unknown, context?: string) {
    logger.info(typeof message === 'string' ? message : 'verbose', {
      message,
      context,
    });
  }
}
