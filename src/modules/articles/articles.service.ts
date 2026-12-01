import { BadRequestException, Inject, Injectable, Scope } from "@nestjs/common";
import { CreateArticleDto } from "./dto/create-article.dto.js";
import { UpdateArticleDto } from "./dto/update-article.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { ArticleEntity } from "./entities/article.entity.js";
import { Repository } from "typeorm";
import { REQUEST } from "@nestjs/core";
import type { Request } from "express";

@Injectable({ scope: Scope.REQUEST })
export class ArticlesService {
  constructor(
    @InjectRepository(ArticleEntity)
    private articleRepository: Repository<ArticleEntity>,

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

  async findAll() {
    const articles = await this.articleRepository.find({
      relations: { user: true },
      select: { user: { username: true } },
    });

    return {
      message: "OK",
      data: articles,
    };
  }

  async findOne(id: number) {
    const article = await this.articleRepository.findOneBy({ id });

    if (!article)
      throw new BadRequestException("article with this ID does not exists.");

    return {
      message: "OK",
      data: article,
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

  remove(id: number) {
    return `This action removes a #${id} article`;
  }
}
