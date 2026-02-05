import { Injectable } from '@nestjs/common';
import { logger } from '../../../shared/logging/logger';
import type { DomainLogger } from '../../../domain/shared/logger';

@Injectable()
export class WinstonDomainLogger implements DomainLogger {
  info(message: string, meta: Record<string, unknown> = {}) {
    logger.info(message, meta);
  }

  warn(message: string, meta: Record<string, unknown> = {}) {
    logger.warn(message, meta);
  }

  error(message: string, meta: Record<string, unknown> = {}) {
    logger.error(message, meta);
  }

  debug(message: string, meta: Record<string, unknown> = {}) {
    logger.debug(message, meta);
  }
}
