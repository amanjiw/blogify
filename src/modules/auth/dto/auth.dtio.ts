import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from "class-validator";

export class SignupDto {
  @IsString()
  @Length(3, 10)
  @ApiProperty({ default: "" })
  username: string;

  @IsEmail()
  @MaxLength(255)
  @ApiProperty({ default: "" })
  email: string;

  @IsString()
  @ApiProperty({ default: "" })
  @Length(5, 5)
  otp: string;
}
