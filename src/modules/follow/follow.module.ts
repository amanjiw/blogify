import { Module } from '@nestjs/common';
import { FollowService } from './follow.service.js';
import { FollowController } from './follow.controller.js';

@Module({
  controllers: [FollowController],
  providers: [FollowService],
})
export class FollowModule {}
