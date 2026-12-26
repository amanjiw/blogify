import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  type Relation,
} from "typeorm";
import { EntityName } from "../../../common/enums/entityNames.enum.js";
import { ProfileEntity } from "./profile.entity.js";
import * as bcrypt from "bcrypt";
import { Exclude } from "class-transformer";
import { OtpEntity } from "../../otp/entities/otp.entity.js";
import { ArticleEntity } from "../../articles/entities/article.entity.js";
import { ArticleLikeEntity } from "../../articles/entities/aarticleLike.entity.js";
import { FollowEntity } from "../../follow/entities/follow.entity.js";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";

@Entity(EntityName.USER)
export class UserEntity extends BaseEntity {
  @Column({ nullable: false, unique: true })
  username: string;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ nullable: true, select: false })
  @Exclude()
  password: string;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }

  @CreateDateColumn()
  created_at: Date;

  @OneToOne(() => ProfileEntity, (profile) => profile.user)
  profile: Relation<ProfileEntity>;

  @OneToMany(() => ArticleEntity, (articles) => articles.user)
  articles: Relation<ArticleEntity[]>;

  @OneToMany(() => ArticleLikeEntity, (articleLikes) => articleLikes.user)
  articleLikes: Relation<ArticleLikeEntity[]>;



  @OneToMany(()=>FollowEntity , follow => follow.following)
  follower:Relation<FollowEntity[]>
  
  @OneToMany(()=>FollowEntity , follow => follow.follower)
  following:Relation<FollowEntity[]>
}
