import { ApiProperty } from '@nestjs/swagger';
import {  IsNotEmpty, IsString} from 'class-validator';

export class CreateLessonDto {
    @ApiProperty({
    type: 'string',
    required: true,
    example: 'INTRODUCTION TO NESTJS',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    type: 'string',
    required: true,
    example: 'NESTJS is based on Express Framework',
  })
  @IsString()
  @IsNotEmpty()
  about: string;

  @ApiProperty({
    type: 'string',
    required: true,
    format: 'binary',
    example: 'nodejs-lesson1.mp4',
  })
  video: string;
}
