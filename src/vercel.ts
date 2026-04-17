import { corsConfig } from '@core/config/cors/cors.config';
import { setupSwagger } from '@core/config/swagger/swagger';
import { AllExceptionsFilter } from '@core/exceptions-filters/exception-filter';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import * as bodyParser from 'body-parser';
import * as express from 'express';
import { IncomingMessage, ServerResponse } from 'http';
import { AppModule } from './app.module';

const expressApp = express();
let initialized = false;
let bootstrapError: Error | null = null;

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new ExpressAdapter(expressApp));

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      disableErrorMessages: false,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
  app.enableCors(corsConfig);
  app.useGlobalFilters(new AllExceptionsFilter());
  setupSwagger(app);

  await app.init();
  initialized = true;
}

const bootstrapPromise = bootstrap().catch((err: Error) => {
  console.error('Bootstrap failed:', err.message, err.stack);
  bootstrapError = err;
});

async function handler(req: IncomingMessage, res: ServerResponse) {
  await bootstrapPromise;

  if (bootstrapError) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Bootstrap failed', message: bootstrapError.message }));
    return;
  }

  expressApp(req, res);
}

module.exports = handler;
