import { baseResolvers } from './shared';
import { CryptoAnalysisService } from '../../application/crypto-analysis.service';
import { GraphBuilderService } from '../../application/graph-builder.service';
import { cryptoTypeDefs } from './schemas/crypto.schema';
import { createCryptoResolvers } from './resolvers/crypto.resolver';

/**
 * Compose all domain schemas into final schema.
 *
 * To add a new domain:
 * 1. Import its typeDefs from schemas/
 * 2. Add to the array below
 * 3. Import and spread its resolvers
 */
export function createResolvers(
  cryptoAnalysisService: CryptoAnalysisService,
  graphBuilderService: GraphBuilderService
) {
  const cryptoResolvers = createCryptoResolvers(
    cryptoAnalysisService,
    graphBuilderService
  );

  return {
    ...baseResolvers,
    ...cryptoResolvers,
  };
}

export { cryptoTypeDefs } from './schemas/crypto.schema';
export { createCryptoResolvers } from './resolvers/crypto.resolver';
