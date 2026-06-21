// vitest.config.ts
import { defineConfig } from 'vitest/config';
import dotenv from 'dotenv';

// 1. Force the dotenv engine to parse your local root .env file immediately
dotenv.config();

export default defineConfig({
    test: {
        env: {
            NODE_ENV: 'test',
        },
        // 2. Ensuring Node's environment is fully populated before tests run
        environment: 'node',
    },
});