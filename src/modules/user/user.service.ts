import type { Request } from "express";
import { REQUEST } from "@nestjs/core";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BadRequestException, Inject, Injectable, Scope } from "@nestjs/common";

import { UpdateUserDto } from "./dto/update-user.dto.js";
import { CompleteProfileDto } from "./dto/profile.dto.js";
import { CreateUserDto } from "../user-core/dto/userCore.dto.js";

import { UserEntity } from "./entities/user.entity.js";
import { ProfileEntity } from "./entities/profile.entity.js";

import { UserCoreService } from "../user-core/user-core.service.js";
import { FollowEntity } from "../follow/entities/follow.entity.js";
import { FollowService } from "../follow/follow.service.js";
import {
  buildPaginationMeta,
  calculatePagination,
  paginate,
} from "../../common/pagination/pagination.util.js";
import { PaginationQueryDto } from "../../common/pagination/dto/pagination-query.dto.js";

@Injectable({ scope: Scope.REQUEST })
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    private userCoreService: UserCoreService,

    private readonly followService: FollowService,

    @InjectRepository(ProfileEntity)
    private profileRepository: Repository<ProfileEntity>,

    @InjectRepository(FollowEntity)
    private followRepository: Repository<FollowEntity>,

    @Inject(REQUEST)
    private request: Request,
  ) {}

  async create(createUserDto: CreateUserDto) {
    return this.userCoreService.create(createUserDto);
  }

  async findAll(paginationQuery: PaginationQueryDto) {
    const { limit, page } = paginationQuery;
    const authorizedUser = this.request.user!;
    const { take, skip } = calculatePagination(page, limit);

    const userList = await this.userCoreService.findAll(skip, take);

    const followingIds = await this.followService.getFallowingStatus(
      authorizedUser.id,
      userList.userList.map((user) => user.id),
    );

    const { items, meta } = paginate(
      page,
      limit,
      userList.userList.map((user) => ({
        ...user,
        isFollowing: followingIds.has(user.id),
      })),
      userList.totalItems,
    );

    return {
      data: items,
      meta,
    };
  }

  async findOne(id: number) {
    const authorizedUser = this.request.user!;

    const user = await this.userCoreService.checkUserExistsById(id);

    if (!user)
      throw new BadRequestException("User with this ID is not exists.");

    const [isFollowing] = await Promise.all([
      this.followService.IsFollowing(authorizedUser.id, id),
    ]);

    return {
      message: "OK",
      data: {
        ...user,
        isFollowing,
      },
    };
  }

  async me() {
    const user = this.request.user;

    if (!user) throw new BadRequestException("User not found");

    const [data, followCounts] = await Promise.all([
      this.userRepository.findOne({
        where: { id: user.id, email: user.email },
        relations: {
          profile: true,
        },
      }),
      this.followService.getFollowCounts(user.id),
    ]);

    return {
      message: "OK",
      data: {
        ...data,
        ...followCounts,
      },
    };
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const { email, username } = updateUserDto;
    const user = this.request.user!;
    await this.userCoreService.checkOwnership(id, user);

    const patch: Partial<Pick<UserEntity, "email" | "username">> = {};

    if (email !== undefined) patch.email = email;
    if (username !== undefined) patch.username = username;

    if (Object.keys(patch).length === 0)
      throw new BadRequestException("No updatable fields provided");

    try {
      return await this.userCoreService.update(id, patch);
    } catch (error) {
      throw error;
    }
  }

  async remove(id: number) {
    const user = this.request.user!;
    await this.userCoreService.checkOwnership(id, user);

    if (!user) throw new BadRequestException("User not exists.");

    await this.userRepository.remove(user);

    return { message: "User removed", data: user };
  }

  //  COMPLETE USER-PROFILE
  completeProfile = async (completeProfileDto: CompleteProfileDto) => {
    const { avatar, bio, website } = completeProfileDto;
    const user = this.request.user;

    let profile = await this.profileRepository.findOneBy({
      userId: user?.id,
    });

    if (profile) throw new BadRequestException("profile already completed");

    profile = this.profileRepository.create({
      userId: user?.id,
      avatar,
      bio,
      website,
    });

    profile = await this.profileRepository.save(profile);

    return { message: "OK", data: profile };
  };

  // USER PROFILE
  userProfile = async (userId: number) => {
    const user = await this.userCoreService.checkUserExistsById(userId);

    if (!user) throw new BadRequestException("user not found");

    const userProfile = await this.profileRepository.findOne({
      where: { userId },
    });

    return {
      message: "OK",
      data: userProfile,
    };
  };

  followUser = async (userId: any) => {
    const authorizedUser = this.request.user;

    const user = await this.userCoreService.checkUserExistsById(userId);

    if (authorizedUser?.id === user.id)
      throw new BadRequestException("user can not follow itself");

    const isFollowing = await this.followRepository.findOne({
      where: { followerId: authorizedUser?.id, followingId: userId },
    });

    if (isFollowing) {
      this.followRepository.remove(isFollowing);

      return {
        message: "user unFollowed",
      };
    }

    let newFollowing = this.followRepository.create({
      followerId: authorizedUser?.id,
      followingId: user.id,
    });

    newFollowing = await this.followRepository.save(newFollowing);

    return {
      data: {
        message: "USER FOLLOWED SUCCESSFULY",
      },
    };
  };
}
