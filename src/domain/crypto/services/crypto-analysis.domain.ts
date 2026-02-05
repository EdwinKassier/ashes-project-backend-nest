import { CRYPTO_CONSTANTS } from '../constants';
import type { CryptoAnalysisData } from '../types/crypto.types';

export class CryptoAnalysisDomainService {
  calculateInvestmentReturn(
    investment: number,
    startPrice: number,
    endPrice: number,
    symbol: string
  ): CryptoAnalysisData {
    const numberOfCoins = investment / startPrice;
    const currentValue = numberOfCoins * endPrice;
    const profit = parseFloat((currentValue - investment).toFixed(2));
    const growthFactor = parseFloat((profit / investment).toFixed(2));
    const lambos = parseFloat((profit / CRYPTO_CONSTANTS.LAMBO_PRICE).toFixed(2));

    return {
      symbol,
      investment,
      numberOfCoins: parseFloat(numberOfCoins.toFixed(8)),
      profit,
      growthFactor,
      lambos,
      generatedAt: new Date(),
    };
  }
}
