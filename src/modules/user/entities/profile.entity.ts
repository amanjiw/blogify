import { Column, Entity, JoinColumn, OneToOne, type Relation } from "typeorm";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";
import { UserEntity } from "./user.entity.js";
import { EntityName } from "../../../common/enums/entityNames.enum.js";

@Entity(EntityName.PROFILE)
export class ProfileEntity extends BaseEntity {
  @Column()
  userId: number;

  @Column({ nullable: true })
  bio: string;

  @Column({ nullable: true })
  avatar: string;

  @Column({ nullable: true })
  website: string;

  @OneToOne(() => UserEntity, (user) => user.profile)
  @JoinColumn({ name: "userId" })
  user: Relation<UserEntity>;
}
