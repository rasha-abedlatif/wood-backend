import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';


async function bootstrap() {

 const app = await NestFactory.create<NestExpressApplication>(AppModule); 

   // Serve uploaded images at /uploads
   app.useStaticAssets(join(__dirname, '..', 'uploads')); 

  // Global prefix for all routes → /api/auth, /api/products etc.
  app.setGlobalPrefix('api');

  // Enables cookie parsing for refresh token cookie
  app.use(cookieParser());

  // Enables automatic request body validation using class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // CORS → allows Next.js frontend to talk to this backend
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // Swagger API documentation → available at /api/docs
  const config = new DocumentBuilder()
    .setTitle('Wood Products CMS API')
    .setDescription('REST API for Wood Products website and admin dashboard')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT || 3001);
  console.log(`🚀 Server running on http://localhost:3001`);
  console.log(`�docs Swagger docs at http://localhost:3001/api/docs`);
}

bootstrap();