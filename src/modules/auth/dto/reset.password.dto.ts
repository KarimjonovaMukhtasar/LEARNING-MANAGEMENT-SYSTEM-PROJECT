import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsPhoneNumber, IsString } from "class-validator";
import { VerificationTypes } from "src/common/types/verification.types.dto";

export class ResetPasswordDto{

   @ApiProperty({
      enum: VerificationTypes,
      example: VerificationTypes.RESET_PASSWORD,
      description: 'Verification type',
    })
    @IsEnum(VerificationTypes)
    type: VerificationTypes;

    @ApiProperty({
        type: 'string',
        required: true,
        example: 'password',
      })
      @IsString()
      @IsNotEmpty()
      password: string;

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
}