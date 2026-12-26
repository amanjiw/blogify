import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { join } from "path";
import { UserModule } from "../user/user.module.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TypeOrmConfig } from "../../config/typeorm.config.js";
import { AuthModule } from "../auth/auth.module.js";
import { UserCoreModule } from "../user-core/user-core.module.js";
import { ArticlesModule } from "../articles/articles.module.js";
import { FollowEntity } from "../follow/entities/follow.entity.js";
import { FollowModule } from "../follow/follow.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(process.cwd(), ".env"),
    }),
    TypeOrmModule.forRoot(TypeOrmConfig()),

    ///
    AuthModule,
    UserCoreModule,
    UserModule,
    ArticlesModule,
    FollowModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
