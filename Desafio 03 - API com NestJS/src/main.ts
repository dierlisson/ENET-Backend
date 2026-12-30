import { existsSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp } from './app.setup.js';

if (existsSync('.env')) process.loadEnvFile('.env');

const app = await NestFactory.create(AppModule);
configureApp(app);
const port = process.env.PORT ?? 3000;
await app.listen(port);
console.log(`API disponível em http://localhost:${port}`);
