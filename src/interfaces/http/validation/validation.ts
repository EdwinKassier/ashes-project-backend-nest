import type { ZodSchema } from 'zod';
import { ZodValidationException } from './zod-validation.exception';

export function validateQuery<T>(schema: ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ZodValidationException(result.error);
  }
  return result.data;
}

export function validateParams<T>(schema: ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ZodValidationException(result.error);
  }
  return result.data;
}
