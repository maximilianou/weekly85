# Design

## Overview

This change implements the minimum viable scaffolding for a monorepo development environment with a local stack including PostgreSQL, dbadmin, API, and web services. The design creates the necessary directory structure and files to make `docker compose up --build -d` work from a fresh clone.

## Module Boundaries

### apps/api
- **Type**: Node.js HTTP service (TypeScript)
- **Purpose**: 
  - Exposes health endpoint at GET /health with standardized JSON contract
  - Performs database connectivity check at startup
  - Serves as the backend API for the application
- **I/O Contracts**:
  - Input: HTTP requests to /health endpoint
  - Output: JSON response with standardized structure { ok, data, error }
  - Database connection using DATABASE_URL environment variable

### apps/web  
- **Type**: Vite + React frontend
- **Purpose**: 
  - Serves a placeholder page "Digital Learning Marketplace – Phase 1"
  - Runs on port 5173 during development
- **I/O Contracts**:
  - Input: HTTP requests to root path
  - Output: HTML page with placeholder text

### PostgreSQL Database
- **Type**: PostgreSQL 19 database
- **Purpose**: 
  - Stores application data
  - Connected to by API service at startup for validation
- **I/O Contracts**:
  - Connection via DATABASE_URL environment variable
  - Health check using pg_isready command

### dbadmin (pgAdmin)
- **Type**: pgAdmin web interface
- **Purpose**: 
  - Provides database administration interface
  - Connected to PostgreSQL service
- **I/O Contracts**:
  - Web access on port 5050
  - Connection to PostgreSQL container

## Architecture

```
┌─────────────────┐    ┌─────────────────┐
│   docker-compose│    │   docker-compose│
│     (orchestra) │    │     (orchestra) │
└─────────┬───────┘    └─────────┬───────┘
          │                      │
          ▼                      ▼
┌─────────────────┐    ┌─────────────────┐
│   PostgreSQL    │    │    pgAdmin      │
│  (weekly85-db)  │    │ (weekly85-dbadmin)│
│                 │    │                 │
│  Health check:  │    │  Web access:    │
│  pg_isready     │    │  port 5050      │
└─────────┬───────┘    └─────────┬───────┘
          │                      │
          ▼                      ▼
┌─────────────────┐    ┌─────────────────┐
│   API Service   │    │   Web Service   │
│  (weekly85-api) │    │ (weekly85-web)  │
│                 │    │                 │
│  Health check:  │    │  Port 5173      │
│  GET /health    │    │  HTML page      │
└─────────────────┘    └─────────────────┘
```

## Implementation Details

### API Service (apps/api)
- Create Express.js application with TypeScript
- Implement health endpoint at GET /health that returns standardized JSON
- Connect to PostgreSQL using environment variable DATABASE_URL
- Handle database connection errors gracefully
- Use proper error handling for unknown routes (404)

### Web Service (apps/web)
- Create Vite + React application
- Serve a placeholder page with "Digital Learning Marketplace – Phase 1"
- Run on port 5173 during development

### Root Files
- Create .dockerignore file to exclude unnecessary files from Docker builds
- Create .env.example file documenting required environment variables
- Update README.md with bootstrap instructions

## I/O Contracts

### API Health Endpoint
**URL**: GET /health  
**Response Format**: 
```json
{
  "ok": boolean,
  "data": {
    "status": "ok",
    "database": "connected"
  } | null,
  "error": {
    "code": string,
    "message": string
  } | null
}
```

### Unknown Route Error
**URL**: Any route except /health  
**Response Format**:
```json
{
  "ok": false,
  "data": null,
  "error": {
    "code": "NOT_FOUND",
    "message": string
  }
}
```