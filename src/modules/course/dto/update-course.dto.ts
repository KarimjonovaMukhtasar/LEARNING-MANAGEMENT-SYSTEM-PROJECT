import { ApiPropertyOptional } from '@nestjs/swagger';
import { CourseLevel } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  IsNumber,
} from 'class-validator';

export class UpdateCourseDto {
  @ApiPropertyOptional({
    example: 'BACKEND NODEJS',
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    example: 'TypeScript, NestJS, Prisma',
  })
  @IsString()
  @IsOptional()
  about?: string;

  @ApiPropertyOptional({
    example: 99.99,
  })
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  price?: number;

  @ApiPropertyOptional({
    enum: CourseLevel,
    example: CourseLevel.BEGINNER,
  })
  @IsEnum(CourseLevel)
  @IsOptional()
  level?: CourseLevel;

  @ApiPropertyOptional({
    example: 'adsgh-212yesd-sahsbv-ahdss',
  })
  @IsUUID()
  @IsOptional()
  categoryId?: string;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
    example: 'banner.jpeg',
  })
  @IsOptional()
  banner?: string;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
    example: 'intro.mp4',
  })
  @IsOptional()
  introVideo?: string;
}
