import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
  Query,
} from "@nestjs/common";

import { SwaggerConsumesType } from "../../common/enums/swagger-consumes.enum.js";
import { AuthGuard } from "../../common/guards/auth.guard.js";

import { ApiBearerAuth, ApiConsumes, ApiTags } from "@nestjs/swagger";

import { UserService } from "./user.service.js";

import { UpdateUserDto } from "./dto/update-user.dto.js";
import { CreateUserDto } from "../user-core/dto/userCore.dto.js";
import { CompleteProfileDto } from "./dto/profile.dto.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { PaginationQueryDto } from "../../common/pagination/dto/pagination-query.dto.js";

@Controller("user")
@ApiTags("User")
@UseGuards(AuthGuard)
@ApiBearerAuth("Authorization")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post("create")
  @ApiConsumes(SwaggerConsumesType.URL_ENCODED, SwaggerConsumesType.JSON)
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get("list")
  @ApiBearerAuth("Authorization")
  findAll(@Query() paginationquery: PaginationQueryDto) {
    return this.userService.findAll(paginationquery);
  }

  @Get("me")
  async me() {
    return await this.userService.me();
  }

  // COMPLETE-PROFILE
  @Post("profile/complete")
  @ApiConsumes(SwaggerConsumesType.URL_ENCODED, SwaggerConsumesType.JSON)
  @ApiBearerAuth("Authorization")
  async completeProfile(@Body() completeProfileDto: CompleteProfileDto) {
    return this.userService.completeProfile(completeProfileDto);
  }

  // USER PROFILE
  @Get("/profile/:id")
  // @ApiConsumes()
  async userProfile(@Param("id") userId: number) {
    return this.userService.userProfile(userId);
  }

  // TOGGLE FOLLOW
  @Post("/follow/:id")
  async followUser(@Param("id") userId: number) {
    return this.userService.followUser(userId);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(":id")
  @ApiConsumes(SwaggerConsumesType.URL_ENCODED, SwaggerConsumesType.JSON)
  update(@Param("id") id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.userService.remove(+id);
  }
}
