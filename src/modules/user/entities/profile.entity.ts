import { Column, Entity, OneToOne, type Relation } from "typeorm";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";
import { UserEntity } from "./user.entity.js";
import { EntityName } from "../../../common/enums/entityNames.enum.js";


@Entity(EntityName.PROFILE)
export class ProfileEntity extends BaseEntity {
  @Column()
  userId: number;

  @Column()
  bio: string;

  @Column()
  avatar: string;

  @Column()
  website: string;

  @OneToOne(() => UserEntity, (user) => user.profile)
  user: Relation<UserEntity>;
}
