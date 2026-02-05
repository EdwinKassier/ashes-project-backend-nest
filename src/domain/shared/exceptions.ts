/**
 * Base exception class for domain errors
 */
export class DomainException extends Error {
  public readonly statusCode: number;

  public readonly code: string;

  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number = 500, code: string = 'DOMAIN_ERROR') {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}
