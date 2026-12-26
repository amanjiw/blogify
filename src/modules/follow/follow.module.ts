import { Module } from "@nestjs/common";
import { FollowService } from "./follow.service.js";
import { FollowController } from "./follow.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { FollowEntity } from "./entities/follow.entity.js";
import { AuthModule } from "../auth/auth.module.js";
import { UserCoreService } from "../user-core/user-core.service.js";
import { UserCoreModule } from "../user-core/user-core.module.js";

@Module({
  imports: [
    TypeOrmModule.forFeature([FollowEntity]),
    AuthModule,
    UserCoreModule,
  ],
  controllers: [FollowController],
  providers: [FollowService],
  exports: [FollowService],
})
export class FollowModule {}
