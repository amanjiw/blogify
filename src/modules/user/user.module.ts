import { Module } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { UserController } from "./user.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "./entities/user.entity.js";
import { OtpModule } from "../otp/otp.module.js";
import { AuthModule } from "../auth/auth.module.js";
import { ProfileEntity } from "./entities/profile.entity.js";
import { UserCoreModule } from "../user-core/user-core.module.js";
import { FollowEntity } from "../follow/entities/follow.entity.js";
import { FollowModule } from "../follow/follow.module.js";

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, ProfileEntity, FollowEntity]),
    OtpModule,
    AuthModule,
    UserCoreModule,
    FollowModule,
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
