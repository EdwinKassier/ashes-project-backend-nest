// Service return types
export interface CryptoAnalysisData {
  symbol: string;
  investment: number;
  numberOfCoins: number;
  profit: number;
  growthFactor: number;
  lambos: number;
  generatedAt?: Date;
}

export interface OpeningAverageData {
  symbol: string;
  openingAverage: number;
  calculatedAt: Date;
}

export interface GraphDataPoint {
  closeTime: Date;
  closePrice: number;
}

export interface QueryLogData {
  id?: number;
  symbol: string;
  investment: number;
  createdAt?: Date;
}

// Repository interfaces
export interface ICryptoResultRepository {
  findBySymbolAndInvestment(
    symbol: string,
    investment: number
  ): Promise<Record<string, unknown> | null>;
  create(data: Partial<CryptoAnalysisData>): Promise<Record<string, unknown>>;
  findBySymbol(symbol: string): Promise<Record<string, unknown>[]>;
}

export interface IOpeningAverageRepository {
  findBySymbol(symbol: string): Promise<Record<string, unknown> | null>;
  exists(symbol: string): Promise<boolean>;
  create(symbol: string, average: number): Promise<Record<string, unknown>>;
  update(symbol: string, average: number): Promise<void>;
}

export interface IQueryLogRepository {
  log(symbol: string, investment: number): Promise<Record<string, unknown> | undefined>;
  getStats(): Promise<{ totalQueries: number; uniqueSymbols: number }>;
}

// Service interfaces
export interface ICryptoDataService {
  checkSymbolExists(symbol: string): Promise<boolean>;
  fetchHistoricalData(symbol: string): Promise<Array<{ closeTime: string; closePrice: number }>>;
  fetchCurrentData(symbol: string): Promise<Array<{ closeTime: string; closePrice: number }>>;
  calculateAverage(dataArray: Array<{ closePrice: number }>): number;
}

export interface ICryptoCacheService {
  logQuery(symbol: string, investment: number): Promise<void>;
  hasResult(symbol: string, investment: number): Promise<boolean>;
  getResult(
    symbol: string,
    investment: number
  ): Promise<Record<string, unknown> | null>;
  saveResult(resultData: CryptoAnalysisData): Promise<void>;
  hasOpeningAverage(symbol: string): Promise<boolean>;
  getOpeningAverage(symbol: string): Promise<{ symbol: string; average: number } | null>;
  saveOpeningAverage(symbol: string, average: number): Promise<void>;
}

export interface ICryptoAnalysisService {
  analyzeCrypto(symbol: string, investment: number): Promise<CryptoAnalysisData>;
}

export interface IGraphBuilderService {
  buildGraphData(symbol: string): Promise<GraphDataPoint[]>;
}
