import { Module } from '@nestjs/common';
import { InfrastructureModule } from '../infrastructure/infrastructure.module';
import { CryptoAnalysisService } from './crypto-analysis.service';
import { GraphBuilderService } from './graph-builder.service';
import { CryptoAnalysisDomainService } from '../domain/crypto/services/crypto-analysis.domain';

@Module({
  imports: [InfrastructureModule],
  providers: [
    CryptoAnalysisService,
    GraphBuilderService,
    { provide: CryptoAnalysisDomainService, useFactory: () => new CryptoAnalysisDomainService() },
  ],
  exports: [CryptoAnalysisService, GraphBuilderService],
})
export class CryptoModule {}
