import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { ArticlesService } from "./articles.service.js";
import { ArticlesController } from "./articles.controller.js";

import { AuthModule } from "../auth/auth.module.js";

import { ArticleEntity } from "./entities/article.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([ArticleEntity]), AuthModule],
  controllers: [ArticlesController],
  providers: [ArticlesService],
})
export class ArticlesModule {}
