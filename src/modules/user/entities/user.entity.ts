import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  type Relation,
} from "typeorm";
import { EntityName } from "../../../common/enums/entityNames.enum.js";
import { BaseEntity } from "../../../common/abstracts/base.entity.js";
import { ProfileEntity } from "./profile.entity.js";
import * as bcrypt from "bcrypt";
import { Exclude } from "class-transformer";
import { OtpEntity } from "../../otp/entities/otp.entity.js";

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
  @JoinColumn({ name: "profileId" })
  profile: Relation<ProfileEntity>;

  // @OneToOne(() => OtpEntity, (otp) => otp.user)
  // @JoinColumn({ name: "OtpId" })
  // otp: Relation<OtpEntity>;
}
