import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  Min,
  IsString,
  IsOptional,
  IsUrl,
} from 'class-validator';

export class MentorProfileDto {
  @ApiProperty({
    example: 3,
    description: 'Work experience in years',
  })
  @IsInt()
  @Min(0)
  experience: number;

  @ApiProperty({
    example: 'Full-stack software engineer',
    description: 'Job title',
  })
  @IsString()
  job: string;

  @ApiPropertyOptional({
    example: 'I am a passionate full-stack developer...',
    description: 'About user',
  })
  @IsOptional()
  @IsString()
  about?: string;

  @ApiProperty({
    example: 'https://t.me/raupov_manuchehr',
    description: 'Telegram profile URL',
  })
  @IsUrl()
  telegram: string;

  @ApiPropertyOptional({
    example: 'https://facebook.com/username',
    description: 'Facebook profile URL',
  })
  @IsOptional()
  @IsUrl()
  facebook?: string;

  @ApiPropertyOptional({
    example: 'https://instagram.com/username',
    description: 'Instagram profile URL',
  })
  @IsOptional()
  @IsUrl()
  instagram?: string;

  @ApiPropertyOptional({
    example: 'https://linkedin.com/in/username',
    description: 'LinkedIn profile URL',
  })
  @IsOptional()
  @IsUrl()
  linkedin?: string;

  @ApiPropertyOptional({
    example: 'https://github.com/username',
    description: 'GitHub profile URL',
  })
  @IsOptional()
  @IsUrl()
  github?: string;

  @ApiPropertyOptional({
    example: 'https://yourwebsite.com',
    description: 'Personal website',
  })
  @IsOptional()
  @IsUrl()
  website?: string;
}
