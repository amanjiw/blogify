import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  Scope,
} from "@nestjs/common";
import { CreateArticleDto } from "./dto/create-article.dto.js";
import { UpdateArticleDto } from "./dto/update-article.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { ArticleEntity } from "./entities/article.entity.js";
import { In, Repository } from "typeorm";
import { REQUEST } from "@nestjs/core";
import type { Request } from "express";
import { ArticleLikeEntity } from "./entities/aarticleLike.entity.js";
import { EntityName } from "../../common/enums/entityNames.enum.js";
import { UserEntity } from "../user/entities/user.entity.js";
import { PaginationQueryDto } from "../../common/pagination/dto/pagination-query.dto.js";
import { calculatePagination } from "../../common/pagination/pagination.util.js";

@Injectable({ scope: Scope.REQUEST })
export class ArticlesService {
  constructor(
    @InjectRepository(ArticleEntity)
    private articleRepository: Repository<ArticleEntity>,

    @InjectRepository(ArticleLikeEntity)
    private articleLikeRepository: Repository<ArticleLikeEntity>,

    @Inject(REQUEST)
    private request: Request,
  ) {}

  async create(createArticleDto: CreateArticleDto) {
    const user = this.request.user;
    const { content, title } = createArticleDto;

    let article = this.articleRepository.create({
      content,
      title,
      authorId: user?.id,
    });

    article = await this.articleRepository.save(article);

    return { message: "OK", data: article };
  }

  async findAll(paginationQuery: PaginationQueryDto) {
    const user = this.request.user;
    const { limit, page } = paginationQuery;
    const { skip, take } = calculatePagination(page, limit);

    const articles = await this.articleRepository
      .createQueryBuilder(EntityName.ARTICLE)
      .leftJoin("article.user", "user")
      .addSelect(["user.username"])
      .addSelect((subQuery) => {
        return subQuery
          .from(ArticleLikeEntity, "like")
          .select("COUNT(like.id)")
          .where("like.articleId = article.id");
      }, "likeCount")

      .addSelect(
        `EXISTS(
        
        SELECT 1 FROM article_like user_like
        WHERE user_like."articleId" = article.id
        AND user_like."userId" = :userId
        )`,
        "isLiked",
      )
      .addSelect(
        `--sql
       EXISTS(

        SELECT 1 FROM article_like user_like
        WHERE user_like."articleId" = article.id
        AND user_like."userId" = :userId
       )
        `,
        "isLiked",
      )
      .setParameter("userId", user?.id ?? null)
      .getRawAndEntities();

    // Conver raw data to Map
    const articleMap = new Map(
      articles.raw.map((item) => {
        return [
          Number(item.article_id),
          { likeCount: Number(item.likeCount), isLiked: item.isLiked },
        ];
      }),
    );

    return {
      message: "OK",
      data: articles.entities.map((article, index) => ({
        ...article,
        ...articleMap.get(article.id),
      })),

      query: paginationQuery,
    };
  }

  ///////////
  ///////////

  async findOne(id: number) {
    const user = this.request.user;

    const article = await this.articleRepository
      .createQueryBuilder(EntityName.ARTICLE)
      .where("article.id = :articleId", { articleId: id })
      .leftJoin("article.user", "user")
      .addSelect(["user.username"])
      .addSelect((subQuery) => {
        return subQuery
          .from(ArticleLikeEntity, "like")
          .select("COUNT(like.id)")
          .where("like.articleId = article.id");
      }, "likeCount")
      .addSelect(
        `--sql
        
        EXISTS(
            SELECT 1 FROM article_like likes
            WHERE likes."userId" = :userId
            AND likes."articleId" = article.id
        )
        
        
        `,
        "isLiked",
      )
      .setParameter("userId", user?.id ?? null)
      .getRawAndEntities();

    if (!article.entities)
      throw new NotFoundException("article with this ID does not exists.");

    const articleMap = new Map(
      article.raw.map((item) => {
        return [
          Number(item.article_id),
          { likedCount: +item.likeCount, isLiked: item.isLiked },
        ];
      }),
    );

    return {
      message: "OK",
      data: article.entities.map((item) => {
        return {
          ...item,
          ...articleMap.get(item.id),
        };
      })[0],
    };
  }

  async update(id: number, updateArticleDto: UpdateArticleDto) {
    const { content, title } = updateArticleDto;
    const user = this.request.user;

    let article = await this.articleRepository.findOne({
      where: { id, authorId: user?.id },
    });

    if (!article) throw new BadRequestException("article not found.");

    let patch: Partial<Pick<ArticleEntity, "content" | "title">> = {};

    if (content) patch.content = content;
    if (title) patch.title = title;

    if (Object.keys(patch).length === 0)
      throw new BadRequestException("No field set to update!");

    await this.articleRepository.update({ id }, patch);
    const updatedArticle = await this.findOne(id);

    return updatedArticle;
  }

  async remove(id: number) {
    const user = this.request.user;
    const article = await this.findOne(id);

    if (article.data.authorId !== user?.id)
      throw new BadRequestException("Article not found!");

    await this.articleRepository.delete({ id });

    return {
      message: "OK",
    };
  }

  toggleLikeArticle = async (articleId: number) => {
    const user = this.request.user;
    const article = await this.findOne(articleId);

    if (!article.data) throw new BadRequestException("Article not found.");

    const likedArticle = await this.articleLikeRepository.findOne({
      where: { articleId, userId: user?.id },
    });

    if (likedArticle) {
      await this.articleLikeRepository.delete({ id: likedArticle.id });
      return {
        message: "liked",
        data: {
          message: "article unliked successfuly",
        },
      };
    }

    await this.articleLikeRepository.insert({
      articleId: article.data.id,
      userId: user?.id,
    });

    return {
      message: "OK",
      data: {
        message: "article liked successfuly",
      },
    };
  };
}
