import { Module } from "@nestjs/common";
import { UserCoreService } from "./user-core.service.js";
import { UserCoreController } from "./user-core.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "../user/entities/user.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UserCoreController],
  providers: [UserCoreService],
  exports: [UserCoreService, TypeOrmModule],
})
export class UserCoreModule {}
