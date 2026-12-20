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
import { ArticlesService } from "./articles.service.js";
import { CreateArticleDto } from "./dto/create-article.dto.js";
import { UpdateArticleDto } from "./dto/update-article.dto.js";
import { ApiBearerAuth, ApiConsumes, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "../../common/guards/auth.guard.js";
import { SwaggerConsumesType } from "../../common/enums/swagger-consumes.enum.js";
import { Public } from "../../common/decorators/public.decorator.js";

@Controller("articles")
@ApiTags("Articles")
@ApiConsumes(SwaggerConsumesType.URL_ENCODED, SwaggerConsumesType.JSON)
@UseGuards(AuthGuard)
@ApiBearerAuth("Authorization")
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post("new")
  create(@Body() createArticleDto: CreateArticleDto) {
    return this.articlesService.create(createArticleDto);
  }

  @Get()
  @Public()
  findAll() {
    return this.articlesService.findAll();
  }

  @Get(":id/like")
  toggleLikeArticle(@Param("id") articleId: string) {
    return this.articlesService.toggleLikeArticle(+articleId);
  }

  @Get(":id")
  @Public()
  findOne(@Param("id") id: string) {
    return this.articlesService.findOne(+id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateArticleDto: UpdateArticleDto) {
    return this.articlesService.update(+id, updateArticleDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.articlesService.remove(+id);
  }
}
