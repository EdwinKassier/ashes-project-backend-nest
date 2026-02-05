<div align="center">

<img src="https://www.edwinkassier.com/Assets/Monogram.png" alt="Ashes Project Monogram" width="80" height="80">

# Ashes Project Backend Nest API

**A production-ready NestJS API with Domain-Driven Design, GraphQL, and strong testing**

[![Node.js 18+](https://img.shields.io/badge/node-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9+-blue.svg)](https://www.typescriptlang.org/)
[![NestJS 11+](https://img.shields.io/badge/nestjs-11+-red.svg)](https://nestjs.com/)
[![Code style: Prettier](https://img.shields.io/badge/code%20style-prettier-ff69b4.svg)](https://prettier.io/)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [Quick Start](#quick-start)
- [Installation Options](#installation-options)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [Security](#security)
- [CI/CD Pipeline](#cicd-pipeline)
- [Available Commands](#available-commands)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Monitoring](#monitoring)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

A production-ready NestJS + TypeScript API implementing cryptocurrency investment analysis with clean Domain-Driven Design, GraphQL, and comprehensive testing.

### Feature Overview

| **Development** | **Testing** | **Deployment** |
|:---|:---|:---|
| DDD layering | Unit tests | Production-ready builds |
| Code formatting (Prettier) | Integration tests | Health monitoring |
| Linting (ESLint) | GraphQL verification | Graceful shutdown |
| Hot reload (Nest watch) | Coverage reporting | Production ready |

---

## Key Features

| **Architecture** | **Security** | **Monitoring** | **Performance** |
|:---|:---|:---|:---|
| Domain-Driven Design | Security Headers (Helmet) | Health Checks | SQLite Database |
| Application Services | Rate Limiting | Winston Logging | Compression |
| Repository Pattern | Input Validation (Zod) | Error Tracking | Response Caching |
| GraphQL + REST | CORS Protection | Request Logging | Production Ready |

### Feature Details

<details>
<summary><b>Security Features</b></summary>

- **Security Headers**: Helmet middleware with CSP, HSTS, XSS protection
- **Input Validation**: Zod schemas for all API endpoints with TypeScript inference
- **Rate Limiting**: Configurable rate limiting per IP
- **CORS Protection**: Configurable CORS policies
- **JWT Authentication**: Ready-to-use authentication middleware

</details>

<details>
<summary><b>Architecture</b></summary>

- **Domain-Driven Design**: Explicit layers and dependency rules
- **Repository Pattern**: Clean database access layer with TypeScript types
- **Application Services**: Orchestration of domain operations
- **Controllers**: Thin request handlers (REST + GraphQL)
- **TypeScript**: Strict typing with clean module boundaries

</details>

<details>
<summary><b>Testing & Quality</b></summary>

- **Unit Tests**: Core domain and calculation logic
- **Integration Tests**: REST + GraphQL endpoints
- **GraphQL Parity**: Validation against REST outputs
- **Code Quality**: ESLint + Prettier + Type checking

</details>

---

## System Architecture

### Application Structure

```
ashes-project-backend-nest/
├── src/
│   ├── domain/                  # Pure domain (no infra deps)
│   │   ├── crypto/
│   │   └── shared/
│   ├── application/             # Use cases / orchestration
│   ├── infrastructure/          # DB, external APIs, adapters
│   │   ├── database/
│   │   ├── repositories/
│   │   ├── services/
│   │   └── shared/
│   ├── interfaces/              # REST + GraphQL
│   │   ├── http/
│   │   ├── graphql/
│   │   └── shared/
│   ├── shared/                  # Cross-cutting config/logging
│   │   ├── config/
│   │   └── logging/
│   ├── main.ts                  # Nest bootstrap
│   └── app.module.ts            # Nest module wiring
├── test/                        # Test suites
├── dist/                        # Compiled output
└── tsconfig.json
```

### Architecture Principles

**Domain-Driven Design:**
- **Crypto Domain**: Core crypto logic, exceptions, and types
- **Shared Domain**: Reusable cross-domain abstractions (tokens, base exceptions, logger interface)
- **Application**: Use cases orchestrating domain logic
- **Infrastructure**: DB repositories and external services
- **Interfaces**: REST/GraphQL controllers and adapters
- **Shared**: Cross-cutting app config and logging

### Why An Application Layer (NestJS Best Practice)

Nest encourages **modular feature boundaries** and **provider encapsulation** via modules. In this architecture, the `application/` layer is the home for use‑case services that orchestrate domain logic and infrastructure adapters, while staying independent of HTTP/GraphQL delivery details. This aligns with Nest’s recommended module‑based organization (feature modules with explicit imports/exports) and improves testability and maintainability by keeping orchestration separate from domain rules and transport concerns. [Modules](https://docs.nestjs.com/modules)

### Design Decisions & NestJS Best Practices

- **Feature modules per bounded context**: Nest recommends grouping related controllers/providers into feature modules and importing them into the root module. This maps cleanly to DDD bounded contexts (e.g., `CryptoModule` as a feature module). [Modules](https://docs.nestjs.com/modules)
- **Providers for orchestration logic**: Nest expects controllers to delegate to providers (services) for application logic. Use‑case services in `application/` are registered as providers and injected where needed. [Providers](https://docs.nestjs.com/providers)
- **Module encapsulation and explicit exports**: Providers are encapsulated by default and must be exported for cross‑module use, which aligns with explicit layer boundaries (domain/application/infrastructure). [Modules](https://docs.nestjs.com/modules)
- **Custom logger via DI**: Nest’s recommended approach for advanced logging is to implement `LoggerService` and provide it through a module. This justifies the shared logging module and injected logger token. [Logger](https://docs.nestjs.com/techniques/logger)
- **Custom providers for interface/infra bindings**: Nest supports custom provider tokens and factory providers, which is the pattern used for binding interfaces to infrastructure implementations. [Custom Providers](https://docs.nestjs.com/fundamentals/custom-providers)
- **Interfaces layer with controllers + middleware**: Nest’s design uses controllers for transport concerns and middleware registered at the module boundary, which matches the `interfaces/` layer responsibilities. [Middleware](https://docs.nestjs.com/middleware)
- **GraphQL module integration**: Nest recommends using `@nestjs/graphql` and a driver (Apollo/Mercurius) for GraphQL support, which maps to the `interfaces/graphql` module setup. [GraphQL](https://docs.nestjs.com/graphql)
- **Dependency injection for shared services**: Nest’s DI fundamentals justify injecting cross‑cutting services (logger/config) rather than static imports. [Providers](https://docs.nestjs.com/providers)

---

## Quick Start

### Prerequisites

- **Node.js 18+**
- **pnpm**

### Step-by-Step Setup

#### 1. Install Dependencies

```bash
pnpm install
```

#### 2. Configure Environment

Create `.env` file:

```env
NODE_ENV=development
PORT=8080
JWT_SECRET=your-secret-key-here
DB_PATH=./data/database.sqlite
ALLOWED_ORIGINS=http://localhost:3000
```

#### 3. Start Development Server

```bash
pnpm run start:dev
```

API available at: **http://localhost:8080**

---

## Installation Options

### Option 1: Standard

```bash
pnpm install
pnpm run start:dev
```

## Testing

### Testing Suite

| **Test Type** | **Command** | **Description** |
|:---|:---|:---|
| **All Tests** | `pnpm test` | Run full suite |
| **Watch Mode** | `pnpm run test:watch` | Watch tests |
| **Coverage** | `pnpm run test:cov` | Coverage report |

### Coverage Goals

- Core domain logic: 80%+
- Integration flow: 60%+

---

## Code Quality

### Automated Quality Tools

```bash
pnpm run lint
pnpm run format
```

### Pre-commit Hooks

- Linting
- Formatting
- Type checking

---

## Security

### Security Measures

- Helmet security headers
- CORS policies
- Rate limiting
- Zod validation for requests
- JWT middleware (optional)

### Security Configuration

Set `JWT_SECRET` and restrict origins with `ALLOWED_ORIGINS`.

---

## CI/CD Pipeline

### Automated Pipeline

- Lint
- Test
- Build

### Pipeline Configuration

Add a workflow in `.github/workflows/` for CI execution.

---

## Available Commands

### Development

```bash
pnpm run start
pnpm run start:dev
pnpm run start:prod
```

### CI/CD

```bash
pnpm run lint
pnpm run test
pnpm run build
```

---

## API Documentation

### Main Endpoints

- `GET /health`
- `GET /ready`
- `GET /api/v1/crypto/analysis`
- `GET /api/v1/crypto/graph/:symbol`
- `GET /process_request` (legacy)

### GraphQL API

- `POST /graphql`
- `GET /graphiql` (dev only)

#### Available Queries

- `processRequest(symbol, investment)`
- `cryptoAnalysis(input)`
- `graphData(symbol)`

#### Example cURL Request

```bash
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ cryptoAnalysis(input: {symbol: \"BTC\", investment: 100}) { profit } }"}'
```

### REST API Examples

```bash
curl "http://localhost:8080/api/v1/crypto/analysis?symbol=BTC&investment=1000"
```

### Response Format

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

---

## Project Structure

### Clean Domain-Driven Architecture

The project enforces strict dependencies:

- Domain has no infrastructure dependencies
- Application orchestrates domain and infra
- Infrastructure implements persistence and external API access
- Interfaces expose REST/GraphQL

---

## Configuration

### Environment Variables

- `PORT`
- `NODE_ENV`
- `JWT_SECRET`
- `DB_PATH`
- `ALLOWED_ORIGINS`

---

## Deployment

### Production Checklist

- Set `NODE_ENV=production`
- Configure `JWT_SECRET`
- Configure `ALLOWED_ORIGINS`
- Use managed SQLite or upgrade to Postgres

---

## Monitoring

### Health Endpoints

- `/health`
- `/ready`

### Logging

- Winston logs to `logs/`

---

## Troubleshooting

- Ensure `.env` is configured
- Ensure `data/` and `logs/` folders are writable
- If GraphQL fails, verify `/graphql` is enabled

---

## Contributing

### How to Contribute

1. Create a feature branch
2. Run tests and lint
3. Open a pull request

### Code Standards

- Strict TypeScript
- Prettier formatting
- ESLint rules

---

## License

MIT
