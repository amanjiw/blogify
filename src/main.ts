import { NestFactory, Reflector } from "@nestjs/core";
import { AppModule } from "./modules/app/app.module.js";
import { NestExpressApplication } from "@nestjs/platform-express";
import { swaggerConfigInit } from "./config/swagger.config.js";
import { ClassSerializerInterceptor, ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  swaggerConfigInit(app);

  app.useStaticAssets("public");

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors({ origin: true });

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  await app.listen(process.env.PORT ?? 9000, () => {
    console.log(`http://localhost:${process.env.PORT}`);
    console.log(`swagger: http://localhost:${process.env.PORT}/swagger`);
  });
}
await bootstrap();
