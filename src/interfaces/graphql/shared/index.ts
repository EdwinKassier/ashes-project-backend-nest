/**
 * Shared GraphQL Infrastructure
 *
 * This module provides framework-level GraphQL utilities that can be
 * copied to new projects unchanged. Domain-specific schemas and resolvers
 * live in src/interfaces/graphql/.
 *
 * @example Usage:
 * ```typescript
 * import { createGraphQLRouter, composeSchema, baseTypeDefs } from './index';
 * ```
 */

export { createGraphQLRouter } from './handler';
export { composeSchema, baseTypeDefs, baseResolvers } from './schema-composer';
export { createContext } from './context';
export { formatGraphQLError, GraphQLErrorCode } from './error-handler';
export type {
  GraphQLContext,
  ResolverFn,
  ResolverMap,
  GraphQLConfig,
} from './types';
