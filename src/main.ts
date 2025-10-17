import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './logger/logging.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //validate all incoming  request data against your dto
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
  //interceptor  to log req/res detail -useful for debugging
  app.useGlobalInterceptors(new LoggingInterceptor());
  //for generate swagger documentation
 
  const config = new DocumentBuilder()
    .setTitle('NestJS CRUD + Auth API')
    .setDescription('API documentation for Users, Orders, and Auth')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        in: 'header',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

//main entry file of the application which uses
//core function NestFactory to create nest application instance
//NestFactory exposes a few static methods that allow creating an application instance. The create() method returns an application object, which fulfills the INestApplication interface
//validation pipe-validate incoming req data against your dto
//wishlist:true-Removes any properties that are not explicitly defined in your DTO.
//Works with whitelist: true.
//forbidNonWhitelisted: true===Instead of silently removing extra properties, it throws an error if the request contains unexpected fields
