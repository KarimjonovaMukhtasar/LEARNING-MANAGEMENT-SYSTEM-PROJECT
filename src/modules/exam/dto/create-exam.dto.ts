import { ApiProperty } from "@nestjs/swagger";
import { IsDecimal, IsNotEmpty, IsString } from "class-validator";

export class CreateExamDto {
     @ApiProperty({
        example: 'The Package to upload files in NestJS?',
        description: 'the question about NestJS',
      })
      @IsString()
      @IsNotEmpty()
      name: string;
    
      @ApiProperty({
        example: 'TypeScript, NestJS, Prisma',
      })
      @IsString()
      @IsNotEmpty()
      about: string;
    
      @ApiProperty({
        example: 'TypeScript, NestJS, Prisma',
      })
      @IsDecimal()
      @IsNotEmpty()
      price: string;
    
      @ApiProperty({
        type: 'string',
        required: false,
        format: 'binary',
        example: 'banner.jpeg',
      })
      @IsString()
      @IsNotEmpty()
      banner: any;
    
      @ApiProperty({
        type: 'string',
        required: false,
        format: 'binary',
        example: 'banner.jpeg',
      })
      @IsString()
      @IsNotEmpty()
      introVideo: string;
}
