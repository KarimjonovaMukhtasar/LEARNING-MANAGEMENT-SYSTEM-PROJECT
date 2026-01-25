import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateLessonFileDto {
  @ApiProperty({
    type: 'string',
    required: true,
    format: 'binary',
    example: 'nodejs-lesson1.pdf',
  })
  file: string;

  @ApiProperty({
    type: 'string',
    required: true,
    example: 'must be watched',
  })
  @IsUUID()
  @IsNotEmpty()
  note: string;
}
