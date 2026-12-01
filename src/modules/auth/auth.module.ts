import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { AuthController } from "./auth.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OtpEntity } from "../otp/entities/otp.entity.js";
import { JwtService } from "@nestjs/jwt";
import { TokenService } from "./token.service.js";
import { OtpModule } from "../otp/otp.module.js";
import { UserEntity } from "../user/entities/user.entity.js";
import { UserCoreModule } from "../user-core/user-core.module.js";

@Module({
  imports: [TypeOrmModule.forFeature([OtpEntity]), OtpModule, UserCoreModule],
  controllers: [AuthController],
  providers: [AuthService, JwtService, TokenService],
  exports: [AuthService, JwtService, TokenService, TypeOrmModule],
})
export class AuthModule {}
