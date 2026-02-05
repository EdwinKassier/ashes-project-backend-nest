import type { ZodError } from 'zod';

export class ZodValidationException extends Error {
  public readonly isZod: boolean;

  public readonly errors: ZodError['issues'];

  public readonly zodError: ZodError;

  constructor(error: ZodError) {
    super('Validation failed');
    this.name = 'ZodValidationException';
    this.isZod = true;
    this.errors = error.issues;
    this.zodError = error;
  }
}
