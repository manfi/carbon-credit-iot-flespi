import { PrismaClient } from './generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

// 1. Core Metadata DB Adapter (Port 5432)
// Prisma 7 manages the pool internally when you pass the connectionString object
const coreAdapter = new PrismaPg({
    connectionString: process.env.CORE_DATABASE_URL
});

export const prisma = new PrismaClient({ adapter: coreAdapter });

// 2. High-Volume Telemetry DB Connection (Port 5433)
// For raw PG queries outside Prisma, keep using the native Pool constructor
export const telemetryPool = new pg.Pool({
    user: process.env.TIMESCALE_DB_USER,
    password: process.env.TIMESCALE_DB_PASSWORD,
    host: process.env.TIMESCALE_DB_HOST,
    port: Number(process.env.TIMESCALE_DB_PORT),
    database: process.env.TIMESCALE_DB_NAME,
    max: 20,
    idleTimeoutMillis: 30000,
});
