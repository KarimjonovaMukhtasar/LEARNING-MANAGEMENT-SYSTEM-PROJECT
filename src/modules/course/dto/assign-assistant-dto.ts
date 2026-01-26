import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class AssignAssistantDto {
  @ApiProperty({ example: 'adsgh-212yewghsd-sahdgsbv-ahdsgss' })
  @IsUUID()
  @IsNotEmpty()
  assistantId: string;

  @ApiProperty({ example: 'adsgh-212yewghsd-sahdgsbv-ahdsgss' })
  @IsUUID()
  @IsNotEmpty()
  courseId: string;
}
