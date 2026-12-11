import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { json, urlencoded } from 'express';
import * as compression from 'compression';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { config } from 'dotenv';

config({ path: '../../.env' });
const port = process.env.PORT || process.env.port || 5757;

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  app.use(helmet());
  app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  app.use(compression());
  app.use(json({ limit: '1gb' }));
  app.use(urlencoded({ extended: true, limit: '1gb' }));
  app.enableCors();
  app.enableVersioning();

  app.useGlobalFilters();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('MoreIdea API')
    .setDescription('API document')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);
  await app.listen(port);

  const url = await app.getUrl();
  console.log(`Let's come to api document: ${url}/swagger`);
}

bootstrap()
  .then(() => {
    console.log(`Server is listening on port ${port}`);
  })
  .catch((err) => {
    console.log(`Error starting server, ${err}`);
    throw err;
  });
