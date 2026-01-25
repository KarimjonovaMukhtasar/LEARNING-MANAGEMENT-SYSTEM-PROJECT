import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateCourseCategoryDto {
     @ApiProperty({
        example: 'PROGRAMMING',
        description: 'The lessons on Programming!',
      })
      @IsString()
      @IsNotEmpty()
      name: string;
}
