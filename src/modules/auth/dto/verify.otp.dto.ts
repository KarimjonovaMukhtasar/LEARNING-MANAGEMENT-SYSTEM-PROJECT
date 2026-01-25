import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsPhoneNumber,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { VerificationTypes } from 'src/common/types/verification.types.dto';

export class VerifyOtpDto {
  @ApiProperty({
    enum: VerificationTypes,
    example: VerificationTypes.REGISTER,
    description: 'Verification type',
  })
  @IsEnum(VerificationTypes)
  type: VerificationTypes.REGISTER;

  @ApiProperty({
    example: '+998902400025',
    description: 'Phone number in Uzbekistan format',
  })
  @IsString()
  @IsPhoneNumber('UZ')
  phone: string;

  @ApiProperty({
    example: '325735',
    description: '6-digit numeric OTP code',
    minLength: 6,
    maxLength: 6,
  })
  @IsString()
  @Length(6, 6)
  @Matches(/^\d{6}$/, {
    message: 'OTP must contain exactly 6 digits',
  })
  otp: string;
}
