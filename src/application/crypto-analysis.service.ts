import { Inject, Injectable } from '@nestjs/common';
import { SymbolNotFoundException } from '../domain/crypto/exceptions/crypto.exceptions';
import type {
  CryptoAnalysisData,
  ICryptoAnalysisService,
  ICryptoCacheService,
  ICryptoDataService,
} from '../domain/crypto/types/crypto.types';
import { CryptoAnalysisDomainService } from '../domain/crypto/services/crypto-analysis.domain';
import { TOKENS } from '../domain/shared/tokens';
import type { DomainLogger } from '../domain/shared/logger';

@Injectable()
export class CryptoAnalysisService implements ICryptoAnalysisService {
  constructor(
    @Inject(TOKENS.CryptoDataService)
    private readonly cryptoDataService: ICryptoDataService,
    @Inject(TOKENS.CryptoCacheService)
    private readonly cryptoCacheService: ICryptoCacheService,
    @Inject(TOKENS.Logger)
    private readonly logger: DomainLogger,
    private readonly cryptoDomainService: CryptoAnalysisDomainService
  ) {}

  async analyzeCrypto(symbol: string, investment: number): Promise<CryptoAnalysisData> {
    try {
      await this.cryptoCacheService.logQuery(symbol, investment);

      const symbolExists = await this.cryptoDataService.checkSymbolExists(symbol);
      if (!symbolExists) {
        throw new SymbolNotFoundException(symbol);
      }

      this.logger.info('Starting crypto analysis', { symbol, investment });

      let averageStartPrice: number;
      const hasCache = await this.cryptoCacheService.hasOpeningAverage(symbol);

      if (hasCache) {
        this.logger.debug('Using cached opening average', { symbol });
        const cachedAverage = await this.cryptoCacheService.getOpeningAverage(symbol);
        averageStartPrice = cachedAverage?.average ?? 0;
      } else {
        this.logger.debug('Calculating new opening average', { symbol });
        const historicalData = await this.cryptoDataService.fetchHistoricalData(symbol);
        const startPeriodData = historicalData.slice(0, 4);
        averageStartPrice = this.cryptoDataService.calculateAverage(startPeriodData);
        await this.cryptoCacheService.saveOpeningAverage(symbol, averageStartPrice);
      }

      const currentData = await this.cryptoDataService.fetchCurrentData(symbol);
      const averageEndPrice = this.cryptoDataService.calculateAverage(currentData);

      const result = this.cryptoDomainService.calculateInvestmentReturn(
        investment,
        averageStartPrice,
        averageEndPrice,
        symbol
      );

      await this.cryptoCacheService.saveResult(result);

      this.logger.info('Crypto analysis completed', {
        symbol,
        investment,
        profit: result.profit,
      });

      return result;
    } catch (error) {
      if (error instanceof SymbolNotFoundException) {
        throw error;
      }
      this.logger.error('Error analyzing crypto', {
        symbol,
        investment,
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  }
}
