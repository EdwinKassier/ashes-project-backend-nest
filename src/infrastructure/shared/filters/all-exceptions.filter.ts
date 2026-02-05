import {
  Catch,
  ArgumentsHost,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { logger } from '../utils/logger';

interface OperationalError extends Error {
  isOperational: boolean;
  statusCode: number;
  code: string;
}

interface ZodValidationError extends Error {
  isZod: boolean;
  errors: Array<{ message: string; path: Array<string | number>; code: string }>;
}

interface SequelizeError extends Error {
  errors: Array<{ message: string }>;
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    const error = exception as Error;

    logger.error({
      message: error?.message ?? 'Unknown error',
      stack: error?.stack,
      url: req?.originalUrl,
      method: req?.method,
      ip: req?.ip,
    });

    if (error && 'isOperational' in error && (error as OperationalError).isOperational) {
      const operational = error as OperationalError;
      return res.status(operational.statusCode).json({
        success: false,
        error: {
          message: operational.message,
          code: operational.code,
        },
      });
    }

    if (error && 'isZod' in error && (error as ZodValidationError).isZod) {
      const zodErr = error as ZodValidationError;
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation error',
          details: zodErr.errors.map((issue) => ({
            message: issue.message,
            path: issue.path.join('.'),
            code: issue.code,
          })),
        },
      });
    }

    if (error?.name === 'SequelizeValidationError') {
      const seqErr = error as SequelizeError;
      return res.status(400).json({
        success: false,
        error: {
          message: 'Database validation error',
          details: seqErr.errors.map((e) => e.message),
        },
      });
    }

    if (error?.name === 'SequelizeDatabaseError') {
      return res.status(500).json({
        success: false,
        error: {
          message: 'Database error',
        },
      });
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse() as {
        message?: string | string[];
        error?: string;
      };
      return res.status(status).json({
        success: false,
        error: {
          message:
            typeof response?.message === 'string'
              ? response.message
              : response?.error || 'Request failed',
        },
      });
    }

    const statusCode = (error as OperationalError)?.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      error: {
        message:
          process.env.NODE_ENV === 'production'
            ? 'Internal server error'
            : error?.message ?? 'Internal server error',
        ...(process.env.NODE_ENV !== 'production' && { stack: error?.stack }),
      },
    });
  }
}
