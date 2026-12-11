import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import serverless from 'serverless-http';
import { AppModule } from '../../apps/api/src/app.module';
import { configureApiApp } from '../../apps/api/src/configure-app';

const expressApp = express();
const initializeNestApp = NestFactory.create(
  AppModule,
  new ExpressAdapter(expressApp),
).then(async (app) => {
  configureApiApp(app, { globalPrefix: 'api' });
  await app.init();
});

const handleRequest = serverless(expressApp);

export const handler: typeof handleRequest = async (event, context) => {
  await initializeNestApp;
  return handleRequest(event, context);
};
