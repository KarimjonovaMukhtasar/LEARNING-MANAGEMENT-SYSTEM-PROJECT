import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';

export class FindUnitsQueryDto {
  @ApiProperty({
    description: 'COURSE ID',
    example: 'uuid',
  })
  @IsUUID()
  @IsNotEmpty()
  courseId: string;

  @ApiPropertyOptional({
    example: 0,
    description: 'Pagination offset',
  })
  @IsOptional()
  @IsNumberString()
  offset?: string;

  @ApiPropertyOptional({
    example: 8,
    description: 'Pagination limit',
  })
  @IsOptional()
  @IsNumberString()
  limit?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Include lessons with units',
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  include_lessons?: boolean;
}
