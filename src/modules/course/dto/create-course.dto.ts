import { ApiProperty } from '@nestjs/swagger';
import { IsDecimal, IsNotEmpty, IsString } from 'class-validator';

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
  @IsDecimal()
  @IsNotEmpty()
  price: string;

  @ApiProperty({
    type: 'string',
    required: false,
    format: 'binary',
    example: 'banner.jpeg',
  })
  @IsString()
  @IsNotEmpty()
  banner: any;

  @ApiProperty({
    type: 'string',
    required: false,
    format: 'binary',
    example: 'banner.jpeg',
  })
  @IsString()
  @IsNotEmpty()
  introVideo: string;


}
