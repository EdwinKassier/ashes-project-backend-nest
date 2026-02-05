import { Module } from '@nestjs/common';
import { TOKENS } from '../domain/shared/tokens';
import { WinstonDomainLogger } from './shared/utils/domain-logger';
import { CryptoDataService } from './services/crypto-data.service';
import { CryptoCacheService } from './services/crypto-cache.service';
import { CryptoResultRepository } from './repositories/crypto-result.repository';
import { OpeningAverageRepository } from './repositories/opening-average.repository';
import { QueryLogRepository } from './repositories/query-log.repository';
import { DatabaseLifecycleService } from './database/database-lifecycle.service';

@Module({
  providers: [
    { provide: TOKENS.Logger, useClass: WinstonDomainLogger },
    { provide: TOKENS.CryptoDataService, useClass: CryptoDataService },
    { provide: TOKENS.CryptoCacheService, useClass: CryptoCacheService },
    { provide: TOKENS.CryptoResultRepository, useClass: CryptoResultRepository },
    { provide: TOKENS.OpeningAverageRepository, useClass: OpeningAverageRepository },
    { provide: TOKENS.QueryLogRepository, useClass: QueryLogRepository },
    DatabaseLifecycleService,
  ],
  exports: [
    TOKENS.Logger,
    TOKENS.CryptoDataService,
    TOKENS.CryptoCacheService,
    TOKENS.CryptoResultRepository,
    TOKENS.OpeningAverageRepository,
    TOKENS.QueryLogRepository,
  ],
})
export class InfrastructureModule {}
