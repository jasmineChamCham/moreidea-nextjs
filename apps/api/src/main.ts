import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'dotenv';
import { configureApiApp } from './configure-app';

config({ path: '../../.env' });
const port = process.env.PORT || process.env.port || 5757;

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  configureApiApp(app);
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
