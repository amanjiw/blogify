import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  type Relation,
  Unique,
} from "typeorm";
import { EntityName } from "../../../common/enums/entityNames.enum.js";
import { UserEntity } from "../../user/entities/user.entity.js";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";

@Entity(EntityName.FOLLOW)
@Unique(["follower", "following"])
export class FollowEntity extends BaseEntity {
  @Column()
  followerId: number;

  @Column()
  followingId: number;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => UserEntity, (user) => user.following)
  follower: Relation<UserEntity>;

  @ManyToOne(() => UserEntity, (user) => user.follower)
  following: Relation<UserEntity>;
}
