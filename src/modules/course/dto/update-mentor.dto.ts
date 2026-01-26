import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class UpdateMentorDto {
  @ApiProperty({ example: 'adsgh-212yewghsd-sahdgsbv-ahdsgss' })
  @IsUUID()
  @IsNotEmpty()
  courseId: string;

  @ApiProperty({ example: 'adsgh-212yewghsd-sahdgsbv-ahdsgss' })
  @IsUUID()
  @IsNotEmpty()
  userId: string;
}
