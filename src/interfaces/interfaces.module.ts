import { Module, MiddlewareConsumer, NestModule, RequestMethod } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { json, urlencoded } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import morgan from 'morgan';
import { ApiController } from '../api/api.controller';
import { HealthController } from '../health/health.controller';
import { CryptoController } from './http/crypto.controller';
import { createResolvers } from './graphql';
import { cryptoTypeDefs } from './graphql/schemas/crypto.schema';
import { baseTypeDefs } from './graphql/shared/schema-composer';
import { CryptoModule } from '../application/crypto.module';
import { CryptoAnalysisService } from '../application/crypto-analysis.service';
import { GraphBuilderService } from '../application/graph-builder.service';
import { apiLimiter } from './shared/middleware/rate-limit.middleware';
import { corsOptions } from './shared/middleware/cors.middleware';
import { securityMiddleware } from './shared/middleware/security.middleware';
import { morganStream } from '../shared/logging/logger';
import config from '../shared/config/app.config';
import { GraphiqlController } from './graphql/graphiql.controller';

@Module({
  imports: [
    CryptoModule,
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      imports: [CryptoModule],
      inject: [CryptoAnalysisService, GraphBuilderService],
      useFactory: (
        cryptoAnalysisService: CryptoAnalysisService,
        graphBuilderService: GraphBuilderService
      ) => ({
        path: '/graphql',
        typeDefs: [baseTypeDefs, cryptoTypeDefs],
        resolvers: createResolvers(cryptoAnalysisService, graphBuilderService),
        playground: config.nodeEnv !== 'production',
        introspection: config.nodeEnv !== 'production',
      }),
    }),
  ],
  controllers: [ApiController, HealthController, CryptoController, GraphiqlController],
})
export class InterfacesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(helmet()).forRoutes('*');
    consumer.apply(securityMiddleware).forRoutes('*');
    consumer.apply(cors(corsOptions)).forRoutes('*');
    consumer.apply(compression()).forRoutes('*');
    if (config.nodeEnv !== 'test') {
      consumer.apply(morgan('combined', { stream: morganStream })).forRoutes('*');
    }
    consumer.apply(json({ limit: '10mb' })).forRoutes('*');
    consumer.apply(urlencoded({ extended: true, limit: '10mb' })).forRoutes('*');
    consumer.apply(apiLimiter).forRoutes({ path: 'api/(.*)', method: RequestMethod.ALL });
  }
}
