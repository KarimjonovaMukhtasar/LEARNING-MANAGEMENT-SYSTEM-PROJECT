import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from "class-validator";

export class UpdateLessonDto {
  @ApiProperty({ required: false, example: "INTRODUCTION TO NESTJS" })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ required: false, example: "NestJS information!" })
  @IsOptional()
  @IsString()
  about?: string;

  @ApiProperty({
    type: "string",
    required: true,
    format: "binary",
    example: "lesson1.mp3"
  })
  video?: any;
}