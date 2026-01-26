import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class UpdateUnitDto {
  @ApiPropertyOptional({
    example: 'Updated unit name',
    description: 'Unit name',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @ApiPropertyOptional({
    example: 'uuid',
    description: 'COURSE ID',
  })
  @IsOptional()
  @IsUUID()
  courseId?: string;
}
