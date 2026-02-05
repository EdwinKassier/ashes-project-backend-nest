import { CryptoAnalysisDomainService } from '../../../src/domain/crypto/services/crypto-analysis.domain';

describe('CryptoAnalysisService', () => {
  let service: CryptoAnalysisDomainService;

  beforeEach(() => {
    service = new CryptoAnalysisDomainService();
  });

  describe('calculateInvestmentReturn', () => {
    it('should calculate correct investment returns', () => {
      const result = service.calculateInvestmentReturn(1000, 100, 200, 'BTC');

      expect(result).toMatchObject({
        symbol: 'BTC',
        investment: 1000,
        numberOfCoins: 10,
        profit: 1000,
        growthFactor: 1,
      });
    });

    it('should handle negative returns', () => {
      const result = service.calculateInvestmentReturn(1000, 200, 100, 'ETH');

      expect(result.profit).toBeLessThan(0);
      expect(result.growthFactor).toBeLessThan(0);
    });

    it('should calculate lambos correctly', () => {
      const result = service.calculateInvestmentReturn(1000, 1, 201, 'BTC');

      expect(result.lambos).toBe(1);
    });
  });
});
