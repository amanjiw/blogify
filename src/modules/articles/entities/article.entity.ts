import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  type Relation,
  UpdateDateColumn,
} from "typeorm";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";
import { UserEntity } from "../../user/entities/user.entity.js";
import { EntityName } from "../../../common/enums/entityNames.enum.js";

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
}
