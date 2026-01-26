import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateUnitDto {
  @ApiProperty({
    example: 'Introduction',
    description: 'Unit name',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'uuid',
    description: 'COURSE ID',
  })
  @IsUUID()
  @IsNotEmpty()
  courseId: string;
}

