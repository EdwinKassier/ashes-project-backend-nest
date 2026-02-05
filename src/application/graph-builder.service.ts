import { Inject, Injectable } from '@nestjs/common';
import { SymbolNotFoundException } from '../domain/crypto/exceptions/crypto.exceptions';
import type { ICryptoDataService, IGraphBuilderService } from '../domain/crypto/types/crypto.types';
import { TOKENS } from '../domain/shared/tokens';
import type { DomainLogger } from '../domain/shared/logger';

@Injectable()
export class GraphBuilderService implements IGraphBuilderService {
  constructor(
    @Inject(TOKENS.CryptoDataService)
    private readonly cryptoDataService: ICryptoDataService,
    @Inject(TOKENS.Logger)
    private readonly logger: DomainLogger
  ) {}

  async buildGraphData(symbol: string) {
    try {
      const symbolExists = await this.cryptoDataService.checkSymbolExists(symbol);
      if (!symbolExists) {
        throw new SymbolNotFoundException(symbol);
      }

      const historicalData = await this.cryptoDataService.fetchHistoricalData(symbol);
      const graphData = historicalData.map((item) => ({
        closeTime: new Date(item.closeTime),
        closePrice: item.closePrice,
      }));

      this.logger.info('Graph data built successfully', {
        symbol,
        dataPoints: graphData.length,
      });

      return graphData;
    } catch (error) {
      if (error instanceof SymbolNotFoundException) {
        throw error;
      }
      this.logger.error('Error building graph data', {
        symbol,
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  }
}
