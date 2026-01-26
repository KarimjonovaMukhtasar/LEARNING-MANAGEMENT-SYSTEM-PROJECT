import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { ValidationPipe } from "@nestjs/common";
import  cookieParser from "cookie-parser"
import { AppLogger } from "./common/logger/logger.service";
import { AllExceptionsFilter } from "./common/exceptionFilters/allException.Filters";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,

    

  });

  app.useLogger(new AppLogger());
  app.useGlobalFilters(new AllExceptionsFilter());
  app.setGlobalPrefix("api");
  app.use(cookieParser())
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: false,
      forbidNonWhitelisted: false,
      transform: true
    })
  )
  const config = new DocumentBuilder()
    .setTitle("LEARNING MANAGEMENT SYSTEM")
    .setDescription("Amazing site to bring learners and mentors together")
    .setVersion("1.0")
    .addBearerAuth()
    .addApiKey(
      {
        type: 'apiKey',
        name: 'accessToken',
        in: 'cookie',
      },
      'cookie-auth-key',
    )
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("swagger", app, documentFactory, {
    swaggerOptions: {
      persistAuthorization: true,
      withCredentials: true
    }
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
