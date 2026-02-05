import request from 'supertest';
import type { INestApplication } from '@nestjs/common';
import { createTestApp, closeTestApp } from '../../helpers/test-app';

const describeIntegration =
  process.env.RUN_INTEGRATION === 'true' ? describe : describe.skip;

describeIntegration('Crypto API Integration Tests', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createTestApp();
  });

  afterAll(async () => {
    await closeTestApp(app);
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app.getHttpServer()).get('/health');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'healthy');
      expect(response.body).toHaveProperty('service', 'dwml-backend-nest');
    });
  });

  describe('GET /', () => {
    it('should return home message', async () => {
      const response = await request(app.getHttpServer()).get('/');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('result', 'Nest server is running');
      expect(response.body).toHaveProperty('status', true);
    });
  });

  describe('GET /api/v1/crypto/analysis', () => {
    it('should return validation error for missing symbol', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/crypto/analysis')
        .query({
          investment: 1000,
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return validation error for invalid investment', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/crypto/analysis')
        .query({
          symbol: 'BTC',
          investment: -100,
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /process_request (Legacy)', () => {
    it('should handle missing symbol', async () => {
      const response = await request(app.getHttpServer())
        .get('/process_request')
        .query({
          investment: 123,
        });

      expect(response.status).toBe(200);
      expect(response.body.result).toBe("Symbol doesn't exist");
    });

    it('should handle invalid investment', async () => {
      const response = await request(app.getHttpServer())
        .get('/process_request')
        .query({
          symbol: 'ETH',
          investment: 'invalid',
        });

      expect(response.status).toBe(200);
      expect(response.body.result).toBe('Invalid investment amount');
    });
  });
});
