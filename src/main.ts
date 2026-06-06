import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  // Global Validation Pipe
  // Ensures all incoming data is validated according to DTOs
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Swagger Documentation Setup
  const config = new DocumentBuilder()
    .setTitle('College Course Enrollment API')
    .setDescription('API for managing students, courses, and enrollments')
    .setVersion('1.0')
    .addTag('Auth')
    .addTag('Admins')
    .addTag('Courses')
    .addTag('Students')
    .addTag('Enrollments')
    .addBearerAuth() // Enable Bearer JWT Authentication
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
