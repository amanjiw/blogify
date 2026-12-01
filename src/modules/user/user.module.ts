import { Module } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { UserController } from "./user.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "./entities/user.entity.js";
import { OtpModule } from "../otp/otp.module.js";
import { AuthModule } from "../auth/auth.module.js";
import { ProfileEntity } from "./entities/profile.entity.js";
import { UserCoreModule } from "../user-core/user-core.module.js";

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, ProfileEntity]),
    OtpModule,
    AuthModule,
    UserCoreModule,
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
