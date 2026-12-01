import { INestApplication } from "@nestjs/common";
import {
  DocumentBuilder,
  SecuritySchemeObject,
  SwaggerModule,
} from "@nestjs/swagger";

// export const swaggerConfigInit = (app: INestApplication): void => {
//   const document = new DocumentBuilder()
//     .setTitle('Blogify')
//     .setDescription('backend Document of Blogify.')
//     .setVersion('v0.0.1')
//     .addBearerAuth(SwaggerAuthConfig(), 'Authorization')
//     .build();

//   const swaggerDocument = SwaggerModule.createDocument(app, document);
//   SwaggerModule.setup('/swagger', app, swaggerDocument);
// };

// const SwaggerAuthConfig = (): SecuritySchemeObject => {
//   return { type: 'http', bearerFormat: 'jwt', in: 'header', scheme: 'bearer' };
// };

export const swaggerConfigInit = (app: INestApplication) => {
  const document = new DocumentBuilder()
    .setTitle("Blogify")
    .setDescription("Backend of Blogify")
    .setVersion("V0.0.1")
    .addBearerAuth(SwaggerAuthConfig(), "Authorization")
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, document);
  SwaggerModule.setup("/swagger", app, swaggerDocument, {
    jsonDocumentUrl: "swagger/json",
  });
};

const SwaggerAuthConfig = (): SecuritySchemeObject => {
  return { type: "http", bearerFormat: "jwt", in: "header", scheme: "bearer" };
};
