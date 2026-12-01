import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsUrl, MinLength } from "class-validator";

export class CompleteProfileDto {
  @IsString()
  @MinLength(3)
  @ApiProperty({ default: "" })
  bio: string;

  @IsString()
  @ApiProperty({ default: "" })
  avatar: string;

  @IsString()
  @IsUrl()
  @ApiProperty({ default: "" })
  website: string;
}
