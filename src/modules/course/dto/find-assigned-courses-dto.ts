import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsNumberString, IsOptional, IsUUID } from "class-validator";


export class FindAssignedCoursesDto {
    @ApiProperty({ example: 'adsgh-212yewghsd-sahdgsbv-ahdsgss' })
      @IsUUID()
      @IsNotEmpty()
      courseId: string;
    
      @ApiPropertyOptional({ example: '0' })
      @IsOptional()
      @IsNumberString()
      offset?: string;
    
      @ApiPropertyOptional({ example: '8' })
      @IsOptional()
      @IsNumberString()
      limit?: string;
}