import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { join } from "path";
import { UserModule } from "../user/user.module.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TypeOrmConfig } from "../../config/typeorm.config.js";
import { AuthModule } from "../auth/auth.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(process.cwd(), ".env"),
    }),
    TypeOrmModule.forRoot(TypeOrmConfig()),

    ///
    UserModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
