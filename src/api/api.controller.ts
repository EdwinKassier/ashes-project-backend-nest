import { Controller, Get } from '@nestjs/common';

@Controller()
export class ApiController {
  @Get('/api')
  apiInfo() {
    return {
      message: 'DWML Backend Nest API',
      version: '1.0.0',
      endpoints: {
        health: '/health',
        ready: '/ready',
        graphql: '/graphql',
        graphiql: '/graphiql',
        v1: {
          crypto: '/api/v1/crypto',
        },
        legacy: {
          processRequest: '/process_request',
        },
      },
    };
  }
}
