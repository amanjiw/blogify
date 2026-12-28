import { BadRequestException, Inject, Injectable, Scope } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { InjectRepository } from "@nestjs/typeorm";
import type { Request } from "express";
import { FollowEntity } from "./entities/follow.entity.js";
import { In, Repository } from "typeorm";
import { UserCoreService } from "../user-core/user-core.service.js";

@Injectable({ scope: Scope.REQUEST })
export class FollowService {
  constructor(
    @InjectRepository(FollowEntity)
    private readonly followRepository: Repository<FollowEntity>,

    private readonly userCoreService: UserCoreService,

    @Inject(REQUEST)
    private request: Request,
  ) {}

  // GET AUTHORIZED USER FOLLOWERS
  followerList = async () => {
    const user = this.request.user;
    if (!user) throw new BadRequestException("user not found");

    const { count, list } = await this.getFollowerListById(user?.id);

    const followingIds = await this.getFallowingStatus(
      user.id,
      list.map((item) => item.followerId),
    );
    return {
      message: "OK",
      data: {
        followerList: list.map((item) => ({
          id: item.follower.id,
          username: item.follower.username,
          isFollowing: followingIds.has(item.followerId),
        })),
        count,
      },
    };
  };

  // GET AUTHORIZED USER FOLLOWINGS
  followingList = async () => {
    const user = this.request.user;

    if (!user) throw new BadRequestException("user not found");

    const { count, list } = await this.getFollowingListById(user.id);

    return {
      message: "OK",
      data: {
        followingList: list,
        count,
      },
    };
  };

  // GET FOLLOWERs BY USER ID
  getFollowerListByUserId = async (id: number) => {
    const user = await this.userCoreService.checkUserExistsById(id);

    const { list, count } = await this.getFollowerListById(id);

    return { data: { list, count } };
  };

  // GET FOLLOWINGs BY USER ID
  getFollowingListByUserId = async (id: number) => {
    const user = await this.userCoreService.checkUserExistsById(id);
    const { count, list } = await this.getFollowingListById(id);

    return {
      message: "OK",
      data: {
        count,
        list,
      },
    };
  };

  // GET FOLLOWER LIST BY ID
  getFollowerListById = async (id: number) => {
    const [list, count] = await this.followRepository.findAndCount({
      where: { followingId: id },
      relations: { follower: true },
      select: {
        id: true,
        followerId: true,
        follower: { username: true, id: true },
      },
    });

    return {
      list,
      count,
    };
  };

  // GET FOLLOWING LIST BY ID
  getFollowingListById = async (id: number) => {
    const [list, count] = await this.followRepository.findAndCount({
      where: { followerId: id },
      relations: { following: true },
      select: { id: true, following: { username: true } },
    });

    return {
      list,
      count,
    };
  };

  getFollowCounts = async (userId: number) => {
    const [followerCounts, followingCounts] = await Promise.all([
      this.followRepository.count({ where: { followingId: userId } }),
      this.followRepository.count({ where: { followerId: userId } }),
    ]);

    return {
      followerCounts,
      followingCounts,
    };
  };

  IsFollowing = async (followerId: number, followingId: number) => {
    return this.followRepository.existsBy({ followerId, followingId });
  };

  getFallowingStatus = async (followerId: number, userIds: number[]) => {
    const follows = await this.followRepository.find({
      where: { followerId, followingId: In(userIds) },
      select: { followingId: true },
    });

    const followingIds = new Set(follows.map((follow) => follow.followingId));

    return followingIds;
  };
}
