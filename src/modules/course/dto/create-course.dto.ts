import { ApiProperty } from '@nestjs/swagger';
import { CourseLevel } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsDecimal,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({
    example: 'BACKEND NODEJS',
    description: 'developing for NODEJS AND NESTJS',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'TypeScript, NestJS, Prisma',
  })
  @IsString()
  @IsNotEmpty()
  about: string;

  @ApiProperty({
    example: 'TypeScript, NestJS, Prisma',
  })
  @Type(() => Number)
  @IsDecimal()
  @IsNotEmpty()
  price: number;

  @ApiProperty({
      enum: CourseLevel,
      example: CourseLevel.BEGINNER,
    })
    @IsNotEmpty()
    @IsEnum(CourseLevel)
    level: CourseLevel;


  @ApiProperty({ example: 'adsgh-212yewghsd-sahdgsbv-ahdsgss' })
  @IsUUID()
  @IsNotEmpty()
  categoryId: string;

  @ApiProperty({
    type: 'string',
    required: false,
    format: 'binary',
    example: 'banner.jpeg',
  })
  @IsString()
  @IsNotEmpty()
  banner: string;

  @ApiProperty({
    type: 'string',
    required: false,
    format: 'binary',
    example: 'banner.jpeg',
  })
  @IsString()
  @IsOptional()
  introVideo?: string;
}
