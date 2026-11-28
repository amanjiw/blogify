import { Module } from "@nestjs/common";
import { OtpService } from "./otp.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OtpEntity } from "./entities/otp.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([OtpEntity])],
  providers: [OtpService],
  exports: [OtpService, TypeOrmModule],
})
export class OtpModule {}
