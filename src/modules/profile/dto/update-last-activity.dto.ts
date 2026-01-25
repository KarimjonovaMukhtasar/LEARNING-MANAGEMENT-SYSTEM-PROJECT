import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsString, IsUrl } from 'class-validator';

export class UpdateLastActivityDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Course ID (UUID)',
  })
  @IsUUID()
  courseId: string;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440001',
    description: 'UNIT ID (UUID)',
  })
  @IsUUID()
  unitId: string;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440002',
    description: 'Lesson ID (UUID)',
  })
  @IsUUID()
  lessonId: string;

  @ApiProperty({
    example: 'https://example.com/last-activity',
    description: 'Last activity URL',
  })
  @IsString()
  @IsUrl()
  url: string;
}
