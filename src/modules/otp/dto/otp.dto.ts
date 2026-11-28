import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class SendOtpDto {
  @IsEmail()
  @ApiProperty({ default: "" })
  email: string;
}

export class VerifyOtpDto {
  @IsString()
  @MinLength(5)
  @MaxLength(5)
  @ApiProperty({ default: "" })
  code: string;

  @IsEmail()
  @ApiProperty({ default: "" })
  email: string;
}
