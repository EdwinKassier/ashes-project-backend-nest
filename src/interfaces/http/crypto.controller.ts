import { Controller, Get, Param, Query } from '@nestjs/common';
import { CryptoAnalysisService } from '../../application/crypto-analysis.service';
import { GraphBuilderService } from '../../application/graph-builder.service';
import { successResponse } from '../shared/utils/response.util';
import { logger } from '../../shared/logging/logger';
import { validateParams, validateQuery } from './validation/validation';
import {
  cryptoAnalysisSchema,
  symbolParamSchema,
} from './schemas/crypto.schemas';

@Controller()
export class CryptoController {
  constructor(
    private readonly cryptoAnalysisService: CryptoAnalysisService,
    private readonly graphBuilderService: GraphBuilderService
  ) {}
  /**
   * Analyze cryptocurrency investment
   * @route GET /api/v1/crypto/analysis
   */
  @Get('/api/v1/crypto/analysis')
  async analyzeCrypto(@Query() query: Record<string, unknown>) {
    const { symbol, investment } = validateQuery(cryptoAnalysisSchema, query);

    logger.info('Processing crypto analysis request', { symbol, investment });

    const result = await this.cryptoAnalysisService.analyzeCrypto(symbol, investment);
    const response = {
      ...result,
      generatedAt: result.generatedAt?.toISOString(),
    };
    return successResponse(response, 'Analysis completed successfully');
  }

  /**
   * Get graph data for cryptocurrency
   * @route GET /api/v1/crypto/graph/:symbol
   */
  @Get('/api/v1/crypto/graph/:symbol')
  async getGraphData(@Param() params: Record<string, unknown>) {
    const { symbol } = validateParams(symbolParamSchema, params);

    logger.info('Processing graph data request', { symbol });

    const graphData = await this.graphBuilderService.buildGraphData(symbol);
    const response = graphData.map((item) => ({
      x: item.closeTime.toISOString(),
      y: item.closePrice,
    }));
    return successResponse(response, 'Graph data retrieved successfully');
  }

  /**
   * Legacy endpoint for backward compatibility
   * @route GET /process_request
   */
  @Get('/process_request')
  async processRequest(@Query() query: Record<string, unknown>) {
    const { symbol, investment } = query as {
      symbol?: string;
      investment?: string;
    };

    if (!symbol || symbol === '') {
      return {
        result: "Symbol doesn't exist",
        graph_data: "Symbol doesn't exist",
      };
    }

    if (!investment || investment === '' || Number.isNaN(parseFloat(investment))) {
      return {
        result: 'Invalid investment amount',
        graph_data: 'Invalid investment amount',
      };
    }

    try {
      const result = await this.cryptoAnalysisService.analyzeCrypto(
        symbol,
        parseFloat(investment)
      );
      const graphData = await this.graphBuilderService.buildGraphData(symbol);
      const response = {
        ...result,
        generatedAt: result.generatedAt?.toISOString(),
      };
      const graphResponse = graphData.map((item) => ({
        x: item.closeTime.toISOString(),
        y: item.closePrice,
      }));

      return {
        result: response,
        graph_data: JSON.stringify(graphResponse),
      };
    } catch {
      return {
        result: "Symbol doesn't exist",
        graph_data: "Symbol doesn't exist",
      };
    }
  }

  /**
   * Home/status endpoint
   * @route GET /
   */
  @Get('/')
  home() {
    return {
      result: 'Nest server is running',
      status: true,
    };
  }
}
