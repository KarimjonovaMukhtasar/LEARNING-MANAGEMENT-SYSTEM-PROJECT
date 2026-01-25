import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ type: 'string', required: true, example: '+998901234567' })
  @IsPhoneNumber('UZ')
  @IsNotEmpty()
  phone: string;

  @ApiProperty({
    type: 'string',
    required: true,
    example: '678907',
  })
  @IsString()
  @IsNotEmpty()
  otp: string;

  @ApiProperty({
    type: 'string',
    required: true,
    example: 'Aziza Hasanova',
  })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({
    type: 'string',
    required: true,
    example: '12345',
  })
  @IsString()
  @IsNotEmpty()
  password: string;

    @ApiProperty({
    type: 'string',
    required: false,
    format: 'binary',
    example: 'my.photo.jpeg',
  })
  image: string;

  @ApiProperty({ type: 'string', required: true, example: 'Chrome on Windows' })
  @IsOptional()
  @IsString()
  deviceName: string;
}
