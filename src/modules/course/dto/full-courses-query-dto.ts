import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsNumberString, IsOptional, IsString } from 'class-validator';

export enum CourseLevel {
  BEGINNER = 'BEGINNER',
  PRE_INTERMEDIATE = 'PRE_INTERMEDIATE',
  INTERMEDIATE = 'INTERMEDIATE',
  UPPER_INTERMEDIATE = 'UPPER_INTERMEDIATE',
  ADVANCED = 'ADVANCED',
}

export class FullCoursesQueryDto {
  @ApiPropertyOptional({ example: '0' })
  @IsOptional()
  @IsNumberString()
  offset?: string;

  @ApiPropertyOptional({ example: '8' })
  @IsOptional()
  @IsNumberString()
  limit?: string;

  @ApiPropertyOptional({ example: 'search' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    enum: CourseLevel,
    example: CourseLevel.BEGINNER,
  })
  @IsOptional()
  @IsEnum(CourseLevel)
  level?: CourseLevel;

  @ApiPropertyOptional({ example: 'category_id' })
  @IsOptional()
  @IsString()
  category_id?: string;

  @ApiPropertyOptional({ example: 'mentor_id' })
  @IsOptional()
  @IsString()
  mentor_id?: string;

  @ApiPropertyOptional({ example: '100' })
  @IsOptional()
  @IsNumberString()
  price_min?: string;

  @ApiPropertyOptional({ example: '500' })
  @IsOptional()
  @IsNumberString()
  price_max?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
