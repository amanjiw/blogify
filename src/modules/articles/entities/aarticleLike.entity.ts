import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  Unique,
  type Relation,
} from "typeorm";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";
import { EntityName } from "../../../common/enums/entityNames.enum.js";
import { UserEntity } from "../../user/entities/user.entity.js";
import { ArticleEntity } from "./article.entity.js";

@Entity(EntityName.ARTICLE_LIKE)
@Unique(["user", "article"])
export class ArticleLikeEntity extends BaseEntity {
  @Column()
  userId: number;

  @Column()
  articleId: number;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => UserEntity, (user) => user.articleLikes, {
    onDelete: "CASCADE",
  })
  user: Relation<UserEntity>;

  @ManyToOne(() => ArticleEntity, (article) => article.likes, {
    onDelete: "CASCADE",
  })
  article: Relation<ArticleEntity>;
}
