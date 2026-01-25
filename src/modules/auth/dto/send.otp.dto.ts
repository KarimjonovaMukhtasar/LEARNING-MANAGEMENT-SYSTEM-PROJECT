import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsPhoneNumber, IsString } from 'class-validator';
import { VerificationTypes } from 'src/common/types/verification.types.dto';

export class SendOtpDto {
  @ApiProperty({
    enum: VerificationTypes,
    example: VerificationTypes.REGISTER || VerificationTypes.RESET_PASSWORD || VerificationTypes.EDIT_PHONE,
    description: 'Verification type',
  })
  @IsEnum(VerificationTypes)
  type: VerificationTypes;

  @ApiProperty({
    example: '+998902400025',
    description: 'Phone number in UZ format',
  })
  @IsString()
  @IsPhoneNumber('UZ')
  phone: string;
}
