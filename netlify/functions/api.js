const { NestFactory } = require('@nestjs/core');
const { ExpressAdapter } = require('@nestjs/platform-express');
const express = require('express');
const serverless = require('serverless-http');
// Use the Nest build output to preserve TypeScript decorator metadata.
const { AppModule } = require('../../apps/api/dist/src/app.module');
const { configureApiApp } = require('../../apps/api/dist/src/configure-app');

const expressApp = express();
const handleRequest = serverless(expressApp);
let initializeNestApp;

exports.handler = async (event, context) => {
  initializeNestApp ??= NestFactory.create(
    AppModule,
    new ExpressAdapter(expressApp),
    { abortOnError: false },
  ).then(async (app) => {
    configureApiApp(app, { globalPrefix: 'api' });
    await app.init();
  });

  await initializeNestApp;
  return handleRequest(event, context);
};
