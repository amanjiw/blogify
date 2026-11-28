import { Column, Entity, OneToOne, type Relation } from "typeorm";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";
import { UserEntity } from "../../user/entities/user.entity.js";
import { EntityName } from "../../../common/enums/entityNames.enum.js";

@Entity(EntityName.OPT)
export class OtpEntity extends BaseEntity {
  @Column()
  code: string;

  @Column()
  expiresIn: Date;

  @Column()
  email: string;

  //   @OneToOne(() => UserEntity, (user) => user.otp, { onDelete: "CASCADE" })
  //   user: Relation<UserEntity>;
}
