import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from "@nestjs/common";
import { FollowService } from "./follow.service.js";
import { AuthGuard } from "../../common/guards/auth.guard.js";
import { ApiBearerAuth } from "@nestjs/swagger";
import { Public } from "../../common/decorators/public.decorator.js";

@Controller("follow")
@UseGuards(AuthGuard)
@ApiBearerAuth("Authorization")
export class FollowController {
  constructor(private readonly followService: FollowService) {}

  @Get("/followers")
  async followerList() {
    return this.followService.followerList();
  }

  @Get("/following")
  async followingList() {
    return this.followService.followingList();
  }

  @Get("/:id/followers")
  @Public()
  async getFollowerListByUserId(@Param("id") userId: number) {
    return this.followService.getFollowerListByUserId(userId);
  }

  @Get("/:id/followings")
  async getFollowingListByUserId(@Param("id") userId: number) {
    return this.followService.getFollowingListByUserId(userId);
  }
}
