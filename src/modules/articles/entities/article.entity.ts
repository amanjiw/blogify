import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  type Relation,
  Unique,
  UpdateDateColumn,
} from "typeorm";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";
import { UserEntity } from "../../user/entities/user.entity.js";
import { EntityName } from "../../../common/enums/entityNames.enum.js";
import { ArticleLikeEntity } from "./aarticleLike.entity.js";

@Entity(EntityName.ARTICLE)
export class ArticleEntity extends BaseEntity {
  @Column()
  title: string;

  @Column()
  content: string;

  @Column()
  authorId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => UserEntity, (user) => user.articles, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "authorId" })
  user: Relation<UserEntity>;

  @OneToMany(() => ArticleLikeEntity, (likes) => likes.article)
  likes: Relation<ArticleLikeEntity[]>;
}
