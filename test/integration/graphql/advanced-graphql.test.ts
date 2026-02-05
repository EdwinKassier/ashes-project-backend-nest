import request from 'supertest';
import type { INestApplication } from '@nestjs/common';
import { createTestApp, closeTestApp } from '../../helpers/test-app';

const describeIntegration =
  process.env.RUN_INTEGRATION === 'true' ? describe : describe.skip;

jest.setTimeout(30000);

describeIntegration('Advanced GraphQL Verification', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createTestApp();
  });

  afterAll(async () => {
    await closeTestApp(app);
  });

  describe('Data Parity with REST API', () => {
    it('should return identical crypto analysis data', async () => {
      const symbol = 'ETH';
      const investment = 1000;

      const restResponse = await request(app.getHttpServer())
        .get('/process_request')
        .query({ symbol, investment });

      expect(restResponse.status).toBe(200);

      const query = `
        query {
          processRequest(symbol: "${symbol}", investment: ${investment}) {
            result {
              symbol
              investment
              numberOfCoins
              profit
              growthFactor
              lambos
            }
            graphData {
              x
              y
            }
          }
        }
      `;

      const graphqlResponse = await request(app.getHttpServer())
        .post('/graphql')
        .send({ query });

      expect(graphqlResponse.status).toBe(200);
      expect(graphqlResponse.body.errors).toBeUndefined();

      const restResult = restResponse.body.result;
      const gqlResult = graphqlResponse.body.data.processRequest.result;

      expect(gqlResult.symbol).toBe(restResult.symbol);
      expect(gqlResult.investment).toBe(restResult.investment);
      expect(gqlResult.numberOfCoins).toBe(restResult.numberOfCoins);
      expect(gqlResult.profit).toBe(restResult.profit);
      expect(gqlResult.growthFactor).toBe(restResult.growthFactor);
      expect(gqlResult.lambos).toBe(restResult.lambos);
    });

    it('should match graph data content (parsed vs typed)', async () => {
      const symbol = 'BTC';
      const investment = 500;

      const restResponse = await request(app.getHttpServer())
        .get('/process_request')
        .query({ symbol, investment });

      const restGraphData = JSON.parse(restResponse.body.graph_data);

      const query = `
        query {
          processRequest(symbol: "${symbol}", investment: ${investment}) {
            graphData {
              x
              y
            }
          }
        }
      `;

      const graphqlResponse = await request(app.getHttpServer())
        .post('/graphql')
        .send({ query });

      const gqlGraphData = graphqlResponse.body.data.processRequest.graphData;

      expect(gqlGraphData.length).toBe(restGraphData.length);
      expect(gqlGraphData[0]).toEqual(restGraphData[0]);
      expect(gqlGraphData[gqlGraphData.length - 1]).toEqual(
        restGraphData[restGraphData.length - 1]
      );
    });
  });

  describe('New GraphQL Queries', () => {
    it('cryptoAnalysis query should work standalone', async () => {
      const query = `
        query {
          cryptoAnalysis(input: { symbol: "BTC", investment: 100 }) {
            symbol
            profit
          }
        }
      `;

      const res = await request(app.getHttpServer()).post('/graphql').send({ query });
      expect(res.body.data.cryptoAnalysis.symbol).toBe('BTC');
      expect(res.body.data.cryptoAnalysis.profit).toBeDefined();
    });

    it('graphData query should work standalone', async () => {
      const query = `
        query {
          graphData(symbol: "ETH") {
            x
            y
          }
        }
      `;

      const res = await request(app.getHttpServer()).post('/graphql').send({ query });
      expect(Array.isArray(res.body.data.graphData)).toBe(true);
      expect(res.body.data.graphData.length).toBeGreaterThan(0);
      expect(res.body.data.graphData[0]).toHaveProperty('x');
    });
  });

  describe('Schema Introspection', () => {
    it('should expose correct types in schema', async () => {
      const query = `
        query {
          # eslint-disable-next-line no-underscore-dangle
          __type(name: "CryptoAnalysis") {
            fields {
              name
              type {
                name
                kind
              }
            }
          }
        }
      `;

      const res = await request(app.getHttpServer()).post('/graphql').send({ query });
      // eslint-disable-next-line no-underscore-dangle
      const fields = res.body.data.__type.fields.map((f: { name: string }) => f.name);

      expect(fields).toContain('symbol');
      expect(fields).toContain('investment');
      expect(fields).toContain('lambos');
      expect(fields).toContain('profit');
    });
  });

  describe('Error Handling Scenarios', () => {
    it('should return helpful error for unknown symbol in standalone query', async () => {
      const query = `
        query {
          cryptoAnalysis(input: { symbol: "UNKNOWN_COIN", investment: 100 }) {
            profit
          }
        }
      `;

      const res = await request(app.getHttpServer()).post('/graphql').send({ query });
      expect(res.body.errors).toBeDefined();
      expect(res.body.errors[0].message).toContain("Symbol 'UNKNOWN_COIN' not found");
      expect(res.body.errors[0].extensions.code).toBe('SYMBOL_NOT_FOUND');
    });

    it('should handle large input values gracefully', async () => {
      const query = `
        query {
          processRequest(symbol: "ETH", investment: 1000000000000) {
            result {
              lambos
            }
          }
        }
      `;

      const res = await request(app.getHttpServer()).post('/graphql').send({ query });
      expect(res.status).toBe(200);
      expect(res.body.data.processRequest.result.lambos).toBeGreaterThan(0);
    });
  });
});
