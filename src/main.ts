import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { postgresDataSource } from './database/postgres.providers';
import { connectMongo } from './database/mongo.providers';

async function bootstrap() {
  try {
    // PostgreSQL bilan ulanish
    await postgresDataSource.initialize()
    console.log('PostgreSQL connected');

    // MongoDB bilan ulanish
    await connectMongo()
    console.log('MongoDB connected');

    // NestJS ilovasini yaratish
    const app = await NestFactory.create(AppModule)

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    )

    app.enableCors()

    const PORT = process.env.PORT ? Number(process.env.PORT) : 4000
    await app.listen(PORT)

    console.log(`Server is running at: ${PORT}`);
  } catch (err) {
    console.error(err);
  }
}

bootstrap()