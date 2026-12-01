import { ApiProperty } from "@nestjs/swagger";
import { IsString, Length, MinLength } from "class-validator";

export class CreateArticleDto {
  @IsString()
  @Length(3, 40)
  @ApiProperty({ default: "" })
  title: string;

  @IsString()
  @Length(10, 3000)
  @ApiProperty({ default: "" })
  content: string;
}
